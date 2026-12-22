import { PermissionRepository } from "./repository.js";

export class PermissionService {
  private permissionRepository = new PermissionRepository();

  async listPermissions() {
    return this.permissionRepository.listarTodas();
  }
}
