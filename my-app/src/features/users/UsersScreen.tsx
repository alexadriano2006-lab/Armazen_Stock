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
import { ProfilesService } from "@/features/profiles/ProfilesService";
import type { Profile } from "@/features/profiles/types";
import { UsersService } from "./UsersService";
import { UserFormModal, type UserFormValues } from "./UserFormModal";
import type { User } from "./types";

const usersService = new UsersService();
const profilesService = new ProfilesService();

export function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeUser, setActiveUser] = useState<User | null>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [userList, profileList] = await Promise.all([
        usersService.list(),
        profilesService.list(),
      ]);
      setUsers(userList);
      setProfiles(profileList);
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Não foi possível carregar os usuários."));
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  function openCreateForm() {
    setActiveUser(null);
    setFormVisible(true);
  }

  function openEditForm(user: User) {
    setActiveUser(user);
    setFormVisible(true);
  }

  async function saveUser(values: UserFormValues, profileId: number | null) {
    setSaving(true);
    setError("");
    try {
      if (activeUser) {
        await usersService.update(activeUser.id, values);
        if (profileId !== activeUser.perfilId) {
          await usersService.assignProfile(activeUser.id, { perfilId: profileId });
        }
      } else {
        if (!values.password) {
          throw new Error("Informe uma senha para o novo usuário.");
        }
        const created = await usersService.create({
          name: values.name,
          email: values.email,
          password: values.password,
          role: values.role,
        });
        setActiveUser(created);
        if (profileId !== null) {
          await usersService.assignProfile(created.id, { perfilId: profileId });
        }
      }

      setFormVisible(false);
      setActiveUser(null);
      await load();
    } catch (saveError) {
      setError(getErrorMessage(saveError, "Não foi possível salvar o usuário."));
    } finally {
      setSaving(false);
    }
  }

  function confirmDelete(user: User) {
    Alert.alert("Excluir usuário", `Deseja excluir ${user.name}?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => void deleteUser(user),
      },
    ]);
  }

  async function deleteUser(user: User) {
    setError("");
    try {
      await usersService.delete(user.id);
      await load();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, "Não foi possível excluir o usuário."));
    }
  }

  return (
    <Screen title="Usuários">
      <PrimaryButton label="Novo usuário" onPress={openCreateForm} />
      <PrimaryButton
        label="Atualizar lista"
        variant="secondary"
        onPress={() => void load()}
        loading={loading}
      />
      <FeedbackMessage loading={loading} error={error} empty={!users.length ? "Nenhum usuário cadastrado." : undefined} />

      {users.map((user) => {
        const profile = profiles.find((item) => item.id === user.perfilId);
        return (
          <View key={user.id} style={screenStyles.card}>
            <View style={screenStyles.row}>
              <View style={styles.userInfo}>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={screenStyles.muted}>{user.email}</Text>
              </View>
              <Text style={styles.role}>{user.role === "ADMIN" ? "Admin" : "Operador"}</Text>
            </View>
            <Text style={screenStyles.muted}>
              Perfil: {profile?.nome ?? "Sem perfil"}
            </Text>
            <View style={styles.actions}>
              <Pressable onPress={() => openEditForm(user)} style={styles.action}>
                <Text style={styles.actionText}>Editar</Text>
              </Pressable>
              <Pressable onPress={() => confirmDelete(user)} style={[styles.action, styles.deleteAction]}>
                <Text style={styles.deleteText}>Excluir</Text>
              </Pressable>
            </View>
          </View>
        );
      })}

      <UserFormModal
        key={activeUser?.id ?? "new-user"}
        visible={formVisible}
        user={activeUser}
        profiles={profiles}
        saving={saving}
        error={formVisible ? error : ""}
        onClose={() => {
          setFormVisible(false);
          setActiveUser(null);
          setError("");
        }}
        onSave={saveUser}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  userInfo: { flex: 1, gap: 4 },
  name: { color: "#0f172a", fontSize: 16, fontWeight: "700" },
  role: { color: "#1d4ed8", fontSize: 12, fontWeight: "700" },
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
