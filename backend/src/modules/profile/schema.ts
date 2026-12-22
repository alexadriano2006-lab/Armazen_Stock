import { z } from "zod";

export const createProfileSchema = z.object({
  nome: z.string().min(1),
  descricao: z.string(),
  permissoes: z.array(z.number().int().positive()).min(1),
});

export const updateProfileSchema = z
  .object({
    nome: z.string().min(1).optional(),
    descricao: z.string().optional(),
    permissoes: z.array(z.number().int().positive()).optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "Informe ao menos um campo para atualizar.",
  });

export type CreateProfileInput = z.infer<typeof createProfileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
