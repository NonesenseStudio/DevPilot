import { z } from "zod";

export const conversationIdSchema = z.object({
  conversationId: z.uuid("会话 ID 格式不正确"),
});

export type ConversationIdParams = z.infer<typeof conversationIdSchema>;
