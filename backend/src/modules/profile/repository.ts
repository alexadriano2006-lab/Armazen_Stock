
import { prisma } from "../../config/database.js";

export class ProfileRepository {
  async buscarPorId(id: number) {
    return prisma.perfil.findUnique({
      where: { id },
    });
  }

  async buscarCompletoPorId(id: number) {
    return prisma.perfil.findUnique({
      where: { id },
      include: {
        permissoes: {
          include: {
            permissao: true,
          },
        },
      },
    });
  }

  async buscarPorNome(nome: string) {
    return prisma.perfil.findUnique({
      where: { nome },
    });
  }

  async listarTodos() {
    return prisma.perfil.findMany({
      orderBy: { nome: "asc" },
      include: {
        permissoes: {
          include: {
            permissao: true,
          },
        },
      },
    });
  }

  async buscarPermissoesPorIds(ids: number[]) {
    return prisma.permissao.findMany({
      where: {
        id: { in: ids },
      },
    });
  }

  async criar(dados: {
    nome: string;
    descricao: string;
  }) {
    return prisma.perfil.create({
      data: dados,
    });
  }

  async atualizar(
    id: number,
    dados: {
      nome?: string;
      descricao?: string;
    },
  ) {
    return prisma.perfil.update({
      where: { id },
      data: dados,
    });
  }

  async definirPermissoes(
    perfilId: number,
    permissaoIds: number[],
  ) {
    return prisma.perfil.update({
      where: { id: perfilId },
      data: {
        permissoes: {
          deleteMany: {},
          create: permissaoIds.map((permissaoId) => ({
            permissao: {
              connect: { id: permissaoId },
            },
          })),
        },
      },
      include: {
        permissoes: {
          include: {
            permissao: true,
          },
        },
      },
    });
  }

  async deletar(id: number) {
    return prisma.perfil.delete({
      where: { id },
    });
  }

  async contarUsuarios(id: number) {
    return prisma.user.count({
      where: { perfilId: id },
    });
  }
}
