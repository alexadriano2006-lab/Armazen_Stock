import { Router } from "express";
import { Acao, Recurso } from "../../generated/prisma/client.js";
import { requirePermission } from "../../shared/midllewares/permission.middleware.js";
import { PermissionController } from "./controller.js";

const router = Router();
const permissionController = new PermissionController();

router.get(
  "/",
  requirePermission(Recurso.PERFIL, Acao.LER),
  (req, res, next) => {
    permissionController.list(req, res).catch(next);
  },
);

export default router;
