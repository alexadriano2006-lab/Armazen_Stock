import { apiClient } from "@/shared/services/api";
import type { Profile, ProfileInput } from "./types";

export class ProfilesRepository {
  list() {
    return apiClient.get<Profile[]>("/profiles");
  }

  create(input: ProfileInput) {
    return apiClient.post<Profile>("/profiles", input);
  }

  update(id: number, input: ProfileInput) {
    return apiClient.patch<Profile>(`/profiles/${id}`, input);
  }

  delete(id: number) {
    return apiClient.delete<void>(`/profiles/${id}`);
  }
}
