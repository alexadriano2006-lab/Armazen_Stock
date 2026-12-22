import type { Request, Response } from "express";
import { z } from "zod";
import { ProfileService } from "./service.js";
import { createProfileSchema, updateProfileSchema } from "./schema.js";

export class ProfileController {
  private profileService = new ProfileService();

  async list(_req: Request, res: Response) {
    const profiles = await this.profileService.listProfiles();
    return res.status(200).json(profiles);
  }

  async create(req: Request, res: Response) {
    const validation = createProfileSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        message: "Dados inválidos para criação do perfil.",
        errors: z.flattenError(validation.error),
      });
    }

    const profile = await this.profileService.createProfile(validation.data);
    return res.status(201).json(profile);
  }

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID do perfil inválido." });
    }

    const validation = updateProfileSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        message: "Dados inválidos para atualização do perfil.",
        errors: z.flattenError(validation.error),
      });
    }

    const profile = await this.profileService.updateProfile(id, validation.data);
    return res.status(200).json(profile);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID do perfil inválido." });
    }

    await this.profileService.deleteProfile(id);
    return res.status(204).send();
  }
}
