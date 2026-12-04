import type { Request, Response } from "express";
import type { ChatRequest } from "../schemas/chat.schema.js";
import { sendChatMessage } from "../services/chat.service.js";
import { success } from "../utils/response.js";

export async function chatController(_req: Request, res: Response) {
  const body = res.locals.validated.body as ChatRequest;
  const result = await sendChatMessage(body.message, body.conversationId);

  return success(res, result);
}
