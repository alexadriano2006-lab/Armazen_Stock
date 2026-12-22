import type { Permission } from "@/features/permissions/types";

export interface ProfilePermission {
  perfilId: number;
  permissaoId: number;
  permissao: Permission;
}

export interface Profile {
  id: number;
  nome: string;
  descricao: string;
  permissoes: ProfilePermission[];
}

export interface ProfileInput {
  nome: string;
  descricao: string;
  permissoes: number[];
}
