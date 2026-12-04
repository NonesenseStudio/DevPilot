import type { Message } from "../types/conversation.js";
import {
  createConversation,
  getConversationById,
  addMessage,
} from "./conversation.service.js";
import type { Conversation } from "../types/conversation.js";
import { AppError } from "../utils/app-error.js";
import { generateChatCompletion, type LLMMessage } from "./llm.service.js";

// 定义系统提示词
const SYSTEM_PROMPT = `
你是 DevPilot，一名专业的 AI 编程助手。

请遵循以下规则：
1. 默认使用中文回答。
2. 技术问题优先解释原理，再提供代码示例。
3. 代码示例优先使用 TypeScript。
4. 回答应当准确、清晰、结构化。
5. 对不确定的信息明确说明，不要编造。
`;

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
      content: SYSTEM_PROMPT,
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
