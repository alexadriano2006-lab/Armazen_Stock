import { Redirect, Tabs } from "expo-router";
import { Pressable, Text } from "react-native";
import { useAuth } from "@/features/auth/AuthContext";

export default function AuthenticatedLayout() {
  const { user, signOut } = useAuth();

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerRight: () => (
          <Pressable onPress={signOut} hitSlop={12} style={{ marginRight: 18 }}>
            <Text style={{ color: "#2563eb", fontWeight: "700" }}>Sair</Text>
          </Pressable>
        ),
        headerTitleStyle: { color: "#0f172a", fontWeight: "700" },
        tabBarActiveTintColor: "#2563eb",
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{ title: "Painel", tabBarLabel: "Início" }}
      />
      <Tabs.Screen
        name="users"
        options={{ title: "Usuários", tabBarLabel: "Usuários" }}
      />
      <Tabs.Screen
        name="profiles"
        options={{ title: "Perfis", tabBarLabel: "Perfis" }}
      />
      <Tabs.Screen
        name="permissions"
        options={{ title: "Permissões", tabBarLabel: "Permissões" }}
      />
    </Tabs>
  );
}
