import type { Request, Response } from "express";
import { getSystemInfo } from "../services/system.service.js";
import { success } from "../utils/response.js";

export function getSystemInfoController(req: Request, res: Response) {
  const data = getSystemInfo();
  return success(res, data);
}
