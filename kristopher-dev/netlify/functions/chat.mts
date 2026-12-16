/**
 * Chat con IA del portafolio (Netlify Function, runtime v2).
 *
 * El navegador nunca ve la API key: llama a /.netlify/functions/chat y esta
 * función reenvía la conversación a Gemini con la key guardada en la variable
 * de entorno GEMINI_API_KEY (Netlify → Site configuration → Environment variables).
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
 * Proveedores, en orden (todos opcionales, el primero que responda gana):
 *   1. Gemini  — GEMINI_API_KEY (+ GEMINI_MODEL opcional)
 *   2. Groq    — GROQ_API_KEY   (+ GROQ_MODEL opcional). Nivel gratis sin
 *                tarjeta: https://console.groq.com/keys
 *   3. Local   — respuestas preescritas del portafolio (sin IA, siempre).
 * La cabecera `x-chat-source` indica "gemini", "groq" o "local".
 */
import { SYSTEM_INSTRUCTION } from "../../src/data/ai-context";
import { localAnswer } from "../../src/data/local-answers";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_DEFAULT_MODEL = "llama-3.3-70b-versatile";
/** Si Groq retira un modelo (400/404), se prueban estos en orden. */
const GROQ_FALLBACK_MODELS = ["llama-3.1-8b-instant", "openai/gpt-oss-20b"];

const MAX_MESSAGE_CHARS = 1000;
const MAX_TURNS = 16;
const MAX_TOTAL_CHARS = 8000;
const MAX_OUTPUT_TOKENS = 600;
const RATE_MAX = 15;
const RATE_WINDOW_MS = 10 * 60 * 1000;

type ChatMessage = { role: "user" | "assistant"; content: string };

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
    const text = content.trim();
    if (!text || text.length > MAX_MESSAGE_CHARS) return null;
    return { role, content: text } as ChatMessage;
  });
  if (messages.some((m) => m === null)) return null;
  const valid = messages as ChatMessage[];
  if (valid[valid.length - 1].role !== "user") return null;
  if (valid.reduce((n, m) => n + m.content.length, 0) > MAX_TOTAL_CHARS) return null;
  // Gemini exige que la conversación empiece con el usuario.
  while (valid.length && valid[0].role !== "user") valid.shift();
  return valid.length ? valid : null;
}

export default async (req: Request) => {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!sameOrigin(req)) return json(403, { error: "forbidden" });

  const ip =
    req.headers.get("x-nf-client-connection-ip") ??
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
  // cortes de conexión entre el proveedor, Netlify y el navegador.
  const answer = (await askGemini(messages, diag)) ?? (await askGroq(messages, diag));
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
};

type Answer = { source: "gemini" | "groq"; text: string };

const TIMEOUT_MS = 15000;

async function askGemini(messages: ChatMessage[], diag: Diag): Promise<Answer | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    diag.gemini = "nokey";
    return null;
  }
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const res = await fetch(`${API_BASE}/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents: messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS },
    }),
  }).catch(() => null);
  if (!res?.ok) {
    // Solo el código de estado: nunca se registra el contenido del chat.
    diag.gemini = String(res?.status ?? "network");
    console.error("gemini_error", diag.gemini);
    return null;
  }
  const data = (await res.json().catch(() => null)) as any;
  const text = ((data?.candidates?.[0]?.content?.parts ?? []) as { text?: string; thought?: boolean }[])
    .filter((p) => !p.thought)
    .map((p) => p.text ?? "")
    .join("")
    .trim();
  if (!text) {
    diag.gemini = "empty";
    return null;
  }
  return { source: "gemini", text };
}

async function askGroq(messages: ChatMessage[], diag: Diag): Promise<Answer | null> {
  const apiKey = process.env.GROQ_API_KEY?.trim();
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
        temperature: 0.4,
        messages: [{ role: "system", content: SYSTEM_INSTRUCTION }, ...messages],
      }),
    }).catch(() => null);
    const status = String(res?.status ?? "network");
    if (res?.ok) {
      const data = (await res.json().catch(() => null)) as any;
      const text = String(data?.choices?.[0]?.message?.content ?? "").trim();
      if (text) {
        diag.groq = [...tried, "200"].join(",");
        return { source: "groq", text };
      }
      tried.push("200-empty");
      continue;
    }
    tried.push(status);
    // Solo un modelo retirado o inválido justifica probar el siguiente.
    if (status !== "400" && status !== "404") break;
  }
  diag.groq = tried.join(",");
  console.error("groq_error", diag.groq);
  return null;
}
