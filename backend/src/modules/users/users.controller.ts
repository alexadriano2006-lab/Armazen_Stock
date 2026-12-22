
import type { Request, Response } from "express";
import { z } from "zod";

import { UserService } from "./users.service.js";

import {
  assignUserProfileSchema,
  createUserSchema,
  updateUserSchema,
} from "./user.schema.js";

export class UserController {
  private userService = new UserService();

  async postUser(req: Request, res: Response): Promise<void> {
    const validation = createUserSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        message: "Dados inválidos.",
        errors: z.flattenError(validation.error),
      });
      return;
    }

    const user = await this.userService.registerUser(validation.data);

    res.status(201).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  }

  async patchUsers(req: Request, res: Response): Promise<void> {
    const userId = Number(req.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      res.status(400).json({
        message: "ID do usuário inválido.",
      });
      return;
    }

    const validation = updateUserSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        message: "Dados inválidos para atualização.",
        errors: z.flattenError(validation.error),
      });
      return;
    }

    const user = await this.userService.updateUser(userId, validation.data);

    res.status(200).json({ user });
  }

  async deleteUser(req: Request, res: Response): Promise<void> {
    const userId = Number(req.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      res.status(400).json({
        message: "ID do usuário inválido.",
      });
      return;
    }

    await this.userService.removeUser(userId);

    res.status(200).json({
      message: "Usuário removido com sucesso.",
    });
  }

  async getAllUsers(
    _req: Request,
    res: Response,
  ): Promise<void> {
    const allUsers = await this.userService.listAllUsers();

    res.status(200).json(allUsers);
  }

  async assignProfile(req: Request, res: Response): Promise<void> {
    const userId = Number(req.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      res.status(400).json({
        message: "ID do usuário inválido.",
      });
      return;
    }

    const validation = assignUserProfileSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        message: "Dados inválidos para atribuição de perfil.",
        errors: z.flattenError(validation.error),
      });
      return;
    }

    const user = await this.userService.assignUserProfile(
      userId,
      validation.data.perfilId,
    );

    res.status(200).json({ user });
  }
}
