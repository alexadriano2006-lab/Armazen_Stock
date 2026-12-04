import { z } from 'zod';

export const criarPerfilSchema = z.object({
  nome: z.string().min(1),
  descricao: z.string(),
  permissoes: z.array(z.number().int().positive()).min(1),
});
