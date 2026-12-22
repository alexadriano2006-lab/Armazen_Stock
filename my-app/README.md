# Armazen Stock Mobile

Aplicativo Expo Router organizado por funcionalidades:

- `features/auth`: login e sessão JWT em memória.
- `features/dashboard`: estado da API e contagens de usuários, perfis e permissões, com falhas exibidas por recurso.
- `features/users`: listagem, criação, edição, exclusão e vínculo de perfil.
- `features/profiles`: CRUD de perfis e configuração de permissões.
- `features/permissions`: consulta das permissões disponíveis.
- `shared`: cliente HTTP, componentes e tratamento comum de erros.

## Endpoints usados

| Método | Endpoint | Uso |
| --- | --- | --- |
| `POST` | `/auth` | Login e recebimento do JWT |
| `GET` | `/health` | Estado da API |
| `GET`, `POST` | `/users` | Listar e cadastrar usuários |
| `PATCH`, `DELETE` | `/users/:id` | Atualizar e remover usuários |
| `PATCH` | `/users/:id/profile` | Atribuir ou remover perfil do usuário |
| `GET`, `POST` | `/profiles` | Consultar e cadastrar perfis |
| `PATCH`, `DELETE` | `/profiles/:id` | Atualizar e remover perfis |
| `GET` | `/permissions` | Listar permissões para os perfis |

Todas as rotas, exceto login e saúde da API, exigem `Authorization: Bearer <token>`. O módulo de estoque foi deixado fora do escopo.

## Executar

Execute os comandos na raiz do projeto Expo, `my-app`:

```powershell
cd my-app
npm install
```

Configure `EXPO_PUBLIC_API_URL` conforme o dispositivo. Copie `.env.example` para `.env` e ajuste o endereço:

- Navegador/iOS Simulator: `http://localhost:3000`
- Emulador Android: `http://10.0.2.2:3000`
- Dispositivo físico: use o IP local do computador na rede, por exemplo `http://192.168.0.10:3000`

Inicie o backend e depois o Expo:

```powershell
npm start
```

Para verificar tipos:

```powershell
npm run typecheck
```

O token fica somente em memória e é removido ao sair ou quando a API responde `401`; ao reiniciar o app, será necessário entrar novamente.

No navegador, o backend aceita por padrão as origens locais do Expo Web. Para outro host/porta, configure `CORS_ORIGINS` no `.env` do backend com uma lista de origens separadas por vírgula. Aplicativos Android/iOS não usam CORS do navegador.
