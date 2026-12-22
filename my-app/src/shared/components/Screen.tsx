import type { ReactNode } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenProps {
  title: string;
  children: ReactNode;
}

export function Screen({ title, children }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{title}</Text>
        <View style={styles.body}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

export const screenStyles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dbe3ee",
    borderRadius: 14,
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  muted: { color: "#64748b", fontSize: 14 },
  error: {
    padding: 12,
    borderRadius: 10,
    color: "#991b1b",
    backgroundColor: "#fef2f2",
    overflow: "hidden",
  },
  sectionTitle: { color: "#0f172a", fontSize: 17, fontWeight: "700" },
});

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f1f5f9" },
  content: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    padding: 20,
    gap: 18,
  },
  title: { color: "#0f172a", fontSize: 26, fontWeight: "800" },
  body: { gap: 16 },
});
