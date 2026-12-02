import { AppError } from "../utils/app-error.js";

// 用户数据类型
export interface User {
  id: number;
  username: string;
  role: string;
}

const users: User[] = [
  { id: 1, username: "admin", role: "admin" },
  { id: 2, username: "developer", role: "user" },
];

export function getUserById(id: number): User {
  const user = users.find((user) => user.id === id);
  if (!user) {
    throw new AppError(404, "USER_NOT_FOUND", `用户 ${id} 不存在`);
  }
  return user;
}

export function getUsers(page: number = 1, pageSize: number = 10): User[] {
  const startIndex = (page - 1) * pageSize;

  return users.slice(startIndex, startIndex + pageSize);
}
