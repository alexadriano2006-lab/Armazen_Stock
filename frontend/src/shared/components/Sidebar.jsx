
const icons = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),

  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),

  products: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 8 9 5 9-5" />
      <path d="M3 8v9l9 5 9-5V8" />
      <path d="M12 13v9" />
    </>
  ),
  profiles: (
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="10" cy="7" r="4" />
    <path d="M20 8v6" />
    <path d="M17 11h6" />
  </>
),
};

function SidebarIcon({ name }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function Sidebar({ current, onNavigate }) {
  const items = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "dashboard",
      hint: "Visão geral",
    },
    {
      id: "users",
      label: "Usuários",
      icon: "users",
      hint: "Cadastro e gestão",
    },
    {
      id: "products",
      label: "Produtos",
      icon: "products",
      hint: "Estoque e catálogo",
    },

    {
      id: "profiles",
      label: "Perfis",
      icon: "profiles",
      hint: "Permissões e acessos",
    },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">AS</div>

        <div>
          <div className="brand-title">Armazen Stock</div>
          <div className="brand-subtitle">Painel administrativo</div>
        </div>
      </div>

      <div className="sidebar-section-label">Menu</div>

      <nav>
        <ul className="nav-list">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`nav-button ${
                  current === item.id ? "active" : ""
                }`}
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-icon">
                  <SidebarIcon name={item.icon} />
                </span>

                <span className="nav-text">
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-hint">{item.hint}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
