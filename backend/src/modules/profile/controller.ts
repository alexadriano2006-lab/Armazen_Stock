import type { Request, Response } from 'express';
import { servicePerfil } from './service.js';

export class PerfilController {
  private perfilService = new servicePerfil();

  async criarPerfil(req: Request, res: Response) {
    const { nome, descricao, permissoes } = req.body;

    const perfil = await this.perfilService.criarPerfil(nome, descricao, permissoes);

    return res.status(201).json(perfil);
  }
}
