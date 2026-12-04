import { z } from "zod";
import { AppError } from "../utils/app-error.js";

// 定义 add_numbers 参数 Schema
const addNumbersArgsSchema = z
  .object({
    a: z.number().finite(),
    b: z.number().finite(),
  })
  .strict();

// 解析并校验模型生成的参数
function parseToolArguments<T extends z.ZodType>(
  rawArguments: string,
  schema: T,
): z.infer<T> {
  let parsed: unknown;

  // 第一层：JSON 解析
  try {
    parsed = JSON.parse(rawArguments) as unknown;
  } catch {
    throw new AppError(
      502,
      "INVALID_TOOL_ARGUMENTS_JSON",
      "模型生成的工具参数不是有效 JSON",
    );
  }

  // 第二层：Zod 校验
  const result = schema.safeParse(parsed);

  if (!result.success) {
    throw new AppError(
      502,
      "INVALID_TOOL_ARGUMENTS",
      "模型生成的工具参数不符合要求",
      result.error.issues.map((issue) => ({
        path: issue.path.map(String).join("."),
        message: issue.message,
      })),
    );
  }

  return result.data;
}

// 实际工具执行器
export async function executeToolCall(
  name: string,
  rawArguments: string,
): Promise<string> {
  switch (name) {
    case "add_numbers": {
      const { a, b } = parseToolArguments(rawArguments, addNumbersArgsSchema);

      const result = a + b;

      if (!Number.isFinite(result)) {
        throw new AppError(
          422,
          "INVALID_CALCULATION_RESULT",
          "计算结果超出有效数字范围",
        );
      }

      return JSON.stringify({
        result,
      });
    }

    default:
      throw new AppError(502, "UNKNOWN_TOOL", `未注册的工具：${name}`);
  }
}
