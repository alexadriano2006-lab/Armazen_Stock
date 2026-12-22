import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { PermissionsService } from "@/features/permissions/PermissionsService";
import { ProfilesService } from "@/features/profiles/ProfilesService";
import { UsersService } from "@/features/users/UsersService";
import { DashboardRepository } from "./DashboardRepository";

interface LoadResult<T> {
  data: T | null;
  error: string | null;
}

async function load<T>(
  request: Promise<T>,
  fallback: string,
): Promise<LoadResult<T>> {
  try {
    return { data: await request, error: null };
  } catch (error) {
    return { data: null, error: getErrorMessage(error, fallback) };
  }
}

export interface DashboardSummary {
  api: {
    online: boolean;
    message: string | null;
    error: string | null;
  };
  users: LoadResult<number>;
  profiles: LoadResult<number>;
  permissions: LoadResult<number>;
}

export class DashboardService {
  constructor(
    private readonly repository = new DashboardRepository(),
    private readonly usersService = new UsersService(),
    private readonly profilesService = new ProfilesService(),
    private readonly permissionsService = new PermissionsService(),
  ) {}

  async getSummary() {
    const [health, users, profiles, permissions] = await Promise.all([
      load(this.repository.health(), "Não foi possível consultar a API."),
      load(this.usersService.list(), "Não foi possível consultar usuários."),
      load(this.profilesService.list(), "Não foi possível consultar perfis."),
      load(
        this.permissionsService.list(),
        "Não foi possível consultar permissões.",
      ),
    ]);

    return {
      api: {
        online: health.data?.status === "ok",
        message: health.data?.message ?? null,
        error: health.error,
      },
      users: {
        data: users.data?.length ?? null,
        error: users.error,
      },
      profiles: {
        data: profiles.data?.length ?? null,
        error: profiles.error,
      },
      permissions: {
        data: permissions.data?.length ?? null,
        error: permissions.error,
      },
    };
  }
}
