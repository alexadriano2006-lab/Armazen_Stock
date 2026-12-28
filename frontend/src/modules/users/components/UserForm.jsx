
import { useEffect, useState } from "react";
import { profilesService } from "../../profiles/services/profilesService.js";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  perfilId: "",
};

export default function UserForm({
  mode,
  initialUser,
  onSubmit,
  onCancel,
  loading,
}) {
  const [form, setForm] = useState(emptyForm);
  const [profiles, setProfiles] = useState([]);
  const [profilesLoading, setProfilesLoading] = useState(true);
  const [profilesError, setProfilesError] = useState("");

  useEffect(() => {
    async function loadProfiles() {
      try {
        setProfilesLoading(true);
        setProfilesError("");

        const data = await profilesService.list();
        setProfiles(data);
      } catch (err) {
        setProfilesError(err.message || "Erro ao carregar perfis.");
      } finally {
        setProfilesLoading(false);
      }
    }

    loadProfiles();
  }, []);

  useEffect(() => {
    if (mode === "edit" && initialUser) {
      setForm({
        name: initialUser.name || "",
        email: initialUser.email || "",
        password: "",
        perfilId: initialUser.perfilId
          ? String(initialUser.perfilId)
          : "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [mode, initialUser]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      name: form.name,
      email: form.email,
      perfilId: Number(form.perfilId),
    };

    if (mode === "create") {
      onSubmit({
        ...payload,
        password: form.password,
      });

      return;
    }

    onSubmit(payload);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>Nome completo</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Ex.: Maria Silva"
          />
        </label>

        <label className="field">
          <span>E-mail</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="usuario@exemplo.com"
          />
        </label>

        {mode === "create" && (
          <label className="field">
            <span>Senha</span>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              placeholder="Defina uma senha"
            />
          </label>
        )}

        <label className="field">
          <span>Perfil de acesso</span>

          <select
            name="perfilId"
            value={form.perfilId}
            onChange={handleChange}
            required
            disabled={profilesLoading || profiles.length === 0}
          >
            <option value="">
              {profilesLoading
                ? "Carregando perfis..."
                : "Selecione um perfil"}
            </option>

            {profiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.nome}
              </option>
            ))}
          </select>
        </label>
      </div>

      {profilesError && (
        <p className="alert alert-error">{profilesError}</p>
      )}

      {!profilesLoading &&
        !profilesError &&
        profiles.length === 0 && (
          <p className="alert alert-error">
            Nenhum perfil cadastrado. Cadastre um perfil antes de criar usuários.
          </p>
        )}

      <div className="form-actions">
        <button
          className="btn btn-primary"
          type="submit"
          disabled={loading || profilesLoading || profiles.length === 0}
        >
          {loading
            ? "Salvando..."
            : mode === "create"
              ? "Criar usuário"
              : "Salvar alterações"}
        </button>

        <button
          className="btn btn-ghost"
          type="button"
          onClick={onCancel}
          disabled={loading}
        >
          {mode === "edit" ? "Cancelar edição" : "Cancelar"}
        </button>
      </div>

      <p className="muted form-hint">
        {mode === "edit"
          ? "A edição atualiza nome, e-mail e perfil. A senha não é alterada por este formulário."
          : "Campos obrigatórios: nome, e-mail, senha e perfil de acesso."}
      </p>
    </form>
  );
}
