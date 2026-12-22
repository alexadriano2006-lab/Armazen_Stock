import { AppError } from "../../shared/errors/app-error.js";
import { ProfileRepository } from "./repository.js";
import { UserService } from "../users/users.service.js";
import type { CreateProfileInput, UpdateProfileInput } from "./schema.js";

export class ProfileService {
  private profileRepository = new ProfileRepository();
  private userService = new UserService();

  async listProfiles() {
    return this.profileRepository.listarTodos();
  }

  async createProfile(data: CreateProfileInput) {
    const existing = await this.profileRepository.buscarPorNome(data.nome);
    if (existing) {
      throw new AppError("Já existe um perfil com este nome", 409);
    }

    await this.validatePermissions(data.permissoes);

    const profile = await this.profileRepository.criar({
      nome: data.nome,
      descricao: data.descricao,
    });

    return this.profileRepository.definirPermissoes(
      profile.id,
      data.permissoes,
    );
  }

  async updateProfile(id: number, data: UpdateProfileInput) {
    const existing = await this.profileRepository.buscarPorId(id);
    if (!existing) {
      throw new AppError("Perfil não encontrado", 404);
    }

    if (data.nome && data.nome !== existing.nome) {
      const profileWithName = await this.profileRepository.buscarPorNome(
        data.nome,
      );
      if (profileWithName) {
        throw new AppError("Já existe um perfil com este nome", 409);
      }
    }

    if (data.permissoes) {
      await this.validatePermissions(data.permissoes);
    }

    if (data.nome !== undefined || data.descricao !== undefined) {
      await this.profileRepository.atualizar(id, {
        ...(data.nome !== undefined && { nome: data.nome }),
        ...(data.descricao !== undefined && { descricao: data.descricao }),
      });
    }

    if (data.permissoes !== undefined) {
      await this.profileRepository.definirPermissoes(id, data.permissoes);
    }

    return this.profileRepository.buscarCompletoPorId(id);
  }

  async deleteProfile(id: number) {
    const existing = await this.profileRepository.buscarPorId(id);
    if (!existing) {
      throw new AppError("Perfil não encontrado", 404);
    }

    if (await this.profileRepository.contarUsuarios(id)) {
      throw new AppError(
        "Não é possível excluir um perfil atribuído a usuários",
        409,
      );
    }

    return this.profileRepository.deletar(id);
  }

  async assignProfile(userId: number, profileId: number | null) {
    return this.userService.assignUserProfile(userId, profileId);
  }

  private async validatePermissions(permissionIds: number[]) {
    if (new Set(permissionIds).size !== permissionIds.length) {
      throw new AppError("Existem permissões duplicadas", 400);
    }

    const found = await this.profileRepository.buscarPermissoesPorIds(
      permissionIds,
    );
    if (found.length !== permissionIds.length) {
      throw new AppError("Uma ou mais permissões não foram encontradas", 404);
    }
  }
}
