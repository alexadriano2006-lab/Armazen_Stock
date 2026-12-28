
import { prisma } from "../../config/database.js";
import {
  type CreateUserInput,
  type UpdateUserInput,
} from "./user.schema.js";

export const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  status: true,
  registrationSource: true,
  perfilId: true,
  perfil: {
    select: {
      id: true,
      nome: true,
      descricao: true,
    },
  },
  createdAt: true,
  updatedAt: true,
} as const;

type CreateUserRepositoryInput = Omit<CreateUserInput, "password"> & {
  passwordHash: string;
};

type UpdateUserRepositoryInput = Omit<UpdateUserInput, "password"> & {
  passwordHash?: string;
};

export class UsersRepository {
  async createUser(data: CreateUserRepositoryInput) {
    return prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.passwordHash,
        perfilId: data.perfilId,
      },
      select: publicUserSelect,
    });
  }

  async updateUserById(id: number, data: UpdateUserRepositoryInput) {
    return prisma.user.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email }),
        ...(data.passwordHash !== undefined && {
          password: data.passwordHash,
        }),
        ...(data.perfilId !== undefined && {
          perfilId: data.perfilId,
        }),
      },
      select: publicUserSelect,
    });
  }

  async deleteUserById(id: number) {
    return prisma.user.delete({
      where: { id },
    });
  }

  async findAllUsers() {
    return prisma.user.findMany({
      orderBy: { id: "asc" },
      select: publicUserSelect,
    });
  }

  async findUserById(id: number) {
    return prisma.user.findUnique({
      where: { id },
      select: publicUserSelect,
    });
  }

  async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      select: publicUserSelect,
    });
  }

  async updateProfile(userId: number, perfilId: number | null) {
    return prisma.user.update({
      where: { id: userId },
      data: { perfilId },
      select: publicUserSelect,
    });
  }
}

      