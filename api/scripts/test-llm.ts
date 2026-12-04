import { generateChatCompletion } from "../src/services/llm.service.js";

async function main() {
  console.log("正在连接 DeepSeek API...");

  const reply = await generateChatCompletion([
    {
      role: "system",
      content: "你是 DevPilot 的模型连通性测试助手，请用中文简洁回答。",
    },
    {
      role: "user",
      content: "请只回复：DeepSeek API 连接成功。",
    },
  ]);

  console.log("\n========== 模型返回结果 ==========");
  console.log(reply);
  console.log("==================================");
}

main().catch((error: unknown) => {
  console.error("DeepSeek API 测试失败：");
  console.error(error instanceof Error ? error.message : error);

  process.exitCode = 1;
});
