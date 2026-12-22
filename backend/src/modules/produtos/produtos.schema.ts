import {z} from 'zod'

export const CriarProdutoSchema = z.object({
  nome: z.string(),
  sku: z.string(),
  quantidadeAtual: z.number(),
});

export const AtualizarProdutoSchema = CriarProdutoSchema
  .omit({ sku: true }) // Opcional: remove campos que não podem ser alterados
  .partial()           // Torna todos os campos restantes opcionais
  .refine(
    (dados) => Object.values(dados).some((valor) => valor !== undefined),
    {
      message: "Pelo menos um campo deve ser enviado para atualização.",
    }
  );


export type criarProdutoInput = z.infer<typeof CriarProdutoSchema>;
export type atualizarProdutoInput = z.infer<typeof AtualizarProdutoSchema>