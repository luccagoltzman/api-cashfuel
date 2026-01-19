# CashFuel API

API REST completa para o aplicativo CashFuel - Sistema de fidelidade e cashback em postos de gasolina.

## 🚀 Tecnologias

- **NestJS** - Framework Node.js com TypeScript
- **MySQL** - Banco de dados relacional
- **TypeORM** - ORM para TypeScript
- **JWT** - Autenticação com tokens
- **Swagger** - Documentação automática da API
- **Class Validator** - Validação de dados
- **Bcrypt** - Hash de senhas

## 📋 Pré-requisitos

- Node.js (v18 ou superior)
- npm ou yarn
- MySQL (v8.0 ou superior) ou MariaDB (v10.5 ou superior)

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd api-cashfuel
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
# Copie o arquivo de exemplo
cp env.example .env

# Edite o arquivo .env com suas configurações
```

4. Configure o banco de dados MySQL:
   - Crie um banco de dados chamado `cashfuel_db` (ou o nome que configurou no .env)
   - Certifique-se de que o MySQL está rodando

5. Execute a aplicação:
```bash
# Modo desenvolvimento (com hot-reload)
npm run start:dev

# Modo produção
npm run build
npm run start:prod
```

## 📚 Documentação da API

Após iniciar a aplicação, acesse a documentação Swagger em:
- **URL:** http://localhost:3000/api/docs

## 🔐 Variáveis de Ambiente

As principais variáveis de ambiente que precisam ser configuradas:

```env
# Servidor
NODE_ENV=development
PORT=3000

# Banco de Dados
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_DATABASE=cashfuel_db

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your-super-secret-refresh-jwt-key
JWT_REFRESH_EXPIRES_IN=7d

# Frontend (CORS)
FRONTEND_URL=http://localhost:4200
```

## 📁 Estrutura do Projeto

```
src/
├── common/           # Código compartilhado (filters, interceptors, guards)
├── config/           # Configurações (banco de dados, etc.)
├── modules/          # Módulos da aplicação
│   ├── auth/         # Autenticação
│   ├── users/        # Usuários
│   ├── fuels/        # Combustíveis
│   ├── promotions/   # Promoções
│   ├── refuels/      # Abastecimentos
│   ├── payments/     # Pagamentos
│   └── loyalty/      # Fidelidade
├── app.module.ts     # Módulo principal
└── main.ts           # Arquivo de entrada
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e

# Cobertura de testes
npm run test:cov
```

## 📝 Scripts Disponíveis

- `npm run start:dev` - Inicia em modo desenvolvimento
- `npm run build` - Compila o projeto
- `npm run start:prod` - Inicia em modo produção
- `npm run lint` - Executa o linter
- `npm run format` - Formata o código com Prettier
- `npm run test` - Executa testes unitários

## 🔄 Migrations

```bash
# Gerar migration
npm run migration:generate -- src/migrations/NomeDaMigration

# Executar migrations
npm run migration:run

# Reverter última migration
npm run migration:revert
```

## 📄 Licença

Este projeto é privado e confidencial.
