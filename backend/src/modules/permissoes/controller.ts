import type { Request, Response } from "express";
import { PermissionService } from "./service.js";

export class PermissionController {
  private permissionService = new PermissionService();

  async list(_req: Request, res: Response) {
    const permissions = await this.permissionService.listPermissions();
    return res.status(200).json(permissions);
  }
}
