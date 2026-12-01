export interface User {
  id: number;
  username: string;
  role: string;
}

const users: User[] = [
  { id: 1, username: "admin", role: "admin" },
  { id: 2, username: "developer", role: "user" },
];

export function getUserById(id: number): User | undefined {
  return users.find((user) => user.id === id);
}
