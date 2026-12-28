
const RESOURCE_LABELS = {
  PRODUTO: "Produtos",
  USUARIO: "Usuários",
  PERFIL: "Perfis",
  MOVIMENTACAO: "Movimentações",
};

const ACTION_LABELS = {
  CRIAR: "Criar",
  LER: "Visualizar",
  ATUALIZAR: "Editar",
  DELETAR: "Excluir",
  ENTRADA_ESTOQUE: "Entrada de estoque",
  SAIDA_ESTOQUE: "Saída de estoque",
};

export default function PermissionsTable({
  permissions = [],
  selectedIds = [],
  onChange,
}) {
  const groupedPermissions = permissions.reduce((groups, permission) => {
    const resource = permission.recurso;

    if (!groups[resource]) {
      groups[resource] = [];
    }

    groups[resource].push(permission);

    return groups;
  }, {});

  function handleChange(permissionId) {
    const isSelected = selectedIds.includes(permissionId);

    const updatedIds = isSelected
      ? selectedIds.filter((id) => id !== permissionId)
      : [...selectedIds, permissionId];

    onChange(updatedIds);
  }

  if (permissions.length === 0) {
    return (
      <div className="empty-state">
        Nenhuma permissão disponível.
      </div>
    );
  }

  return (
    <div className="permissions-grid">
      {Object.entries(groupedPermissions).map(([resource, items]) => (
        <section className="permission-group" key={resource}>
          <h4 className="permission-group-title">
            {RESOURCE_LABELS[resource] || resource}
          </h4>

          <div className="permission-options">
            {items.map((permission) => (
              <label
                className="permission-option"
                key={permission.id}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.includes(permission.id)}
                  onChange={() => handleChange(permission.id)}
                />

                <span>
                  {ACTION_LABELS[permission.acao] || permission.acao}
                </span>
              </label>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
