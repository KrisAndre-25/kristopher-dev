/**
 * Vercel Function (runtime Node): /api/chat.
 * La lógica, los límites y la llamada a Groq están en server/chat-handler.ts
 * (los imports llevan .js porque Node los resuelve así en producción).
 * La API key va en la variable de entorno GROQ_API_KEY del proyecto en Vercel.
 */
import { handleChat } from "../server/chat-handler.js";

export const config = { maxDuration: 30 };

export function POST(req: Request) {
  return handleChat(req);
}
