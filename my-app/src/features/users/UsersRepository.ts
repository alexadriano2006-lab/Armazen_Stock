import { apiClient } from "@/shared/services/api";
import type {
  AssignProfileInput,
  CreateUserInput,
  UpdateUserInput,
  User,
} from "./types";

interface UserResponse {
  user: User;
}

export class UsersRepository {
  list() {
    return apiClient.get<User[]>("/users");
  }

  async create(input: CreateUserInput) {
    const response = await apiClient.post<UserResponse>("/users", input);
    return response.user;
  }

  async update(id: number, input: UpdateUserInput) {
    const response = await apiClient.patch<UserResponse>(`/users/${id}`, input);
    return response.user;
  }

  async assignProfile(id: number, input: AssignProfileInput) {
    const response = await apiClient.patch<UserResponse>(
      `/users/${id}/profile`,
      input,
    );
    return response.user;
  }

  delete(id: number) {
    return apiClient.delete<{ message: string }>(`/users/${id}`);
  }
}
