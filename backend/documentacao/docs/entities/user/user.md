# Entidade User

## Objetivo

A entidade `User` representa os usuários cadastrados no sistema de gerenciamento de estoque, sendo responsável pelo armazenamento das informações de identificação, autenticação, controle de acesso e gerenciamento das contas.

Cada usuário possui credenciais individuais e um perfil de acesso (`role`), que determina quais funcionalidades e operações poderá executar no sistema.

Também são armazenadas informações sobre a origem do cadastro, situação da conta e datas de criação e atualização, permitindo o controle administrativo e a rastreabilidade dos registros.

## Atributos

| Campo              | Tipo Prisma        | Obrigatório | Descrição                                                              |
| ------------------ | ------------------ | ----------- | ---------------------------------------------------------------------- |
| id                 | Int                | Sim         | Identificador único, gerado automaticamente por autoincremento.        |
| name               | String             | Sim         | Nome completo do usuário.                                              |
| email              | String             | Sim         | Endereço de e-mail único, utilizado para identificação e autenticação. |
| password           | String             | Sim         | Hash bcrypt da senha. A senha original nunca deve ser armazenada.      |
| role               | Role               | Sim         | Classificação da conta; não concede permissões de acesso.              |
| status             | Boolean            | Sim         | Indica se a conta está ativa ou inativa.                               |
| registrationSource | RegistrationSource | Sim         | Identifica a origem do cadastro.                                       |
| createdAt          | DateTime           | Sim         | Data e horário de criação do registro.                                 |
| updatedAt          | DateTime           | Sim         | Data e horário da última atualização do registro.                      |

## Enumerações

### Role

Classifica o tipo de conta. As permissões de acesso são definidas pelo
perfil associado e pelas exceções individuais, não por este campo.

- `ADMIN`: classificação administrativa da conta.
- `OPERATOR`: classificação operacional da conta.

### RegistrationSource

Identifica a origem do cadastro da conta.

- `SELF`: cadastro realizado pelo próprio usuário por meio do fluxo de autocadastro.
- `ADMIN`: cadastro realizado por um usuário com perfil administrativo.

## Schema Prisma

```prisma
enum Role {
  ADMIN
  OPERATOR
}

enum RegistrationSource {
  SELF
  ADMIN
}

model User {
  id                 Int                @id @default(autoincrement())
  name               String
  email              String             @unique
  password           String
  role               Role               @default(OPERATOR)
  status             Boolean            @default(true)
  registrationSource RegistrationSource @default(SELF)
  createdAt          DateTime           @default(now())
  updatedAt          DateTime           @updatedAt
}
```

## Regras de negócio

### Cadastro

- O sistema permitirá o autocadastro de usuários.
- O perfil padrão do autocadastro será `OPERATOR`, definido exclusivamente pelo backend.
- O usuário não poderá definir ou alterar seu próprio perfil de acesso.
- Usuários com as permissões apropriadas poderão cadastrar usuários e definir seus respectivos perfis.
- O e-mail deverá ser normalizado antes da persistência.
- Não será permitido cadastrar dois usuários com o mesmo e-mail.

### Segurança

- As senhas deverão ser processadas com bcrypt antes da persistência.
- Somente o hash da senha poderá ser armazenado no banco de dados.
- O campo `password` nunca deverá ser incluído nas respostas públicas da API.
- A comparação das credenciais deverá utilizar `bcrypt.compare()` durante a autenticação.

### Controle de acesso

- O backend deverá verificar as permissões do perfil e as exceções individuais antes de executar operações restritas.
- O campo `role` não concede permissões nem substitui as verificações de acesso.
- Usuários inativos não poderão realizar autenticação.
- Alterações de perfil deverão ser restritas a usuários autorizados.

### Gerenciamento da conta

- O campo `status` permitirá ativar ou inativar contas sem excluir seus registros.
- A inativação deverá preservar os dados e relacionamentos associados ao usuário.
- A exclusão definitiva não será disponibilizada como operação padrão.

## Decisões de modelagem

- Identificador do tipo `Int`, gerado automaticamente por autoincremento.
- E-mail único e normalizado antes da persistência.
- Senha armazenada exclusivamente como hash bcrypt.
- Perfil padrão: `OPERATOR`.
- Status padrão: `true`.
- Origem padrão do cadastro: `SELF`.
- Não haverá confirmação de e-mail na primeira versão.
- Não haverá exclusão definitiva como operação padrão.

## Observações para implementação

1. Utilizar `publicUserSelect` para impedir a exposição do campo `password` nas respostas da API.
2. O backend deverá definir `OPERATOR` como classificação padrão no autocadastro; `role` não concede acesso.
3. O primeiro usuário deverá receber as permissões iniciais por um procedimento seguro de inicialização.
4. A autenticação deverá utilizar JWT, com validação das credenciais e verificação do status da conta.
5. A autorização deverá ser aplicada por middleware, respeitando as permissões de cada perfil.
6. Avaliar futuramente campos de auditoria, como `createdById`, para identificar quem criou uma conta.
