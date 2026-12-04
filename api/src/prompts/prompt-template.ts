export type PromptTemplate<TVariables extends object> = (
  variables: TVariables,
) => string;

/**
 * 创建一个可复用的 Prompt 模板。
 *
 * 支持：
 * {{variable}} 格式的变量占位符。
 */
export function createPromptTemplate<TVariables extends object>(
  template: string,
): PromptTemplate<TVariables> {
  // 提取模板中所有变量名称
  const variableNames = Array.from(
    new Set(
      Array.from(template.matchAll(/\{\{(\w+)\}\}/g))
        .map((match) => match[1])
        .filter((name): name is string => Boolean(name)),
    ),
  );

  return (variables: TVariables): string => {
    const values = variables as Record<string, unknown>;

    // 检查是否存在缺失变量
    const missingVariables = variableNames.filter(
      (name) =>
        !Object.hasOwn(values, name) || typeof values[name] !== "string",
    );

    if (missingVariables.length > 0) {
      throw new Error(`Prompt 模板缺少变量：${missingVariables.join(", ")}`);
    }

    // 替换模板变量
    return template.replace(
      /\{\{(\w+)\}\}/g,
      (_placeholder, name: string) => values[name] as string,
    );
  };
}
