import { DEVPILOT_SYSTEM_PROMPT } from "../src/prompts/devpilot.system.js";

import { CODE_REVIEW_USER_PROMPT } from "../src/prompts/code-review.prompt.js";

import { CODE_REVIEW_FEW_SHOT_MESSAGES } from "../src/prompts/examples/code-review.examples.js";

import {
  generateChatCompletion,
  type LLMMessage,
} from "../src/services/llm.service.js";

// 当前实际审查任务
const code = `
interface User {
  id: number;
  name: string;
}

function getUserName(user: User | null): string {
  return user.name.toUpperCase();
}
`;

// 1. 渲染当前任务 Prompt
const userPrompt = CODE_REVIEW_USER_PROMPT({
  language: "TypeScript",
  framework: "Node.js + Express",
  code,
});

// 2. Zero-shot Messages
const zeroShotMessages: LLMMessage[] = [
  {
    role: "system",
    content: DEVPILOT_SYSTEM_PROMPT,
  },
  {
    role: "user",
    content: userPrompt,
  },
];

// 3. Few-shot Messages
const fewShotMessages: LLMMessage[] = [
  {
    role: "system",
    content: DEVPILOT_SYSTEM_PROMPT,
  },

  // 插入预先准备好的示例
  ...CODE_REVIEW_FEW_SHOT_MESSAGES,

  // 最后放入当前真实任务
  {
    role: "user",
    content: userPrompt,
  },
];

// 4. 执行对比实验
async function main() {
  console.log("\n========== Zero-shot 结果 ==========\n");

  const zeroShotResult = await generateChatCompletion(zeroShotMessages);

  console.log(zeroShotResult);

  console.log("\n========== Few-shot 结果 ==========\n");

  const fewShotResult = await generateChatCompletion(fewShotMessages);

  console.log(fewShotResult);
}

main().catch((error: unknown) => {
  console.error("Few-shot 测试失败：");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
