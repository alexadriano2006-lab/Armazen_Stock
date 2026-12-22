import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { apiClient } from "@/shared/services/api";
import { AuthService } from "./AuthService";
import type { AuthUser } from "./types";

interface AuthContextValue {
  user: AuthUser | null;
  signIn(email: string, password: string): Promise<void>;
  signOut(): void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const authService = new AuthService();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const signOut = useCallback(() => {
    apiClient.setToken(null);
    setUser(null);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const session = await authService.login(email, password);
    apiClient.setToken(session.token);
    setUser(session.user);
  }, []);

  useEffect(() => {
    apiClient.setUnauthorizedHandler(signOut);
    return () => apiClient.setUnauthorizedHandler(null);
  }, [signOut]);

  const value = useMemo(() => ({ user, signIn, signOut }), [user, signIn, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  }
  return context;
}
