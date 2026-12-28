
import { api, setAuthToken } from "../../../shared/services/api.js";

export const authService = {
  async login(email, password) {
    const result = await api.post("/auth", { email, password });

    if (
      !result ||
      typeof result.token !== "string" ||
      !result.user ||
      typeof result.user !== "object"
    ) {
      throw new Error("A resposta de autenticação da API é inválida.");
    }

    setAuthToken(result.token);
    return result;
  },

  async me() {
    const result = await api.get("/auth/me");

    if (!result?.user || typeof result.user !== "object") {
      throw new Error("Não foi possível recuperar o usuário autenticado.");
    }

    return result.user;
  },
};
