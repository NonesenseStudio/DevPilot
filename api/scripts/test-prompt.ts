import { generateChatCompletion } from "../src/services/llm.service";
import type { LLMMessage } from "../src/services/llm.service";

// 测试问题
const question = `
Vue 3 中 ref 和 reactive 有什么区别？
`;

// Prompt A：简单提示词
const simplePrompt: LLMMessage[] = [
  {
    role: "system",
    content: "你是一个 AI 助手。",
  },
  {
    role: "user",
    content: question,
  },
];

// Prompt B：结构化提示词
const structuredPrompt: LLMMessage[] = [
  {
    role: "system",
    content: `
你是一名资深 Vue 3 前端工程师。

你的任务是向有 JavaScript 基础的开发者解释
Vue 3 的核心技术。

回答要求：

1. 使用中文回答。
2. 先解释 ref 和 reactive 的核心区别。
3. 解释二者的使用场景。
4. 使用 TypeScript 提供代码示例。
5. 说明使用时需要注意的问题。

回答结构：

一、核心区别
二、使用场景
三、代码示例
四、注意事项

回答应当准确、清晰，避免无关内容。
    `.trim(),
  },
  {
    role: "user",
    content: question,
  },
];

async function main() {
  console.log("\n========== Prompt A ==========\n");

  const resultA = await generateChatCompletion(simplePrompt);

  console.log(resultA);

  console.log("\n========== Prompt B ==========\n");

  const resultB = await generateChatCompletion(structuredPrompt);

  console.log(resultB);
}

main().catch((error: unknown) => {
  console.error("Prompt 测试失败：");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
