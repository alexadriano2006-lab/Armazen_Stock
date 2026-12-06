
import { ProfileRepository } from "./repository.js";
import { AppError } from "../../shared/errors/app-error.js";
import { userService } from "../users/users.service.js";

export class servicePerfil {
  private profileRepository = new ProfileRepository();
  private userService = new userService();

  async criarPerfil(
    nome: string,
    descricao: string,
    permissoes: number[],
  ) {
    // Verifica se já existe um perfil com o mesmo nome
    const perfilExistente =
      await this.profileRepository.buscarPorNome(nome);

    if (perfilExistente) {
      throw new AppError("Já existe um perfil com este nome", 409);
    }

    // Verifica se existem permissões duplicadas
    const permissoesUnicas = new Set(permissoes);

    if (permissoesUnicas.size !== permissoes.length) {
      throw new AppError("Existem permissões duplicadas", 400);
    }

    // Verifica se todas as permissões existem
    const permissoesEncontradas =
      await this.profileRepository.buscarPermissoesPorIds(permissoes);

    if (permissoesEncontradas.length !== permissoes.length) {
      throw new AppError(
        "Uma ou mais permissões não foram encontradas",
        404,
      );
    }

    // Cria o perfil
    const perfil = await this.profileRepository.criar({
      nome,
      descricao,
    });

    // Vincula as permissões ao perfil
    return this.profileRepository.definirPermissoes(
      perfil.id,
      permissoes,
    );
  }

  async atribuirPerfil(userId: number, perfilId: number) {
    // Verifica se o perfil existe
    const perfilExistente =
      await this.profileRepository.buscarPorId(perfilId);

    if (!perfilExistente) {
      throw new AppError("Perfil não encontrado", 404);
    }

    // Atribui o perfil ao usuário
    return this.userService.assignUserProfile(userId, perfilId);
  }
}
