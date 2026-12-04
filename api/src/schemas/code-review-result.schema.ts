import { z } from "zod";

// 单个代码问题
export const codeReviewIssueSchema = z.object({
  title: z.string().min(1, "问题名称不能为空"),

  severity: z.enum(["critical", "high", "medium", "low"]),

  description: z.string().min(1, "问题描述不能为空"),

  recommendation: z.string().min(1, "修改建议不能为空"),
});

// 完整代码审查结果
export const codeReviewResultSchema = z.object({
  overallAssessment: z.string().min(1, "整体评价不能为空"),

  issues: z.array(codeReviewIssueSchema),

  improvedCode: z.string(),
});

// 从 Zod Schema 自动推导 TypeScript 类型
export type CodeReviewResult = z.infer<typeof codeReviewResultSchema>;
