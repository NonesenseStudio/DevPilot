import { CODE_REVIEW_USER_PROMPT } from "../code-review.prompt.js";

// Few-shot 示例消息类型
type FewShotMessage = {
  role: "user" | "assistant";
  content: string;
};

// 示例一：不存在明确问题
const normalCode = `
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}
`.trim();

// 示例二：存在 null 访问问题
const problematicCode = `
type User = {
  email: string;
};

function getEmail(user: User | null): string {
  return user.email.toLowerCase();
}
`.trim();

// 代码审查 Few-shot 示例
export const CODE_REVIEW_FEW_SHOT_MESSAGES: FewShotMessage[] = [
  // ===== 示例一：正常代码 =====
  {
    role: "user",
    content: CODE_REVIEW_USER_PROMPT({
      language: "TypeScript",
      framework: "Node.js + Express",
      code: normalCode,
    }),
  },
  {
    role: "assistant",
    content: `
一、代码整体评价

代码逻辑清晰，能够正确完成邮箱字符串的去除首尾空格和小写转换。

二、发现的问题

未发现明确的逻辑错误或类型安全问题。

三、修改建议

目前没有必须修改的内容。
如果业务要求校验邮箱格式，可以在其他业务层增加验证。

四、优化后的参考代码

~~~typescript
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}
~~~
`.trim(),
  },

  // ===== 示例二：存在空值访问问题 =====
  {
    role: "user",
    content: CODE_REVIEW_USER_PROMPT({
      language: "TypeScript",
      framework: "Node.js + Express",
      code: problematicCode,
    }),
  },
  {
    role: "assistant",
    content: `
一、代码整体评价

函数意图明确，但存在确定的运行时风险。

二、发现的问题

user 的类型允许为 null，但代码直接访问 user.email。

当 user 为 null 时，会触发 TypeError。

开启 strictNullChecks 时，TypeScript 也会报告类型错误。

三、修改建议

明确 null 场景的业务处理方式。
如果 null 属于非法状态，可以抛出明确错误。

四、优化后的参考代码

~~~typescript
type User = {
  email: string;
};

function getEmail(user: User | null): string {
  if (user === null) {
    throw new Error("user is required");
  }

  return user.email.toLowerCase();
}
~~~
`.trim(),
  },
];
