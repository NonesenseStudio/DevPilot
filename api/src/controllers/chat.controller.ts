import type { Request, Response } from "express";
import type { ChatRequest } from "../schemas/chat.schema.js";
import { sendChatMessage } from "../services/chat.service.js";
import { success } from "../utils/response.js";

export function chatController(req: Request, res: Response) {
  const body = res.locals.validated.body as ChatRequest;
  const result = sendChatMessage(body.message, body.conversationId);

  return success(res, result);
}
