import type { Request, Response } from "express";
import { getUserById, getUsers } from "../services/user.service.js";
import { success } from "../utils/response.js";
import type { UserListQuery } from "../schemas/user.schema.js";

interface ValidateUserParams {
  id: number;
}

export function getUserController(req: Request, res: Response) {
  const params = res.locals.validated.params as ValidateUserParams;
  const user = getUserById(params.id);
  return success(res, user);
}

export function getUsersController(req: Request, res: Response) {
  const { page, pageSize } = res.locals.validated.query as UserListQuery;
  const users = getUsers(page, pageSize);
  return success(res, users);
}
