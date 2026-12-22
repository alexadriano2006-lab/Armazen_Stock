import { Redirect } from "expo-router";
import { useAuth } from "@/features/auth/AuthContext";

export default function HomeScreen() {
  const { user } = useAuth();

  if (user) {
    return <Redirect href="/dashboard" />;
  }

  return <Redirect href="/login" />;
}