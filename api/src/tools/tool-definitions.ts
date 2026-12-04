import type { LLMTool } from "../services/llm.service.js";

// 向模型公开的工具列表
export const DEVPILOT_TOOLS: LLMTool[] = [
  {
    type: "function",
    function: {
      name: "add_numbers",

      description: "将两个数字相加。当用户要求进行加法计算时使用。",

      parameters: {
        type: "object",

        properties: {
          a: {
            type: "number",
            description: "第一个加数",
          },

          b: {
            type: "number",
            description: "第二个加数",
          },
        },

        required: ["a", "b"],

        additionalProperties: false,
      },
    },
  },
];
