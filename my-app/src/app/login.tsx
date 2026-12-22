import { Redirect } from "expo-router";
import { LoginScreen } from "@/features/auth/LoginScreen";
import { useAuth } from "@/features/auth/AuthContext";

export default function LoginRoute() {
  const { user } = useAuth();
  return user ? <Redirect href="/dashboard" /> : <LoginScreen />;
}
