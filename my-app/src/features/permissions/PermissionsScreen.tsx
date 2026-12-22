import { useCallback, useState } from "react";
import { Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { FeedbackMessage } from "@/shared/components/FeedbackMessage";
import { Screen, screenStyles } from "@/shared/components/Screen";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { PermissionsService } from "./PermissionsService";
import type { Permission } from "./types";

const permissionsService = new PermissionsService();

export function PermissionsScreen() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setPermissions(await permissionsService.list());
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Não foi possível carregar as permissões."));
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  return (
    <Screen title="Permissões">
      <Text style={screenStyles.muted}>
        Permissões disponíveis para configurar os perfis de acesso.
      </Text>
      <FeedbackMessage
        loading={loading}
        error={error}
        empty={!permissions.length ? "Nenhuma permissão foi cadastrada." : undefined}
      />
      {permissions.map((permission) => (
        <View key={permission.id} style={screenStyles.card}>
          <Text style={screenStyles.sectionTitle}>
            {permission.recurso} · {permission.acao}
          </Text>
          <Text style={screenStyles.muted}>{permission.descricao}</Text>
        </View>
      ))}
    </Screen>
  );
}
