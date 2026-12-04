import { Router } from 'express';
import { PerfilController } from './controller.js';

const profilerouter = Router();

const perfilController = new PerfilController();

profilerouter.post('/', (req, res, next) => {
  perfilController.criarPerfil(req, res).catch(next);
});

export default profilerouter;
