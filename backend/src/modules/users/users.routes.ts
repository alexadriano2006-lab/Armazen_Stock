import { Router } from "express";
import { Acao, Recurso } from "../../generated/prisma/client.js";
import { requirePermission } from "../../shared/midllewares/permission.middleware.js";
import { UserController } from "./users.controller.js";

const router = Router();
const userController = new UserController();

router.post(
  "/",
  requirePermission(Recurso.USUARIO, Acao.CRIAR),
  (req, res, next) => {
    userController.postUser(req, res).catch(next);
  },
);

router.get(
  "/",
  requirePermission(Recurso.USUARIO, Acao.LER),
  (req, res, next) => {
    userController.getAllUsers(req, res).catch(next);
  },
);

router.patch(
  "/:id",
  requirePermission(Recurso.USUARIO, Acao.ATUALIZAR),
  (req, res, next) => {
    userController.patchUsers(req, res).catch(next);
  },
);

router.patch(
  "/:id/profile",
  requirePermission(Recurso.USUARIO, Acao.ATUALIZAR),
  requirePermission(Recurso.PERFIL, Acao.ATUALIZAR),
  (req, res, next) => {
    userController.assignProfile(req, res).catch(next);
  },
);

router.delete(
  "/:id",
  requirePermission(Recurso.USUARIO, Acao.DELETAR),
  (req, res, next) => {
    userController.deleteUser(req, res).catch(next);
  },
);

export default router;