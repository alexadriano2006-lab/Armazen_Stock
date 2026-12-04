import { prisma } from '../../src/config/database.js';
import { Acao, Recurso } from '../../src/generated/prisma/client.js';

export async function permissionsSeed() {
  const permissoes = [
    // Produtos
    { recurso: Recurso.PRODUTO, acoes: [
      Acao.CRIAR,
      Acao.LER,
      Acao.ATUALIZAR,
      Acao.DELETAR,
    ]},

    // Usuários
    { recurso: Recurso.USUARIO, acoes: [
      Acao.CRIAR,
      Acao.LER,
      Acao.ATUALIZAR,
      Acao.DELETAR,
    ]},

    // Perfis
    { recurso: Recurso.PERFIL, acoes: [
      Acao.CRIAR,
      Acao.LER,
      Acao.ATUALIZAR,
      Acao.DELETAR,
    ]},

    // Movimentações
    { recurso: Recurso.MOVIMENTACAO, acoes: [
      Acao.CRIAR,
      Acao.LER,
      Acao.ATUALIZAR,
      Acao.DELETAR,
      Acao.ENTRADA_ESTOQUE,
      Acao.SAIDA_ESTOQUE,
    ]},
  ];

  for (const grupo of permissoes) {
    for (const acao of grupo.acoes) {
      await prisma.permissao.upsert({
        where: {
          recurso_acao: {
            recurso: grupo.recurso,
            acao,
          },
        },
        update: {},
        create: {
          recurso: grupo.recurso,
          acao,
          descricao: `${acao} ${grupo.recurso}`,
        },
      });
    }
  }
}