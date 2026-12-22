import { prisma } from "../../config/database.js";
import { Acao, Recurso } from "../../generated/prisma/client.js";

export class PermissionRepository {
  async listarTodas() {
    return prisma.permissao.findMany({
      orderBy: [{ recurso: "asc" }, { acao: "asc" }],
    });
  }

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

  async podeExecutar(
    userId: number,
    recurso: Recurso,
    acao: Acao,
  ): Promise<boolean> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        status: true,
        perfil: {
          select: {
            permissoes: {
              where: {
                permissao: {
                  is: { recurso, acao },
                },
              },
              select: { permissaoId: true },
            },
          },
        },
        excecoes: {
          where: {
            permissao: {
              is: { recurso, acao },
            },
          },
          select: { concedida: true },
          take: 1,
        },
      },
    });

    if (!user || !user.status) {
      return false;
    }

    const excecao = user.excecoes[0];
    if (excecao !== undefined) {
      return excecao.concedida;
    }

    return (user.perfil?.permissoes.length ?? 0) > 0;
  }
}
