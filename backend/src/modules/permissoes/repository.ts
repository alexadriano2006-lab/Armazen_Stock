import { number } from 'zod';
import { prisma } from '../../config/database.js';
import { Acao, Recurso } from '../../generated/prisma/client.js';

export class PermissionRepository {
  async buscarPermissao(recurso: Recurso, acao: Acao) {
    return prisma.permissao.findUnique({
      where: {
        recurso_acao: {
          recurso,
          acao,
        },
      },
    });
  }

  async buscarExcecaoUsuario(userId: number, permissaoId: number) {
    return prisma.usuarioPermissao.findUnique({
      where: {
        userId_permissaoId: {
          userId,
          permissaoId,
        },
      },
    });
  }

  async verificarExcecao(userId: number, recurso: Recurso, acao: Acao) {
    const permissao = await this.buscarPermissao(recurso, acao);

    if (!permissao) {
      return null;
    }

    const excecao = await this.buscarExcecaoUsuario(userId, permissao.id);

    return excecao;
  }



}
