import type { Request, Response, NextFunction, RequestHandler } from "express";

import type { ZodType } from "zod";

import { AppError } from "../utils/app-error.js";

type RequestPart = "body" | "params" | "query";

export function validate(
  schema: ZodType,
  part: RequestPart = "body",
): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[part]);

    if (!result.success) {
      return next(
        new AppError(
          400,
          "VALIDATION_ERROR",
          "请求参数校验失败",
          result.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
          })),
        ),
      );
    }

    // 将校验、转换后的数据保存下来
    res.locals.validated = {
      ...res.locals.validated,
      [part]: result.data,
    };

    next();
  };
}
