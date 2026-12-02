import type { Request, Response } from "express";
import type { ConversationIdParams } from "../schemas/conversation.schema.js";
import {
  getConversations,
  getConversationById,
  deleteConversation,
} from "../services/conversation.service.js";
import { success } from "../utils/response.js";

export function getConversationsController(req: Request, res: Response) {
  const conversations = getConversations();
  return success(res, conversations);
}

export function getConversationController(req: Request, res: Response) {
  const params = res.locals.validated.params as ConversationIdParams;
  const conversation = getConversationById(params.conversationId);
  return success(res, conversation);
}

export function deleteConversationController(req: Request, res: Response) {
  const params = res.locals.validated.params as ConversationIdParams;
  deleteConversation(params.conversationId);
  return success(res, { message: "会话已删除" });
}
