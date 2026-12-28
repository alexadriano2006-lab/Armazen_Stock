
import { useEffect, useState } from "react";
import Sidebar from "../shared/components/Sidebar.jsx";
import DashboardPage from "../modules/dashboard/DashboardPage.jsx";
import UsersPage from "../modules/users/UsersPage.jsx";
import ProductsPage from "../modules/produtos/ProductsPage.jsx";
import LoginPage from "../modules/auth/LoginPage.jsx";
import { setAuthToken } from "../shared/services/api.js";
import { authService } from "../modules/auth/services/authService.js";

const pageMeta = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Resumo do sistema e acesso rápido aos módulos",
  },
  users: {
    title: "Usuários",
    subtitle: "Gerencie cadastros, perfis e atualizações",
  },
  products: {
    title: "Produtos",
    subtitle: "Gerencie produtos e acompanhe o estoque",
  },
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [loadingSession, setLoadingSession] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const savedToken = localStorage.getItem("authToken");

        if (!savedToken) {
          return;
        }

        const authenticatedUser = await authService.me();
        setUser(authenticatedUser);
      } catch (error) {
        setAuthToken(null);
        setUser(null);
      } finally {
        setLoadingSession(false);
      }
    }

    restoreSession();
  }, []);

  const meta = pageMeta[page] || pageMeta.dashboard;

  if (loadingSession) {
    return <div>Carregando sessão...</div>;
  }

  if (!user) {
    return <LoginPage onAuthenticated={setUser} />;
  }

  function handleLogout() {
    setAuthToken(null);
    setUser(null);
    setPage("dashboard");
  }

  return (
    <div className="app-shell">
      <Sidebar current={page} onNavigate={setPage} />

      <div className="main-area">
        <header className="topbar">
          <div>
            <div className="topbar-title">{meta.title}</div>
            <div className="topbar-subtitle">{meta.subtitle}</div>
          </div>

          <div className="topbar-actions">
            <span className="topbar-user">{user.name || user.email}</span>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleLogout}
            >
              Sair
            </button>
          </div>
        </header>

        <main className="content">
          {page === "dashboard" ? <DashboardPage /> : null}
          {page === "users" ? <UsersPage /> : null}
          {page === "products" ? <ProductsPage /> : null}
        </main>
      </div>
    </div>
  );
}
