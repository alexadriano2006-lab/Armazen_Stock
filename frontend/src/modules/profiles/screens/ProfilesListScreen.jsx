
import { useEffect, useState } from "react";
import { profilesService } from "../services/profilesService.js";

export default function ProfilesListScreen({ onCreate, onEdit }) {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProfiles() {
    try {
      setLoading(true);
      setError("");

      const data = await profilesService.list();
      setProfiles(data);
    } catch (err) {
      setError(err.message || "Erro ao carregar perfis.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfiles();
  }, []);

  async function handleDelete(profile) {
    const confirmed = window.confirm(
      `Deseja realmente excluir o perfil "${profile.nome}"?`,
    );

    if (!confirmed) return;

    try {
      setError("");
      await profilesService.remove(profile.id);

      setProfiles((current) =>
        current.filter((item) => item.id !== profile.id),
      );
    } catch (err) {
      setError(err.message || "Não foi possível excluir o perfil.");
    }
  }

  return (
    <section className="screen">
      <div className="toolbar-header">
        <div>
          <h2 className="panel-title">Perfis cadastrados</h2>
          <p className="muted">
            Gerencie os perfis e suas permissões de acesso.
          </p>
        </div>

        <div className="toolbar-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onCreate}
          >
            Novo perfil
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={loadProfiles}
            disabled={loading}
          >
            Atualizar
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="panel">
        {loading ? (
          <div className="empty-state">Carregando perfis...</div>
        ) : profiles.length === 0 ? (
          <div className="empty-state">
            Nenhum perfil cadastrado.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Descrição</th>
                  <th>Permissões</th>
                  <th className="actions-col">Ações</th>
                </tr>
              </thead>

              <tbody>
                {profiles.map((profile) => (
                  <tr key={profile.id}>
                    <td className="cell-strong">{profile.nome}</td>
                    <td>{profile.descricao}</td>
                    <td>
                      <span className="badge badge-operator">
                        {profile.permissoes?.length || 0}
                      </span>
                    </td>

                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => onEdit?.(profile)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(profile)}
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
