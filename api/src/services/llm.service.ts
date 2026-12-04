import OpenAI from "openai";
import { llmConfig } from "../config/llm.config.js";
import { AppError } from "../utils/app-error.js";

export type LLMMessage =
  OpenAI.ChatCompletionCreateParamsNonStreaming["messages"][number];

export type LLMTool = NonNullable<
  OpenAI.ChatCompletionCreateParamsNonStreaming["tools"]
>[number];

export type LLMToolChoice = "auto" | "none" | "required";

const client = new OpenAI({
  baseURL: llmConfig.baseURL,
  apiKey: llmConfig.apiKey,
  timeout: llmConfig.timeoutMs,
  maxRetries: 1,
});

// 通用模型请求方法
async function requestCompletion(
  messages: LLMMessage[],
  tools?: LLMTool[],
  toolChoice: LLMToolChoice = "auto",
) {
  try {
    const request: OpenAI.ChatCompletionCreateParamsNonStreaming & {
      thinking: { type: "disabled" };
    } = {
      model: llmConfig.model,
      messages,
      max_tokens: 2048,
      thinking: { type: "disabled" },
      ...(tools?.length
        ? {
            tools,
            tool_choice: toolChoice,
          }
        : {}),
      stream: false,
    };

    const completion = await client.chat.completions.create(request);

    const choice = completion.choices[0];

    console.log("[LLM Service] Finish Reason:", choice?.finish_reason);

    return completion;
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

// 普通文本生成
export async function generateChatCompletion(
  messages: LLMMessage[],
): Promise<string> {
  const completion = await requestCompletion(messages);

  const content = completion.choices[0]?.message.content;

  if (typeof content !== "string" || !content.trim()) {
    throw new AppError(502, "LLM_EMPTY_RESPONSE", "大模型未返回有效内容");
  }

  return content.trim();
}

// 返回完整模型响应，保留 tool_calls
export async function generateChatCompletionResponse(
  messages: LLMMessage[],
  tools?: LLMTool[],
  toolChoice: LLMToolChoice = "auto",
) {
  return requestCompletion(messages, tools, toolChoice);
}
