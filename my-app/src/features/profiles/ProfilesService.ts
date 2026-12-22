import { ProfilesRepository } from "./ProfilesRepository";
import type { ProfileInput } from "./types";

export class ProfilesService {
  constructor(private readonly repository = new ProfilesRepository()) {}

  list() {
    return this.repository.list();
  }

  create(input: ProfileInput) {
    return this.repository.create(input);
  }

  update(id: number, input: ProfileInput) {
    return this.repository.update(id, input);
  }

  delete(id: number) {
    return this.repository.delete(id);
  }
}
