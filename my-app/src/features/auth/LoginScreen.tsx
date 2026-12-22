import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { useAuth } from "./AuthContext";
import { PrimaryButton } from "@/shared/components/PrimaryButton";
import { TextField } from "@/shared/components/TextField";
import { ApiError } from "@/shared/types/api";

export function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setError("");
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      router.replace("/");
    } catch (loginError) {
      setError(
        loginError instanceof ApiError || loginError instanceof Error
          ? loginError.message
          : "Não foi possível entrar.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.page}
    >
      <View style={styles.card}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>AS</Text>
        </View>
        <Text style={styles.brand}>Armazen Stock</Text>
        <Text style={styles.title}>Acesse sua conta</Text>
        <Text style={styles.subtitle}>Entre para gerenciar o estoque.</Text>

        <TextField
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          returnKeyType="next"
        />
        <TextField
          label="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="password"
          onSubmitEditing={handleSubmit}
        />

        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <PrimaryButton
          label="Entrar"
          onPress={handleSubmit}
          loading={submitting}
          disabled={!email.trim() || !password}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: "center",
    padding: 22,
    backgroundColor: "#eff4fb",
  },
  card: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    gap: 16,
    padding: 26,
    borderWidth: 1,
    borderColor: "#dbe3ee",
    borderRadius: 20,
    backgroundColor: "#fff",
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
  },
  brandMark: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#2563eb",
  },
  brandMarkText: { color: "#fff", fontSize: 17, fontWeight: "800" },
  brand: { color: "#2563eb", fontWeight: "700" },
  title: { color: "#0f172a", fontSize: 26, fontWeight: "800" },
  subtitle: { marginTop: -10, marginBottom: 8, color: "#64748b" },
  error: {
    padding: 12,
    borderRadius: 10,
    color: "#991b1b",
    backgroundColor: "#fef2f2",
  },
});
