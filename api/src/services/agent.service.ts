import { DEVPILOT_SYSTEM_PROMPT } from "../prompts/devpilot.system.js";

import {
  generateChatCompletionResponse,
  type LLMMessage,
  type LLMToolChoice,
} from "./llm.service.js";

import { DEVPILOT_TOOLS } from "../tools/tool-definitions.js";

import { executeToolCall } from "../tools/tool-executor.js";

import { AppError } from "../utils/app-error.js";

// 最大工具执行轮次
const MAX_TOOL_ROUNDS = 3;

// Agent 执行入口
export async function runAgent(
  userInput: string,
  initialToolChoice: LLMToolChoice = "auto",
): Promise<string> {
  // 初始化对话上下文
  const messages: LLMMessage[] = [
    {
      role: "system",
      content: DEVPILOT_SYSTEM_PROMPT,
    },
    {
      role: "user",
      content: userInput,
    },
  ];

  let toolRounds = 0;

  while (true) {
    // 1. 调用模型
    const completion = await generateChatCompletionResponse(
      messages,
      DEVPILOT_TOOLS,
      toolRounds === 0 ? initialToolChoice : "auto",
    );

    const assistantMessage = completion.choices[0]?.message;

    if (!assistantMessage) {
      throw new AppError(502, "LLM_EMPTY_RESPONSE", "模型没有返回有效响应");
    }

    // 2. 判断是否需要调用工具
    const toolCalls = assistantMessage.tool_calls ?? [];

    // 没有工具调用，说明模型已经可以直接回答
    if (toolCalls.length === 0) {
      const content = assistantMessage.content;

      if (typeof content !== "string" || !content.trim()) {
        throw new AppError(502, "LLM_EMPTY_RESPONSE", "模型未返回有效文本");
      }

      return content.trim();
    }

    // 3. 限制工具调用次数，避免无限循环
    if (toolRounds >= MAX_TOOL_ROUNDS) {
      throw new AppError(
        502,
        "LLM_TOOL_CALL_LIMIT_EXCEEDED",
        "模型工具调用超过最大执行轮次",
      );
    }

    toolRounds += 1;

    // 4. 将模型的工具调用请求加入上下文
    messages.push({
      role: "assistant",
      content: assistantMessage.content,
      tool_calls: toolCalls,
    });

    // 5. 逐个执行模型请求的工具
    for (const toolCall of toolCalls) {
      if (toolCall.type !== "function") {
        throw new AppError(
          502,
          "UNSUPPORTED_TOOL_TYPE",
          "不支持的工具调用类型",
        );
      }

      const toolResult = await executeToolCall(
        toolCall.function.name,
        toolCall.function.arguments,
      );

      // 6. 将执行结果交还模型
      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: toolResult,
      });
    }

    // 7. 继续循环，让模型根据工具结果生成回答
  }
}
