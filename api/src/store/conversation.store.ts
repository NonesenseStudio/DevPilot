import type { Conversation } from "../types/conversation.js";

// 当前阶段使用内存存储
export const conversationStore = new Map<string, Conversation>();
