import { apiClient } from "@/shared/services/api";
import type { Permission } from "./types";

export class PermissionsRepository {
  list() {
    return apiClient.get<Permission[]>("/permissions");
  }
}
