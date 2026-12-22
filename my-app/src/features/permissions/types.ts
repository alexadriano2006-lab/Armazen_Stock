export type PermissionResource =
  | "PRODUTO"
  | "USUARIO"
  | "PERFIL"
  | "MOVIMENTACAO";

export type PermissionAction =
  | "CRIAR"
  | "LER"
  | "ATUALIZAR"
  | "DELETAR"
  | "ENTRADA_ESTOQUE"
  | "SAIDA_ESTOQUE";

export interface Permission {
  id: number;
  recurso: PermissionResource;
  acao: PermissionAction;
  descricao: string;
}
