
import { useEffect, useState } from "react";
import PermissionsTable from "./PermissionsTable.jsx";

export default function ProfileForm({
  profile = null,
  permissions = [],
  onSubmit,
  onCancel,
  loading = false,
}) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    setNome(profile?.nome || "");
    setDescricao(profile?.descricao || "");

    const ids = (profile?.permissoes || []).map(
      (item) => item.permissaoId ?? item.permissao?.id,
    );

    setSelectedIds(ids.filter((id) => id !== undefined));
  }, [profile]);

  async function handleSubmit(event) {
    event.preventDefault();

    await onSubmit({
      nome: nome.trim(),
      descricao: descricao.trim(),
      permissoes: selectedIds,
    });
  }

  return (
    <form className="profile-form" onSubmit={handleSubmit}>
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">Dados do perfil</h3>
            <p className="muted">
              Informe o nome e a descrição do perfil.
            </p>
          </div>
        </div>

        <div className="profile-fields">
          <label className="field">
            <span>Nome do perfil</span>
            <input
              type="text"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              placeholder="Ex.: Estoquista"
              required
            />
          </label>

          <label className="field">
            <span>Descrição</span>
            <textarea
              value={descricao}
              onChange={(event) => setDescricao(event.target.value)}
              placeholder="Descreva as responsabilidades deste perfil"
              rows={3}
            />
          </label>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">Permissões de acesso</h3>
            <p className="muted">
              Selecione as ações que este perfil poderá executar.
            </p>
          </div>

          <span className="badge badge-operator">
            {selectedIds.length} selecionadas
          </span>
        </div>

        <PermissionsTable
          permissions={permissions}
          selectedIds={selectedIds}
          onChange={setSelectedIds}
        />
      </div>

      <div className="form-actions profile-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </button>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || !nome.trim() || selectedIds.length === 0}
        >
          {loading
            ? "Salvando..."
            : profile
              ? "Salvar alterações"
              : "Criar perfil"}
        </button>
      </div>
    </form>
  );
}
