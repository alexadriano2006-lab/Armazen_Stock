
import { prisma } from "../../../config/database.js";

export async function findUserByEmailForAuth(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: {
      perfil: {
        select: {
          id: true,
          nome: true,
          descricao: true,
        },
      },
    },
  });
}

export async function updateLastLogin(userId: number) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      ultimoLogin: new Date(),
    },
  });
}

export async function findUserByIdForAuth(userId: number) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      perfilId: true,
      perfil: {
        select: {
          id: true,
          nome: true,
          descricao: true,
        },
      },
    },
  });
}
