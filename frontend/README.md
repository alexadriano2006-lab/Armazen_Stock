# Frontend - Armazen Stock (React + JS)

Painel modular simples em **React + JavaScript** (Vite), separado por módulos, consumindo a API do backend.

## Estrutura modular

```text
frontend/
  src/
    app/                    # Shell da aplicação, topbar e navegação
    modules/
      auth/                 # Tela e serviço de autenticação
      dashboard/            # Visão geral
      users/                # Gestão de usuários
    shared/
      components/           # Componentes reutilizáveis (ex.: Sidebar)
      services/             # Cliente HTTP/base de API
      styles/               # Estilos globais
```

## Funcionalidades incluídas

- **Autenticação:** tela de login integrada a `POST /auth`, recebe e-mail/senha e mantém o JWT em memória enquanto o painel está aberto.
- **Dashboard:** exibe status da API e total de usuários.
- **Usuários (telas dedicadas):**
  - **Lista:** tela com botões aparentes de ação (`+ Novo usuário`, `Atualizar lista`, `Limpar mensagens`) e ações por linha (`Editar`, `Excluir`).
  - **Cadastro:** tela dedicada para criação de usuário (nome, e-mail, senha, perfil).
  - **Edição:** tela dedicada para edição do usuário selecionado (nome, e-mail, perfil), com botão de voltar para a lista.
- Consome endpoints do backend via proxy: `GET/POST/PATCH /users` (e tentativa de `DELETE /users/:id` pelo botão de exclusão).
- Proxy do Vite: `/api` → `http://localhost:3000` (evita CORS no desenvolvimento).
- O JWT é enviado como `Authorization: Bearer <token>` nas chamadas feitas pelo cliente da API; ao sair, ele é removido.

> Observação: o backend atual precisa estar rodando com a rota de atualização registrada e com o build/fonte atualizado para que `PATCH /users/:id` funcione. O botão **Excluir** depende de um endpoint `DELETE /users/:id` no backend; se não existir, a interface mostra uma mensagem de erro amigável.

## Dependências necessárias (instalar)

### Runtime
- `react` (^18.3.1)
- `react-dom` (^18.3.1)

### Desenvolvimento
- `vite` (^6.0.0)
- `@vitejs/plugin-react` (^4.3.4)

## Instalação e execução

No diretório `frontend`:

```powershell
npm install
npm run dev
```

- Frontend (dev): `http://localhost:5173`
- Backend esperado: `http://localhost:3000` (ajuste em `vite.config.js` se usar outra porta)

Build de produção:

```powershell
npm run build
npm run preview
```

## Observações

- O backend deve ter `JWT_SECRET` configurado e usuários ativos cadastrados para autenticação.
- Novos módulos podem ser adicionados em `src/modules/<nome>` e registrados na navegação em `src/app/App.jsx` e `src/shared/components/Sidebar.jsx`.
- Como não instalei dependências automaticamente, execute `npm install` antes de rodar.
