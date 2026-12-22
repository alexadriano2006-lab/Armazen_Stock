import { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { PrimaryButton } from "@/shared/components/PrimaryButton";
import { TextField } from "@/shared/components/TextField";
import type { Permission } from "@/features/permissions/types";
import type { Profile, ProfileInput } from "./types";

interface ProfileFormModalProps {
  visible: boolean;
  profile: Profile | null;
  permissions: Permission[];
  saving: boolean;
  error: string;
  onClose(): void;
  onSave(values: ProfileInput): Promise<void>;
}

export function ProfileFormModal({
  visible,
  profile,
  permissions,
  saving,
  error,
  onClose,
  onSave,
}: ProfileFormModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    setName(profile?.nome ?? "");
    setDescription(profile?.descricao ?? "");
    setSelectedIds(profile?.permissoes.map(({ permissao }) => permissao.id) ?? []);
  }, [profile, visible]);

  function togglePermission(id: number) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((permissionId) => permissionId !== id)
        : [...current, id],
    );
  }

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{profile ? "Editar perfil" : "Novo perfil"}</Text>
        <TextField label="Nome" value={name} onChangeText={setName} />
        <TextField
          label="Descrição"
          value={description}
          onChangeText={setDescription}
          multiline
          style={styles.description}
        />

        <Text style={styles.sectionTitle}>Permissões</Text>
        <View style={styles.permissions}>
          {permissions.map((permission) => {
            const selected = selectedIds.includes(permission.id);
            return (
              <Pressable
                key={permission.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                onPress={() => togglePermission(permission.id)}
                style={[styles.permission, selected && styles.permissionSelected]}
              >
                <Text style={styles.permissionTitle}>
                  {permission.recurso} · {permission.acao}
                </Text>
                <Text style={styles.permissionDescription}>{permission.descricao}</Text>
              </Pressable>
            );
          })}
        </View>

        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

        <PrimaryButton
          label={profile ? "Salvar perfil" : "Criar perfil"}
          onPress={() =>
            onSave({
              nome: name.trim(),
              descricao: description.trim(),
              permissoes: selectedIds,
            })
          }
          loading={saving}
          disabled={!name.trim() || selectedIds.length === 0}
        />
        <PrimaryButton
          label="Cancelar"
          variant="secondary"
          onPress={onClose}
          disabled={saving}
        />
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, gap: 16, padding: 22, backgroundColor: "#f8fafc" },
  title: { color: "#0f172a", fontSize: 24, fontWeight: "800" },
  sectionTitle: { color: "#0f172a", fontSize: 16, fontWeight: "700" },
  description: { minHeight: 84, paddingTop: 12, textAlignVertical: "top" },
  permissions: { gap: 8 },
  permission: {
    gap: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: "#dbe3ee",
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  permissionSelected: { borderColor: "#2563eb", backgroundColor: "#eff6ff" },
  permissionTitle: { color: "#0f172a", fontWeight: "700" },
  permissionDescription: { color: "#64748b", fontSize: 13 },
  error: {
    padding: 12,
    borderRadius: 10,
    color: "#991b1b",
    backgroundColor: "#fef2f2",
    overflow: "hidden",
  },
});
