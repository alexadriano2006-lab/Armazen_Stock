export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "OPERATOR";
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}
