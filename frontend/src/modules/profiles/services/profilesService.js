
import { api } from "../../../shared/services/api.js";

export const profilesService = {
  async list() {
    return api.get("/profiles");
  },

  async create(data) {
    return api.post("/profiles", data);
  },

  async update(id, data) {
    return api.patch(`/profiles/${id}`, data);
  },

  async remove(id) {
    return api.delete(`/profiles/${id}`);
  },

  async listPermissions() {
    return api.get("/permissions");
  },
};
