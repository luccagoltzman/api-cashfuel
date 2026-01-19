# 🚀 Guia de Configuração - CashFuel API

## Passo 1: Instalar Dependências

```bash
npm install
```

## Passo 2: Configurar Banco de Dados MySQL

### Opção A: Usando Docker (Recomendado)

Se você tem Docker instalado, pode criar um container MySQL rapidamente:

```bash
docker run --name cashfuel-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=cashfuel_db \
  -p 3306:3306 \
  -d mysql:8.0
```

### Opção B: MySQL Local

1. Instale o MySQL em sua máquina (ou use XAMPP/WAMP que inclui MySQL)
2. Acesse o MySQL via linha de comando ou cliente gráfico (phpMyAdmin, MySQL Workbench, etc.)
3. Crie um banco de dados:
```sql
CREATE DATABASE cashfuel_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Opção C: XAMPP/WAMP (Windows)

Se você usa XAMPP ou WAMP:
1. Inicie o serviço MySQL no painel de controle
2. Acesse phpMyAdmin (geralmente em http://localhost/phpmyadmin)
3. Crie o banco de dados `cashfuel_db` com collation `utf8mb4_unicode_ci`

## Passo 3: Configurar Variáveis de Ambiente

1. Copie o arquivo de exemplo:
```bash
# Windows (PowerShell)
Copy-Item env.example .env

# Linux/Mac
cp env.example .env
```

2. Edite o arquivo `.env` e configure:
   - Credenciais do banco de dados
   - JWT secrets (gere valores aleatórios seguros)
   - Outras configurações conforme necessário

**⚠️ IMPORTANTE:** Gere secrets JWT seguros para produção:
```bash
# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Passo 4: Testar a Configuração

1. Inicie a aplicação:
```bash
npm run start:dev
```

2. Verifique se está funcionando:
   - Acesse: http://localhost:3000/api
   - Deve retornar: `{"message":"Bem-vindo à API CashFuel!","version":"1.0.0","documentation":"/api/docs"}`
   
3. Acesse a documentação Swagger:
   - URL: http://localhost:3000/api/docs

## ✅ Checklist de Verificação

- [ ] Node.js instalado (v18+)
- [ ] MySQL instalado e rodando
- [ ] Banco de dados `cashfuel_db` criado
- [ ] Arquivo `.env` configurado
- [ ] Dependências instaladas (`npm install`)
- [ ] Aplicação inicia sem erros
- [ ] Endpoint `/api` responde corretamente
- [ ] Swagger acessível em `/api/docs`

## 🐛 Solução de Problemas

### Erro de conexão com banco de dados
- Verifique se o MySQL está rodando
- Confirme as credenciais no arquivo `.env` (usuário padrão geralmente é `root`)
- Teste a conexão manualmente com cliente MySQL (MySQL Workbench, phpMyAdmin, ou linha de comando)
- Verifique se a porta 3306 está disponível
- Se usar XAMPP/WAMP, certifique-se de que o serviço MySQL está iniciado

### Erro de porta já em uso
- Altere a porta no arquivo `.env` (PORT=3001)
- Ou encerre o processo que está usando a porta 3000

### Erro ao instalar dependências
- Limpe o cache: `npm cache clean --force`
- Delete `node_modules` e `package-lock.json` e reinstale

## 📞 Próximos Passos

Após confirmar que tudo está funcionando, podemos prosseguir com:
- Criação das entidades do banco de dados
- Implementação do módulo de autenticação
- Implementação dos demais módulos
