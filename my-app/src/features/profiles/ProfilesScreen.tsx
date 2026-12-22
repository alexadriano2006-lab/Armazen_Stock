import { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { PrimaryButton } from "@/shared/components/PrimaryButton";
import { FeedbackMessage } from "@/shared/components/FeedbackMessage";
import { Screen, screenStyles } from "@/shared/components/Screen";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { PermissionsService } from "@/features/permissions/PermissionsService";
import type { Permission } from "@/features/permissions/types";
import { ProfileFormModal } from "./ProfileFormModal";
import { ProfilesService } from "./ProfilesService";
import type { Profile, ProfileInput } from "./types";

const profilesService = new ProfilesService();
const permissionsService = new PermissionsService();

export function ProfilesScreen() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [profileList, permissionList] = await Promise.all([
        profilesService.list(),
        permissionsService.list(),
      ]);
      setProfiles(profileList);
      setPermissions(permissionList);
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Não foi possível carregar os perfis."));
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  async function saveProfile(values: ProfileInput) {
    setSaving(true);
    setError("");
    try {
      if (activeProfile) {
        await profilesService.update(activeProfile.id, values);
      } else {
        await profilesService.create(values);
      }
      setFormVisible(false);
      setActiveProfile(null);
      await load();
    } catch (saveError) {
      setError(getErrorMessage(saveError, "Não foi possível salvar o perfil."));
    } finally {
      setSaving(false);
    }
  }

  function confirmDelete(profile: Profile) {
    Alert.alert("Excluir perfil", `Deseja excluir ${profile.nome}?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => void deleteProfile(profile),
      },
    ]);
  }

  async function deleteProfile(profile: Profile) {
    setError("");
    try {
      await profilesService.delete(profile.id);
      await load();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, "Não foi possível excluir o perfil."));
    }
  }

  return (
    <Screen title="Perfis de acesso">
      <PrimaryButton
        label="Novo perfil"
        onPress={() => {
          setActiveProfile(null);
          setFormVisible(true);
        }}
      />
      <PrimaryButton
        label="Atualizar lista"
        variant="secondary"
        onPress={() => void load()}
        loading={loading}
      />
      <FeedbackMessage
        loading={loading}
        error={error}
        empty={!profiles.length ? "Nenhum perfil cadastrado." : undefined}
      />

      {profiles.map((profile) => (
        <View key={profile.id} style={screenStyles.card}>
          <Text style={styles.name}>{profile.nome}</Text>
          <Text style={screenStyles.muted}>{profile.descricao || "Sem descrição"}</Text>
          <Text style={screenStyles.muted}>
            {profile.permissoes.length} permissões
          </Text>
          <View style={styles.actions}>
            <Pressable
              onPress={() => {
                setActiveProfile(profile);
                setFormVisible(true);
              }}
              style={styles.action}
            >
              <Text style={styles.actionText}>Editar</Text>
            </Pressable>
            <Pressable
              onPress={() => confirmDelete(profile)}
              style={[styles.action, styles.deleteAction]}
            >
              <Text style={styles.deleteText}>Excluir</Text>
            </Pressable>
          </View>
        </View>
      ))}

      <ProfileFormModal
        key={activeProfile?.id ?? "new-profile"}
        visible={formVisible}
        profile={activeProfile}
        permissions={permissions}
        saving={saving}
        error={formVisible ? error : ""}
        onClose={() => {
          setFormVisible(false);
          setActiveProfile(null);
          setError("");
        }}
        onSave={saveProfile}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { color: "#0f172a", fontSize: 16, fontWeight: "700" },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  action: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: "#dbeafe",
  },
  actionText: { color: "#1d4ed8", fontWeight: "700" },
  deleteAction: { backgroundColor: "#fee2e2" },
  deleteText: { color: "#b91c1c", fontWeight: "700" },
});
