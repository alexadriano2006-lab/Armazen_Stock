import { apiClient } from "@/shared/services/api";
import type { LoginResponse } from "./types";

export class AuthRepository {
  login(email: string, password: string) {
    return apiClient.post<LoginResponse>("/auth", { email, password });
  }
}
