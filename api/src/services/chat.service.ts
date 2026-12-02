import type { Message } from "../types/conversation.js";
import {
  createConversation,
  getConversationById,
  addMessage,
} from "./conversation.service.js";
import type { Conversation } from "../types/conversation.js";
import { AppError } from "../utils/app-error.js";

export interface ChatResult {
  conversationId: string;
  userMessage: Message;
  assistantMessage: Message;
}

// 模拟 AI 回复
function generateMockReply(message: string): string {
  return [
    "【DevPilot 模拟 AI】",
    "",
    `你发送的消息是：${message}`,
    "",
    "当前使用的是模拟回复服务。",
    "Day 3 将正式接入兼容 OpenAI 接口的大模型。",
  ].join("\n");
}

export function sendChatMessage(
  message: string,
  conversationId: string | undefined,
): ChatResult {
  // 如果没有提供 conversationId，则创建一个新的会话
  let conversation: Conversation;
  if (conversationId) {
    conversation = getConversationById(conversationId);
  } else {
    const firstUserMessage = message.trim();
    if (!firstUserMessage) {
      throw new AppError(400, "EMPTY_CONVERSATION_TITLE", "会话标题不能为空");
    }
    const title = [...firstUserMessage].slice(0, 30).join("");
    conversation = createConversation(title);
  }
  // 添加用户消息
  const userMessage = addMessage(conversation.id, "user", message);

  // 生成 AI 回复
  const reply = generateMockReply(message);
  const assistantMessage = addMessage(conversation.id, "assistant", reply);

  return {
    conversationId: conversation.id,
    userMessage,
    assistantMessage,
  };
}
