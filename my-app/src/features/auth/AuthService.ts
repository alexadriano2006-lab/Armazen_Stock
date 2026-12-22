import { AuthRepository } from "./AuthRepository";
import type { LoginResponse } from "./types";

export class AuthService {
  constructor(private readonly repository = new AuthRepository()) {}

  async login(email: string, password: string): Promise<LoginResponse> {
    const result = await this.repository.login(email, password);

    if (
      !result ||
      typeof result.token !== "string" ||
      !result.user ||
      typeof result.user.id !== "number" ||
      typeof result.user.email !== "string"
    ) {
      throw new Error("A resposta de autenticação da API é inválida.");
    }

    return result;
  }
}
