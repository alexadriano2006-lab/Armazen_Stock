import { apiClient } from "@/shared/services/api";

export interface HealthStatus {
  status: string;
  message: string;
}

export class DashboardRepository {
  health() {
    return apiClient.get<HealthStatus>("/health");
  }
}
