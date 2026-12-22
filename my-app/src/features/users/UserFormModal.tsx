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
import type { Profile } from "@/features/profiles/types";
import type { User, UserRole } from "./types";

export interface UserFormValues {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
}

interface UserFormModalProps {
  visible: boolean;
  user: User | null;
  profiles: Profile[];
  saving: boolean;
  error: string;
  onClose(): void;
  onSave(values: UserFormValues, profileId: number | null): Promise<void>;
}

export function UserFormModal({
  visible,
  user,
  profiles,
  saving,
  error,
  onClose,
  onSave,
}: UserFormModalProps) {
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>(user?.role ?? "OPERATOR");
  const [profileId, setProfileId] = useState<number | null>(user?.perfilId ?? null);

  useEffect(() => {
    if (!visible) return;
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setPassword("");
    setRole(user?.role ?? "OPERATOR");
    setProfileId(user?.perfilId ?? null);
  }, [user, visible]);

  function resetAndClose() {
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setPassword("");
    setRole(user?.role ?? "OPERATOR");
    setProfileId(user?.perfilId ?? null);
    onClose();
  }

  async function submit() {
    await onSave(
      {
        name: name.trim(),
        email: email.trim(),
        role,
        ...(password ? { password } : {}),
      },
      profileId,
    );
  }

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={resetAndClose}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{user ? "Editar usuário" : "Novo usuário"}</Text>
        <TextField label="Nome" value={name} onChangeText={setName} />
        <TextField
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextField
          label={user ? "Nova senha (opcional)" : "Senha"}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="new-password"
        />

        <Text style={styles.label}>Perfil de acesso</Text>
        <View style={styles.options}>
          <Choice
            label="Sem perfil"
            selected={profileId === null}
            onPress={() => setProfileId(null)}
          />
          {profiles.map((profile) => (
            <Choice
              key={profile.id}
              label={profile.nome}
              selected={profileId === profile.id}
              onPress={() => setProfileId(profile.id)}
            />
          ))}
        </View>

        <Text style={styles.label}>Papel</Text>
        <View style={styles.options}>
          {(["OPERATOR", "ADMIN"] as const).map((value) => (
            <Choice
              key={value}
              label={value === "ADMIN" ? "Administrador" : "Operador"}
              selected={role === value}
              onPress={() => setRole(value)}
            />
          ))}
        </View>

        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

        <PrimaryButton
          label={user ? "Salvar alterações" : "Criar usuário"}
          onPress={submit}
          loading={saving}
          disabled={!name.trim() || !email.trim() || (!user && !password)}
        />
        <PrimaryButton
          label="Cancelar"
          variant="secondary"
          onPress={resetAndClose}
          disabled={saving}
        />
      </ScrollView>
    </Modal>
  );
}

function Choice({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress(): void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.choice, selected && styles.choiceSelected]}
    >
      <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, gap: 16, padding: 22, backgroundColor: "#f8fafc" },
  title: { color: "#0f172a", fontSize: 24, fontWeight: "800" },
  label: { color: "#334155", fontSize: 14, fontWeight: "700" },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  choice: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 999,
    backgroundColor: "#fff",
  },
  choiceSelected: { borderColor: "#2563eb", backgroundColor: "#dbeafe" },
  choiceText: { color: "#334155", fontSize: 13 },
  choiceTextSelected: { color: "#1d4ed8", fontWeight: "700" },
  error: {
    padding: 12,
    borderRadius: 10,
    color: "#991b1b",
    backgroundColor: "#fef2f2",
    overflow: "hidden",
  },
});
