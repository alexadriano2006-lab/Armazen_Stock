import type { NextFunction, Response } from "express";
import type { Acao, Recurso } from "../../generated/prisma/client.js";
import { PermissionRepository } from "../../modules/permissoes/repository.js";
import { AppError } from "../errors/app-error.js";
import type { AuthenticatedRequest } from "./auth.middleware.js";

const permissionRepository = new PermissionRepository();

export function requirePermission(recurso: Recurso, acao: Acao) {
  return async (
    req: AuthenticatedRequest,
    _res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new AppError("Autenticação necessária", 401);
      }

      const permitido = await permissionRepository.podeExecutar(
        userId,
        recurso,
        acao,
      );

      if (!permitido) {
        throw new AppError("Permissão insuficiente", 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
