import { API_BASE_URL } from "@/shared/config/apiConfig";
import { ApiClient } from "./ApiClient";

export const apiClient = new ApiClient(API_BASE_URL);
