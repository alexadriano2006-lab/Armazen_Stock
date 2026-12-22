
import prisma from "../../../config/database.js";
import { TipoMovimentacao } from "../../../generated/prisma/client.js";

export class MovimentacaoRepository {

  async entrada(
    userId: number,
    produtoId: number,
    quantidade: number
  ) {

    const [movimentacao, produtoAtualizado] = await prisma.$transaction([

      // Registrar entrada no histórico
      prisma.movimentacao.create({
        data: {
          tipo: TipoMovimentacao.ENTRADA,
          quantidade,
          userId,
          produtoId,
        },
      }),

      // Incrementar quantidade no estoque
      prisma.produto.update({
        where: {
          id: produtoId,
        },
        data: {
          quantidadeAtual: {
            increment: quantidade,
          },
        },
      }),

    ]);

    return {
      movimentacao,
      produtoAtualizado,
    };
  }
}