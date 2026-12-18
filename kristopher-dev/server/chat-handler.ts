/**
 * Chat con IA del portafolio: lógica compartida por Vercel (api/chat.ts) y
 * Netlify (netlify/functions/chat.mts).
 *
 * El navegador nunca ve la API key: llama a /api/chat y esta
 * función reenvía la conversación a Groq con la key guardada en la variable
 * de entorno GROQ_API_KEY (en Vercel: Settings → Environment Variables; en Netlify: Site configuration).
 *
 * Respuesta: texto plano completo (el navegador lo lee igual que un stream).
 *
 * Protecciones básicas para que nadie use el endpoint para gastar tu cuota:
 * - Solo acepta peticiones del mismo origen (tu sitio).
 * - Límite por IP: RATE_MAX mensajes por ventana (mejor esfuerzo: es memoria
 *   de la instancia, se reinicia con cada arranque en frío).
 * - Tamaño máximo por mensaje, por historial y de la respuesta.
 * - No guarda ni registra el contenido de las conversaciones.
 *
 * Proveedor: Groq (nivel gratis, sin tarjeta) con GROQ_API_KEY y GROQ_MODEL
 * opcional; si falla o no hay key, responde con las respuestas preescritas del
 * portafolio (sin IA). La cabecera `x-chat-source` indica "groq" o "local".
 */
import { SYSTEM_INSTRUCTION } from "../src/data/ai-context.js";
import { localAnswer } from "../src/data/local-answers.js";

// Lo entrega el runtime de Node en Vercel y Netlify.
declare const process: { env: Record<string, string | undefined> };

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_DEFAULT_MODEL = "openai/gpt-oss-120b";
/** Si Groq retira un modelo (400/404), se prueban estos en orden. */
const GROQ_FALLBACK_MODELS = ["openai/gpt-oss-20b"];

const MAX_MESSAGE_CHARS = 1000;
const MAX_ASSISTANT_CHARS = 2500;
const MAX_TURNS = 16;
const MAX_TOTAL_CHARS = 8000;
const MAX_OUTPUT_TOKENS = 1600;
const RATE_MAX = 20;
const RATE_WINDOW_MS = 10 * 60 * 1000;

type ChatMessage = { role: "user" | "assistant"; content: string };

/** Idioma del último mensaje: inglés si usa palabras típicas en inglés y nada propio del español. */
function isEnglish(text: string) {
  if (/[áéíóúñ¿¡]/i.test(text)) return false;
  const words = text.toLowerCase().match(/[a-z']+/g) ?? [];
  const en = new Set(["the", "what", "is", "are", "how", "his", "he", "does", "do", "you", "can", "why", "who", "which", "about", "with", "skills", "hire", "experience", "and", "of", "hi", "hello", "thanks"]);
  return words.filter((w) => en.has(w)).length >= Math.min(2, words.length);
}

/** El chat muestra texto plano: se quitan los asteriscos de Markdown que a veces agrega el modelo. */
const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/(^|\s)\*(\S[^*]*?)\*/g, "$1$2");

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Limpieza simple para que el mapa no crezca sin límite.
  if (hits.size > 5000) hits.clear();
  return false;
}

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

/** Diagnóstico sin datos sensibles: solo códigos de estado por proveedor. */
type Diag = Record<string, string>;
const diagHeader = (d: Diag) => Object.entries(d).map(([k, v]) => `${k}=${v}`).join(";");

function textResponse(text: string, source: "local", diag: Diag = {}) {
  return new Response(text, {
    headers: {
      "x-chat-debug": diagHeader(diag),
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "x-chat-source": source,
    },
  });
}

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // peticiones del mismo sitio sin cabecera Origin
  try {
    return new URL(origin).host === new URL(req.url).host;
  } catch {
    return false;
  }
}

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const messages = raw.slice(-MAX_TURNS).map((m) => {
    const role = (m as ChatMessage)?.role;
    const content = (m as ChatMessage)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    let text = content.trim();
    if (!text) return null;
    // Las preguntas del visitante tienen tope; las respuestas del asistente
    // pueden ser largas, así que se recortan en vez de rechazar la conversación.
    if (text.length > MAX_MESSAGE_CHARS) {
      if (role === "user") return null;
      text = text.slice(0, MAX_ASSISTANT_CHARS);
    }
    return { role, content: text } as ChatMessage;
  });
  if (messages.some((m) => m === null)) return null;
  const valid = messages as ChatMessage[];
  if (valid[valid.length - 1].role !== "user") return null;
  // Si la conversación crece demasiado, se olvidan los mensajes más antiguos.
  while (valid.length > 1 && valid.reduce((n, m) => n + m.content.length, 0) > MAX_TOTAL_CHARS) valid.shift();
  // La conversación debe empezar con el usuario.
  while (valid.length && valid[0].role !== "user") valid.shift();
  return valid.length ? valid : null;
}

export async function handleChat(req: Request): Promise<Response> {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!sameOrigin(req)) return json(403, { error: "forbidden" });

  const ip =
    req.headers.get("x-nf-client-connection-ip") ??
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local";
  if (rateLimited(ip)) return json(429, { error: "rate_limited" });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "bad_request" });
  }
  const messages = parseMessages(body);
  if (!messages) return json(400, { error: "bad_request" });
  const lastQuestion = messages[messages.length - 1].content;

  const diag: Diag = {};
  // Respuesta completa (sin streaming): Groq responde en ~1 s y así se evitan
  // cortes de conexión entre el proveedor, el hosting y el navegador.
  const answer = await askGroq(messages, diag);
  if (!answer) return textResponse(localAnswer(lastQuestion), "local", diag);
  return new Response(answer.text, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "x-chat-source": answer.source,
      "x-chat-debug": diagHeader(diag),
    },
  });
}

type Answer = { source: "groq"; text: string };

const TIMEOUT_MS = 15000;

async function askGroq(messages: ChatMessage[], diag: Diag): Promise<Answer | null> {
  // En Vercel la key se guardó como "groqapi"; GROQ_API_KEY queda para Netlify y el desarrollo local
  const apiKey = (process.env.GROQ_API_KEY ?? process.env.groqapi)?.trim();
  if (!apiKey) {
    diag.groq = "nokey";
    return null;
  }
  const models = [...new Set([process.env.GROQ_MODEL || GROQ_DEFAULT_MODEL, ...GROQ_FALLBACK_MODELS])];
  const tried: string[] = [];
  for (const model of models) {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      body: JSON.stringify({
        model,
        max_tokens: MAX_OUTPUT_TOKENS,
        temperature: 0.6,
        messages: [
          { role: "system", content: SYSTEM_INSTRUCTION },
          ...messages,
          { role: "system", content: isEnglish(messages[messages.length - 1].content) ? "Answer entirely in English." : "Responde completamente en español." },
        ],
      }),
    }).catch(() => null);
    const status = String(res?.status ?? "network");
    if (res?.ok) {
      const data = (await res.json().catch(() => null)) as any;
      const text = String(data?.choices?.[0]?.message?.content ?? "").trim();
      if (text) {
        diag.groq = [...tried, "200"].join(",");
        return { source: "groq", text: plain(text) };
      }
      tried.push("200-empty");
      continue;
    }
    tried.push(status);
    // Modelo retirado (400/404) o cupo por minuto agotado (429): cada modelo
    // de Groq tiene su propio límite, así que se prueba el siguiente.
    if (status !== "400" && status !== "404" && status !== "429") break;
  }
  diag.groq = tried.join(",");
  console.error("groq_error", diag.groq);
  return null;
}
