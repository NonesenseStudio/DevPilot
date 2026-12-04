import { DEVPILOT_SYSTEM_PROMPT } from "../src/prompts/devpilot.system.js";

import { CODE_REVIEW_JSON_USER_PROMPT } from "../src/prompts/code-review-json.prompt.js";

import {
  codeReviewResultSchema,
  type CodeReviewResult,
} from "../src/schemas/code-review-result.schema.js";

import {
  generateChatCompletion,
  type LLMMessage,
} from "../src/services/llm.service.js";

import { AppError } from "../src/utils/app-error.js";

// 解析并校验模型返回的数据
function parseCodeReviewResult(content: string): CodeReviewResult {
  // 第一层：JSON 语法解析
  let parsed: unknown;

  try {
    parsed = JSON.parse(content) as unknown;
  } catch {
    throw new AppError(502, "LLM_INVALID_JSON", "模型返回的内容不是有效 JSON");
  }

  // 第二层：Zod Schema 校验
  const result = codeReviewResultSchema.safeParse(parsed);

  if (!result.success) {
    throw new AppError(
      502,
      "LLM_SCHEMA_VALIDATION_FAILED",
      "模型返回的数据不符合代码审查结果格式",
      result.error.issues.map((issue) => ({
        path: issue.path.map(String).join("."),
        message: issue.message,
      })),
    );
  }

  // 返回经过校验的数据
  return result.data;
}

// 测试代码
const code = `
interface User {
  id: number;
  name: string;
}

function getUserName(user: User | null): string {
  return user.name.toUpperCase();
}
`;

async function main() {
  // 1. 渲染 Prompt
  const userPrompt = CODE_REVIEW_JSON_USER_PROMPT({
    language: "TypeScript",
    framework: "Node.js + Express",
    code,
  });

  // 2. 构造 Messages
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

  // 3. 调用模型
  const rawResult = await generateChatCompletion(messages);

  console.log("\n========== 模型原始响应 ==========\n");

  console.log(rawResult);

  // 4. 解析并校验
  const reviewResult = parseCodeReviewResult(rawResult);

  console.log("\n========== 校验后的结构化数据 ==========\n");

  console.log(JSON.stringify(reviewResult, null, 2));

  // 5. 直接使用类型安全的数据
  console.log("\n========== 业务代码读取字段 ==========\n");

  console.log("整体评价：", reviewResult.overallAssessment);

  console.log("问题数量：", reviewResult.issues.length);

  for (const issue of reviewResult.issues) {
    console.log("问题名称：", issue.title);
    console.log("严重程度：", issue.severity);
    console.log("修改建议：", issue.recommendation);
  }
}

main().catch((error: unknown) => {
  console.error("Structured Output 测试失败：");

  console.error(error instanceof Error ? error.message : error);

  if (error instanceof AppError && error.details) {
    console.error("校验详情：", error.details);
  }

  process.exitCode = 1;
});
