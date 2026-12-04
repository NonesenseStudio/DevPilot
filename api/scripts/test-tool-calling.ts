import { runAgent } from "../src/services/agent.service.js";

async function main() {
  console.log("========== Function Calling 测试 ==========\n");

  const result = await runAgent(
    "请使用 add_numbers 工具计算 123 + 456，并告诉我计算结果。不要直接心算。",
    "required",
  );

  console.log("\n========== Agent 最终回答 ==========\n");

  console.log(result);
}

main().catch((error: unknown) => {
  console.error("Function Calling 测试失败：");

  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
