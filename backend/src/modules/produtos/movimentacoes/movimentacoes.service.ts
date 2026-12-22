
import { MovimentacaoRepository } from "./movimentacao.repository.js";
import prisma from "../../../config/database.js";
import { Acao, Recurso } from "../../../generated/prisma/client.js";


export class MovimentacaoService {

  private movimentacaoRepository = new MovimentacaoRepository();

  async entrada(
    userId: number,
    produtoId: number,
    quantidade: number
  ) {

    if (quantidade <= 0 || !Number.isInteger(quantidade)) {
      throw new Error("Quantidade inválida.");
    }

    const usuario = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        perfil: {
          include: {
            permissoes: {
              include: {
                permissao: true,
              },
            },
          },
        },
        excecoes: {
          include: {
            permissao: true,
          },
        },
      },
    });

    if (!usuario || !usuario.status) {
      throw new Error("Usuário não encontrado ou inativo.");
    }

    const permissaoDireta = usuario.excecoes.find(
      (item) =>
        item.permissao.recurso === Recurso.MOVIMENTACAO &&
        item.permissao.acao === Acao.ENTRADA_ESTOQUE
    );

    const permissaoPerfil = usuario.perfil?.permissoes.some(
      (item) =>
        item.permissao.recurso === Recurso.MOVIMENTACAO &&
        item.permissao.acao === Acao.ENTRADA_ESTOQUE
    );

    const autorizado = permissaoDireta
      ? permissaoDireta.concedida
      : Boolean(permissaoPerfil);

    if (!autorizado) {
      throw new Error("Usuário não possui permissão para entrada de estoque.");
    }

    return this.movimentacaoRepository.entrada(
      userId,
      produtoId,
      quantidade
    );
  }
}