
import { useEffect, useState } from "react";
import ProfileForm from "../components/ProfileForm.jsx";
import { profilesService } from "../services/profilesService.js";

export default function ProfileFormScreen({
  profile = null,
  onBack,
  onSaved,
}) {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingPermissions, setLoadingPermissions] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPermissions() {
      try {
        setLoadingPermissions(true);
        setError("");

        const data = await profilesService.listPermissions();
        setPermissions(data);
      } catch (err) {
        setError(err.message || "Erro ao carregar permissões.");
      } finally {
        setLoadingPermissions(false);
      }
    }

    loadPermissions();
  }, []);

  async function handleSubmit(data) {
    try {
      setLoading(true);
      setError("");

      if (profile) {
        await profilesService.update(profile.id, data);
      } else {
        await profilesService.create(data);
      }

      onSaved?.();
    } catch (err) {
      setError(err.message || "Não foi possível salvar o perfil.");
    } finally {
      setLoading(false);
    }
  }

  if (loadingPermissions) {
    return <p>Carregando permissões...</p>;
  }

  return (
    <section className="profile-form-screen">
      <h2>{profile ? "Editar perfil" : "Novo perfil"}</h2>

      {error && <p className="error-message">{error}</p>}

      <ProfileForm
        profile={profile}
        permissions={permissions}
        onSubmit={handleSubmit}
        onCancel={onBack}
        loading={loading}
      />
    </section>
  );
}
