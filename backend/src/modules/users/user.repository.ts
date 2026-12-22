import { prisma } from "../../config/database.js";
import { type CreateUserInput, type UpdateUserInput } from "./user.schema.js";
import { Role } from "../../generated/prisma/enums.js";

export const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  status: true,
  registrationSource: true,
  perfilId: true,
  createdAt: true,
  updatedAt: true,
} as const;

export interface UpdateUserRepoData {
  name?: string;
  email?: string;
  password?: string;
  role?: Role;
}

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
        ...(data.role !== undefined && { role: data.role }),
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
        ...(data.passwordHash !== undefined && { password: data.passwordHash }),
        ...(data.role !== undefined && { role: data.role }),
      },
      select: publicUserSelect,
    });
  }

  async deleteUserById(id: number) {
    return await prisma.user.delete({
      where: { id },
    });
  }

  async findAllUsers() {
    return await prisma.user.findMany({
      orderBy: { id: "asc" },
      select: publicUserSelect,
    });
  }

  async findUserById(id: number) {
    return await prisma.user.findUnique({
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
      select: {
        ...publicUserSelect,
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
}

      