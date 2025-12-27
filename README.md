### 1. CRUD de Configurações

- Criar, listar, buscar, atualizar e deletar configurações
- Busca por ID ou por chave (key)
- Cada configuração tem: key, value, description

### 2. Feature Flags API

- Gerenciar feature flags da aplicação
- Habilitar/desabilitar features dinamicamente
- Endpoint para consultar estado de todas as flags
- Toggle individual de flags

### 3. Sistema de Auditoria

- Todas as alterações são registradas automaticamente
- Logs incluem: tipo de entidade, ação, valores antigos/novos, timestamp
- Endpoints para consultar histórico de auditoria

## 🐳 Como Executar com Docker

### Pré-requisitos

- Docker
- Docker Compose

### Passo a passo

1. Clone o repositório

2. Crie o arquivo `.env` na raiz do projeto (copiar de `.env.example`):

```bash
cp .env.example .env
```

3. Execute com Docker Compose:

```bash
docker-compose up -d
```

4. A API estará disponível em: `http://localhost:3000/api`

5. Para visualizar os logs:

```bash
docker-compose logs -f api
```

## 📡 Endpoints da API

### Health Check

- `GET /api/health` - Verifica se a API está funcionando

### Configurações

- `POST /api/configurations` - Criar configuração
- `GET /api/configurations` - Listar todas as configurações
- `GET /api/configurations/:id` - Buscar por ID
- `GET /api/configurations/key/:key` - Buscar por chave
- `PUT /api/configurations/:id` - Atualizar configuração
- `DELETE /api/configurations/:id` - Deletar configuração

### Feature Flags

- `POST /api/feature-flags` - Criar feature flag
- `GET /api/feature-flags` - Listar todas as flags
- `GET /api/feature-flags/:id` - Buscar por ID
- `GET /api/feature-flags/name/:name` - Buscar por nome
- `PUT /api/feature-flags/:id` - Atualizar flag
- `POST /api/feature-flags/:id/toggle` - Alternar estado da flag
- `DELETE /api/feature-flags/:id` - Deletar flag

### Auditoria

- `GET /api/audit` - Listar todos os logs
- `GET /api/audit?entityType=configuration` - Filtrar por tipo
- `GET /api/audit?entityId=uuid` - Filtrar por entidade

## 📝 Exemplos de Requisições

### Criar Configuração

```json
POST /api/configurations
{
  "key": "app_theme",
  "value": "dark",
  "description": "Tema do aplicativo"
}
```

## 🔧 Desenvolvimento Local (sem Docker)

1. Instale as dependências:

```bash
npm install
```

2. Configure o banco de dados PostgreSQL

3. Configure o arquivo `.env`

4. Execute em modo de desenvolvimento:

```bash
npm run dev
```

5. Build para produção:

```bash
npm run build
npm start
```

## 📦 Estrutura do Projeto

```
src/
├── controllers/        # Controladores da API
├── entities/           # Entidades do TypeORM
├── routes/             # Rotas da aplicação
├── services/           # Serviços de negócio
├── data-source.ts      # Configuração do TypeORM
└── server.ts           # Entrada da aplicação
```

## 🗄️ Estrutura do Banco de Dados

### Tabela: configurations

- id (UUID)
- key (string, único)
- value (text)
- description (string, opcional)
- createdAt (timestamp)
- updatedAt (timestamp)

### Tabela: feature_flags

- id (UUID)
- name (string, único)
- enabled (boolean)
- description (string, opcional)
- createdAt (timestamp)
- updatedAt (timestamp)

### Tabela: audit_logs

- id (UUID)
- entityType (string)
- entityId (string)
- action (string)
- oldValue (text, opcional)
- newValue (text, opcional)
- changedBy (string, opcional)
- timestamp (timestamp)
