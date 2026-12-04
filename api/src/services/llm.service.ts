import OpenAI from "openai";
import { llmConfig } from "../config/llm.config.js";
import { AppError } from "../utils/app-error.js";

export type LLMMessage =
  | {
      role: "system";
      content: string;
    }
  | {
      role: "user";
      content: string;
    }
  | {
      role: "assistant";
      content: string;
    };

const client = new OpenAI({
  baseURL: llmConfig.baseURL,
  apiKey: llmConfig.apiKey,
  timeout: llmConfig.timeoutMs,
  maxRetries: 1,
});

export async function generateChatCompletion(
  messages: LLMMessage[],
): Promise<string> {
  try {
    const request: OpenAI.ChatCompletionCreateParamsNonStreaming & {
      thinking: { type: "disabled" };
    } = {
      model: llmConfig.model,
      messages,
      max_tokens: 2048,
      thinking: { type: "disabled" },
      stream: false,
    };
    const completion = await client.chat.completions.create(request);
    const choice = completion.choices[0];

    console.log("[LLM Service] Finish Reason:", choice?.finish_reason);

    const content = choice?.message.content;
    if (typeof content !== "string" || !content.trim()) {
      throw new AppError(502, "LLM_EMPTY_RESPONSE", "大模型未返回有效内容");
    }
    return content.trim();
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    console.error(
      "[LLM Service] Request Failed:",
      error instanceof Error ? error.message : error,
    );

    throw new AppError(
      502,
      "LLM_REQUEST_FAILED",
      "大模型服务暂时不可用，请稍后重试",
    );
  }
}
