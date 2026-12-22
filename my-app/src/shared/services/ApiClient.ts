import { ApiError } from "@/shared/types/api";

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

function getErrorMessage(payload: unknown, status: number) {
  if (
    payload &&
    typeof payload === "object" &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message;
  }

  return `Erro HTTP ${status}`;
}

export class ApiClient {
  private token: string | null = null;
  private unauthorizedHandler: (() => void) | null = null;

  constructor(private readonly baseUrl: string) {}

  setToken(token: string | null) {
    this.token = token;
  }

  setUnauthorizedHandler(handler: (() => void) | null) {
    this.unauthorizedHandler = handler;
  }

  get<T>(path: string) {
    return this.request<T>(path);
  }

  post<T>(path: string, body: unknown) {
    return this.request<T>(path, { method: "POST", body });
  }

  patch<T>(path: string, body: unknown) {
    return this.request<T>(path, { method: "PATCH", body });
  }

  delete<T>(path: string) {
    return this.request<T>(path, { method: "DELETE" });
  }

  private async request<T>(
    path: string,
    options: RequestOptions = {},
  ): Promise<T> {
    const { body, headers, ...requestOptions } = options;
    const requestHeaders = new Headers(headers);

    if (body !== undefined) {
      requestHeaders.set("Content-Type", "application/json");
    }

    if (this.token) {
      requestHeaders.set("Authorization", `Bearer ${this.token}`);
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...requestOptions,
      headers: requestHeaders,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    if (response.status === 204) {
      return undefined as T;
    }

    const contentType = response.headers.get("content-type") || "";
    const rawPayload = await response.text();
    const payload =
      rawPayload && contentType.includes("application/json")
        ? (JSON.parse(rawPayload) as unknown)
        : rawPayload;

    if (!response.ok) {
      if (response.status === 401 && this.token) {
        this.setToken(null);
        this.unauthorizedHandler?.();
      }

      throw new ApiError(getErrorMessage(payload, response.status), response.status, payload);
    }

    return payload as T;
  }
}
