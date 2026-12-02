import { randomUUID } from "node:crypto";
import type {
  Conversation,
  ConversationSummary,
  Message,
  MessageRole,
} from "../types/conversation.js";
import { conversationStore } from "../store/conversation.store.js";
import { AppError } from "../utils/app-error.js";

export function createConversation(title: string): Conversation {
  const now = new Date().toISOString();
  const conversation: Conversation = {
    id: randomUUID(),
    title,
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
  conversationStore.set(conversation.id, conversation);
  return conversation;
}

export function getConversationById(id: string): Conversation {
  const conversation = conversationStore.get(id);
  if (!conversation) {
    throw new AppError(404, "CONVERSATION_NOT_FOUND", "会话不存在");
  }
  return conversation;
}

export function getConversations(): ConversationSummary[] {
  return Array.from(conversationStore.values())
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .map((conversation) => ({
      id: conversation.id,
      title: conversation.title,
      createdAt: conversation.createdAt,
      updatedAt: conversation.updatedAt,
      messageCount: conversation.messages.length,
    }));
}

export function addMessage(
  conversationId: string,
  role: MessageRole,
  content: string,
): Message {
  const conversation = getConversationById(conversationId);
  const now = new Date().toISOString();
  const message: Message = {
    id: randomUUID(),
    conversationId,
    role,
    content,
    createdAt: new Date().toISOString(),
  };
  conversation.messages.push(message);
  conversation.updatedAt = now;
  return message;
}

export function deleteConversation(conversationId: string): void {
  const conversation = getConversationById(conversationId);
  conversationStore.delete(conversation.id);
}
