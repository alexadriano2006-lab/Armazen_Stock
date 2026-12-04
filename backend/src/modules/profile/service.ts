import { ProfileRepository } from './repository.js';
import { AppError } from '../../shared/errors/app-error.js';
import { assignUserProfile } from '../users/users.service.js';

export class servicePerfil {
  private profileRepository = new ProfileRepository();

  async criarPerfil(nome: string, descricao: string, permissoes: number[]) {
    const perfilExistente = await this.profileRepository.consultarPerfilExistente(nome);

    if (perfilExistente) {
      throw new AppError('Já existe um perfil com este nome', 409);
    }

    const permissoesUnicas = new Set(permissoes);

    if (permissoesUnicas.size !== permissoes.length) {
      throw new AppError('Existem permissões duplicadas', 400);
    }

    const permissoesEncontradas = await this.profileRepository.buscarPermissoesPorIds(permissoes);

    if (permissoesEncontradas.length !== permissoes.length) {
      throw new AppError('Uma ou mais permissões não foram encontradas', 404);
    }

    return this.profileRepository.criarPerfil(nome, descricao, permissoes);
  }

  async atribuirPerfil(userId: number, perfilId: number) {
    const perfilExistente = await this.profileRepository.buscarPerfilPorId(perfilId);

    if (!perfilExistente) {
      throw new AppError('Perfil não encontrado', 404);
    }

    return assignUserProfile(userId, perfilId);
  }
}
