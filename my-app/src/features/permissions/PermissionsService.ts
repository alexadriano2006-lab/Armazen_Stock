import { PermissionsRepository } from "./PermissionsRepository";

export class PermissionsService {
  constructor(private readonly repository = new PermissionsRepository()) {}

  list() {
    return this.repository.list();
  }
}
