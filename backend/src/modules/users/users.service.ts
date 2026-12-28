
import bcrypt from "bcrypt";

import { AppError } from "../../shared/errors/app-error.js";
import { UsersRepository } from "./user.repository.js";
import { ProfileRepository } from "../profile/repository.js";

import type {
  CreateUserInput,
  UpdateUserInput,
} from "./user.schema.js";

export class UserService {
  private userRepository = new UsersRepository();
  private perfilRepository = new ProfileRepository();

  private async validarPerfil(perfilId: number) {
  const perfil = await this.perfilRepository.buscarPorId(perfilId);

  if (!perfil) {
    throw new AppError("Perfil não encontrado", 404);
  }
}

  async registerUser(data: CreateUserInput) {
    const existingUser = await this.userRepository.findUserByEmail(
      data.email,
    );


    if (existingUser) {
      throw new AppError("E-mail já cadastrado", 409);
    }

    await this.validarPerfil(data.perfilId);
 
    const passwordHash = await bcrypt.hash(data.password, 12);

    const { password, ...userData } = data;

    return this.userRepository.createUser({
      ...userData,
      passwordHash,
    });
  }

  async updateUser(id: number, data: UpdateUserInput) {
    const existingUser = await this.userRepository.findUserById(id);

    if (!existingUser) {
      throw new AppError("Usuário não encontrado", 404);
    }

    if (data.email && data.email !== existingUser.email) {
      const emailOwner = await this.userRepository.findUserByEmail(
        data.email,
      );

      if (emailOwner) {
        throw new AppError("E-mail já cadastrado", 409);
      }
    }

    if (data.perfilId !== undefined && data.perfilId !== null) {
      await this.validarPerfil(data.perfilId);
    }

    const { password, ...userData } = data;
    return this.userRepository.updateUserById(id, {
      ...userData,
      ...(password !== undefined && {
        passwordHash: await bcrypt.hash(password, 12),
      }),
    });
  }

  async removeUser(id: number) {
    const existingUser = await this.userRepository.findUserById(id);

    if (!existingUser) {
      throw new AppError("Usuário não encontrado", 404);
    }

    return this.userRepository.deleteUserById(id);
  }

  async listAllUsers() {
    return this.userRepository.findAllUsers();
  }

  async assignUserProfile(userId: number, perfilId: number | null) {
    // Verifica se o usuário existe
    const user = await this.userRepository.findUserById(userId);

    if (!user) {
      throw new AppError("Usuário não encontrado", 404);
    }

    // Verifica se o perfil existe, caso tenha sido informado

    if (perfilId !== null) {
      await this.validarPerfil(perfilId);
    }

    return this.userRepository.updateProfile(userId, perfilId);
  }
}
