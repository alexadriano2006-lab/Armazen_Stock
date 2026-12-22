import { Router } from "express";
import { Acao, Recurso } from "../../generated/prisma/client.js";
import { requirePermission } from "../../shared/midllewares/permission.middleware.js";
import { ProfileController } from "./controller.js";

const router = Router();
const profileController = new ProfileController();

router.get(
  "/",
  requirePermission(Recurso.PERFIL, Acao.LER),
  (req, res, next) => {
    profileController.list(req, res).catch(next);
  },
);

router.post(
  "/",
  requirePermission(Recurso.PERFIL, Acao.CRIAR),
  (req, res, next) => {
    profileController.create(req, res).catch(next);
  },
);

router.patch(
  "/:id",
  requirePermission(Recurso.PERFIL, Acao.ATUALIZAR),
  (req, res, next) => {
    profileController.update(req, res).catch(next);
  },
);

router.delete(
  "/:id",
  requirePermission(Recurso.PERFIL, Acao.DELETAR),
  (req, res, next) => {
    profileController.delete(req, res).catch(next);
  },
);

export default router;
