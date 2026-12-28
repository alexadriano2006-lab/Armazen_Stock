import { Router } from "express";
import { Acao, Recurso } from "../../generated/prisma/client.js";
import { requirePermission } from "../../shared/midllewares/permission.middleware.js";
import { ProdutoController } from "./produtos.controller.js";

const router = Router()
const produtoController = new ProdutoController


router.post(
  "/",
  requirePermission(Recurso.PRODUTO, Acao.CRIAR),
  (req, res, next) => {
    produtoController.postarProduto(req, res).catch(next);
  },
);


router.patch(
  "/:id",
  requirePermission(Recurso.PRODUTO, Acao.ATUALIZAR),
  (req, res, next) => {
    produtoController.atualizarProduto(req, res).catch(next);
  },
);

router.get(
  "/",
  requirePermission(Recurso.PRODUTO, Acao.LER),
  (req, res, next) => {
    produtoController.buscarTodosOsProdutos(req, res).catch(next);
  },
);

router.delete(
  "/:id",
  requirePermission(Recurso.PRODUTO, Acao.DELETAR),
  (req, res, next) => {
    produtoController.deletarProduto(req, res).catch(next);
  },
);

export default router;


