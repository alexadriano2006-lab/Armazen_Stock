import { useCallback, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { useFocusEffect } from "expo-router";
import { DashboardService } from "./DashboardService";
import { PrimaryButton } from "@/shared/components/PrimaryButton";
import { FeedbackMessage } from "@/shared/components/FeedbackMessage";
import { Screen, screenStyles } from "@/shared/components/Screen";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import type { DashboardSummary } from "./DashboardService";

const dashboardService = new DashboardService();

export function DashboardScreen() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSummary = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setSummary(await dashboardService.getSummary());
    } catch (loadError) {
      setSummary(null);
      setError(getErrorMessage(loadError, "Não foi possível carregar o painel."));
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadSummary();
    }, [loadSummary]),
  );

  return (
    <Screen title="Painel">
      <Text style={screenStyles.muted}>
        Estado da API e dados disponíveis para usuários, perfis e permissões.
      </Text>

      <FeedbackMessage loading={loading} error={error} />

      {summary ? (
        <View style={styles.cards}>
          <SummaryCard
            title="API"
            value={summary.api.online ? "Conectada" : "Indisponível"}
            detail={summary.api.message}
            error={summary.api.error}
          />
          <SummaryCard
            title="Usuários"
            value={summary.users.data?.toString() ?? "—"}
            error={summary.users.error}
          />
          <SummaryCard
            title="Perfis"
            value={summary.profiles.data?.toString() ?? "—"}
            error={summary.profiles.error}
          />
          <SummaryCard
            title="Permissões"
            value={summary.permissions.data?.toString() ?? "—"}
            error={summary.permissions.error}
          />
        </View>
      ) : null}

      <PrimaryButton label="Atualizar" onPress={() => void loadSummary()} loading={loading} />
    </Screen>
  );
}

function SummaryCard({
  title,
  value,
  detail,
  error,
}: {
  title: string;
  value: string;
  detail?: string | null;
  error: string | null;
}) {
  return (
    <View style={screenStyles.card}>
      <Text style={screenStyles.muted}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
      {detail ? <Text style={screenStyles.muted}>{detail}</Text> : null}
      {error ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  cards: { gap: 12 },
  value: { color: "#0f172a", fontSize: 24, fontWeight: "800" },
  error: {
    color: "#991b1b",
    fontSize: 13,
  },
});
