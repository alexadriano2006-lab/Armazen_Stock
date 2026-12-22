import { UsersRepository } from "./UsersRepository";
import type {
  AssignProfileInput,
  CreateUserInput,
  UpdateUserInput,
} from "./types";

export class UsersService {
  constructor(private readonly repository = new UsersRepository()) {}

  list() {
    return this.repository.list();
  }

  create(input: CreateUserInput) {
    return this.repository.create(input);
  }

  update(id: number, input: UpdateUserInput) {
    return this.repository.update(id, input);
  }

  assignProfile(id: number, input: AssignProfileInput) {
    return this.repository.assignProfile(id, input);
  }

  delete(id: number) {
    return this.repository.delete(id);
  }
}
