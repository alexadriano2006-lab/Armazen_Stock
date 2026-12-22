export type UserRole = "ADMIN" | "OPERATOR";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: boolean;
  perfilId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
}

export interface AssignProfileInput {
  perfilId: number | null;
}
