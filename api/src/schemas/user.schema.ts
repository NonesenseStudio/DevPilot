import { z } from "zod";

export const userIdSchema = z.object({
  id: z
    .string()
    .regex(/^[1-9]\d*$/, "用户 ID 必须是正整数")
    .transform(Number)
    .refine(Number.isSafeInteger, "用户 ID 超出安全整数范围"),
});

export const userListQuerySchema = z.object({
  page: z
    .string()
    .regex(/^[1-9]\d*$/, "页码必须是正整数")
    .transform(Number)
    .refine(Number.isSafeInteger, "页码超出安全整数范围")
    .optional()
    .transform((value) => value ?? 1),

  pageSize: z
    .string()
    .regex(/^[1-9]\d*$/, "每页数量必须是正整数")
    .transform(Number)
    .refine(
      (value) => Number.isSafeInteger(value) && value <= 100,
      "每页数量必须在 1～100 之间",
    )
    .optional()
    .transform((value) => value ?? 10),
});

export type UserIdSchema = z.infer<typeof userIdSchema>;
export type UserListQuery = z.infer<typeof userListQuerySchema>;
