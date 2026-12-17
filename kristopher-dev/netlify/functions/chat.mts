/** Netlify Function: delega en la lógica compartida del chat (server/chat-handler.ts). */
import { handleChat } from "../../server/chat-handler.js";

export default (req: Request) => handleChat(req);
