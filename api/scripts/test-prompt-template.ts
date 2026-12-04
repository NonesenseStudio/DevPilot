import { DEVPILOT_SYSTEM_PROMPT } from "../src/prompts/devpilot.system.js";

import { CODE_REVIEW_USER_PROMPT } from "../src/prompts/code-review.prompt.js";

import {
  generateChatCompletion,
  type LLMMessage,
} from "../src/services/llm.service.js";

// 模拟用户提交的代码
const code = `
interface User {
  id: number;
  name: string;
}

function getUserName(user: User | null): string {
  return user.name.toUpperCase();
}
`;

// 1. 渲染 Prompt 模板
const userPrompt = CODE_REVIEW_USER_PROMPT({
  language: "TypeScript",
  framework: "Node.js + Express",
  code,
});

// 2. 构造 LLM Messages
const messages: LLMMessage[] = [
  {
    role: "system",
    content: DEVPILOT_SYSTEM_PROMPT,
  },
  {
    role: "user",
    content: userPrompt,
  },
];

// 3. 调用真实模型
async function main() {
  console.log("========== 渲染后的 Prompt ==========\n");

  console.log(userPrompt);

  console.log("\n========== AI 代码审查结果 ==========\n");

  const result = await generateChatCompletion(messages);

  console.log(result);
}

main().catch((error: unknown) => {
  console.error("Prompt Template 测试失败：");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
