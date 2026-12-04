import type { Message } from "../types/conversation.js";
import {
  createConversation,
  getConversationById,
  addMessage,
} from "./conversation.service.js";
import type { Conversation } from "../types/conversation.js";
import { AppError } from "../utils/app-error.js";
import { generateChatCompletion, type LLMMessage } from "./llm.service.js";
import { DEVPILOT_SYSTEM_PROMPT } from "../prompts/devpilot.system.js";

export interface ChatResult {
  conversationId: string;
  userMessage: Message;
  assistantMessage: Message;
}

// 发送聊天消息
export async function sendChatMessage(
  message: string,
  conversationId: string | undefined,
): Promise<ChatResult> {
  // 1. 获取或创建会话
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

  // 2. 保存用户消息
  const userMessage = addMessage(conversation.id, "user", message);

  // 3. 构造模型上下文
  const messages: LLMMessage[] = [
    {
      role: "system",
      content: DEVPILOT_SYSTEM_PROMPT,
    },
    ...conversation.messages.map((item) => ({
      role: item.role,
      content: item.content,
    })),
  ];

  // 4. 调用真实大模型
  const reply = await generateChatCompletion(messages);

  // 5. 保存 AI 回复
  const assistantMessage = addMessage(conversation.id, "assistant", reply);

  // 6. 返回结果
  return {
    conversationId: conversation.id,
    userMessage,
    assistantMessage,
  };
}
