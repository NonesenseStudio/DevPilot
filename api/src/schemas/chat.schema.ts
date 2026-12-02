import { z } from "zod";

export const chatRequestSchema = z.object({
  conversationId: z.uuid("会话 ID 格式不正确").optional(),
  message: z
    .string()
    .trim()
    .min(1, "消息内容不能为空")
    .max(4000, "消息内容不能超过 4000 个字符"),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
