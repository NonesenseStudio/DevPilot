import { z } from "zod";

const llmEnvSchema = z.object({
  LLM_API_KEY: z.string().min(1, "LLM_API_KEY 不能为空"),
  LLM_BASE_URL: z.string().url("LLM_BASE_URL 必须是有效的 URL"),
  LLM_MODEL: z.string().min(1, "LLM_MODEL 不能为空"),
  LLM_TIMEOUT_MS: z
    .number()
    .int()
    .positive("LLM_TIMEOUT_MS 必须是正整数")
    .optional()
    .default(60000),
});

const result = llmEnvSchema.safeParse(process.env);

if (!result.success) {
  const details = result.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  throw new Error(`LLM 配置错误：\n${details}`);
}

export const llmConfig = {
  apiKey: result.data.LLM_API_KEY,
  baseURL: result.data.LLM_BASE_URL,
  model: result.data.LLM_MODEL,
  timeoutMs: result.data.LLM_TIMEOUT_MS,
};
