
import bcrypt from "bcrypt";

import { AppError } from "../../shared/errors/app-error.js";
import { usersRepository } from "./user.repository.js";
import { ProfileRepository } from "../profile/repository.js";

import type {
  CreateUserInput,
  UpdateUserInput,
} from "./user.schema.js";

export class userService {
  private userRepository = new usersRepository();
  private perfilRepository = new ProfileRepository();

  async registerUser(data: CreateUserInput) {
    const existingUser = await this.userRepository.findUserByEmail(
      data.email,
    );

    if (existingUser) {
      throw new AppError("E-mail já cadastrado", 409);
    }

    const SALT_ROUNDS = 12;
    const passwordHash = await bcrypt.hash(data.password, SALT_ROUNDS);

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

    return this.userRepository.updateUserById(id, data);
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
      const perfil = await this.perfilRepository.buscarPorId(perfilId);

      if (!perfil) {
        throw new AppError("Perfil não encontrado", 404);
      }
    }

    return this.userRepository.updateProfile(userId, perfilId);
  }
}
