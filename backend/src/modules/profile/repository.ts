import { prisma } from '../../config/database.js';

export class ProfileRepository {
  async criarPerfil(nome: string, descricao: string, permissoes: number[]) {
    return prisma.perfil.create({
      data: {
        nome,
        descricao,

        permissoes: {
          create: permissoes.map((permissaoId) => ({
            permissao: {
              connect: {
                id: permissaoId,
              },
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

  async buscarPermissoesPorIds(permissoes: number[]) {
    return prisma.permissao.findMany({
      where: {
        id: {
          in: permissoes,
        },
      },
    });
  }

  async consultarPerfilExistente(nome: string) {
    return await prisma.perfil.findUnique({
      where: {
        nome: nome,
      },
      include: {
        permissoes: true,
      },
    });
  }

  async buscarPerfilPorId(perfilId: number) {
    return prisma.perfil.findUnique({
      where: {
        id: perfilId,
      },
    });
  }
}
