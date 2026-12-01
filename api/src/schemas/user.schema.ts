import z from "zod";

export const userIdSchema = z.object({
  id: z
    .string()
    .regex(/^[1-9]\d*$/, "用户 ID 必须是正整数")
    .transform(Number)
    .refine(Number.isSafeInteger, "用户 ID 超出安全整数范围"),
});

export type UserIdSchema = z.infer<typeof userIdSchema>;
