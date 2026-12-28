
import { api } from "../../../shared/services/api.js";

export const productsService = {
  async list() {
    return api.get("/produtos");
  },

  async create(data) {
    return api.post("/produtos", data);
  },

  async update(id, data) {
    return api.patch(`/produtos/${id}`, data);
  },

  async remove(id) {
    return api.delete(`/produtos/${id}`);
  },
};
