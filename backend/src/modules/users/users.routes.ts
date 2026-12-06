import { Router } from "express";
import { UserController } from "./users.controller.js";
import { authMiddleware } from "../../shared/midllewares/auth.middleware.js";

const router = Router();
const userController = new UserController();

// Todas as rotas abaixo exigem Authorization: Bearer <token>
router.use(authMiddleware);

router.post("/", (req, res, next) => {
  userController.postUser(req, res).catch(next);
});

router.get("/", (req, res, next) => {
  userController.getAllUsers(req, res).catch(next);
});

router.patch("/:id", (req, res, next) => {
  userController.patchUsers(req, res).catch(next);
});

router.delete("/:id", (req, res, next) => {
  userController.deleteUser(req, res).catch(next);
});

export default router;