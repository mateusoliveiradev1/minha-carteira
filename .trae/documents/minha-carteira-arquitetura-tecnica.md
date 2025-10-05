# Minha Carteira - Documento de Arquitetura Técnica

## 1. Design da Arquitetura

```mermaid
graph TD
  A[Navegador do Usuário] --> B[Aplicação React Frontend]
  B --> C[Supabase SDK]
  C --> D[Serviços Supabase]

  subgraph "Camada Frontend"
      B
  end

  subgraph "Camada de Serviços (Fornecida pelo Supabase)"
      D
  end
```

## 2. Descrição das Tecnologias

- Frontend: React@18 + TypeScript + Tailwind CSS@3 + Vite
- Backend: Supabase (PostgreSQL + Auth + Storage)
- Estado: Zustand para gerenciamento de estado local
- Gráficos: Chart.js ou Recharts para visualizações
- Ícones: Lucide React

## 3. Definições de Rotas

| Rota | Propósito |
|------|-----------|
| / | Página inicial (Dashboard), exibe visão geral das finanças |
| /login | Página de login, permite autenticação de usuários |
| /register | Página de registro, permite criação de nova conta |
| /dashboard | Dashboard principal com saldo e transações recentes |
| /transactions | Página completa de transações com filtros e paginação |
| /investments | Página de investimentos e portfólio |
| /reports | Página de relatórios e análises financeiras |
| /settings | Página de configurações do usuário e preferências |
| /profile | Página de perfil do usuário |

## 4. Definições de API

### 4.1 API Principal

Autenticação de usuários
```
POST /auth/v1/token
```

Requisição:
| Nome do Parâmetro | Tipo | Obrigatório | Descrição |
|-------------------|------|-------------|-----------|
| email | string | true | Email do usuário |
| password | string | true | Senha do usuário |

Resposta:
| Nome do Parâmetro | Tipo | Descrição |
|-------------------|------|-----------|
| access_token | string | Token de acesso JWT |
| user | object | Dados do usuário autenticado |

Exemplo:
```json
{
  "email": "usuario@exemplo.com",
  "password": "senha123"
}
```

Gerenciamento de Transações
```
GET /rest/v1/transactions
POST /rest/v1/transactions
PUT /rest/v1/transactions?id=eq.{id}
DELETE /rest/v1/transactions?id=eq.{id}
```

## 5. Diagrama da Arquitetura do Servidor

```mermaid
graph TD
  A[Cliente / Frontend] --> B[Camada de Autenticação Supabase]
  B --> C[Camada de API REST Supabase]
  C --> D[Camada de Banco de Dados]
  D --> E[(PostgreSQL)]

  subgraph Servidor Supabase
      B
      C
      D
  end
```

## 6. Modelo de Dados

### 6.1 Definição do Modelo de Dados

```mermaid
erDiagram
  USERS ||--o{ TRANSACTIONS : creates
  USERS ||--o{ INVESTMENTS : owns
  USERS ||--o{ CATEGORIES : defines
  TRANSACTIONS }o--|| CATEGORIES : belongs_to

  USERS {
      uuid id PK
      string email
      string name
      string avatar_url
      timestamp created_at
      timestamp updated_at
  }
  
  TRANSACTIONS {
      uuid id PK
      uuid user_id FK
      uuid category_id FK
      decimal amount
      string type
      string description
      date transaction_date
      timestamp created_at
  }
  
  CATEGORIES {
      uuid id PK
      uuid user_id FK
      string name
      string color
      string icon
      string type
      timestamp created_at
  }
  
  INVESTMENTS {
      uuid id PK
      uuid user_id FK
      string name
      string type
      decimal amount_invested
      decimal current_value
      decimal percentage_return
      date investment_date
      timestamp created_at
  }
```

### 6.2 Linguagem de Definição de Dados

Tabela de Usuários (users)
```sql
-- criar tabela
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- políticas de segurança
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- conceder permissões
GRANT SELECT, UPDATE ON users TO authenticated;
```

Tabela de Categorias (categories)
```sql
-- criar tabela
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(7) DEFAULT '#6B7280',
    icon VARCHAR(50) DEFAULT 'folder',
    type VARCHAR(20) CHECK (type IN ('income', 'expense')) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_categories_user_id ON categories(user_id);
CREATE INDEX idx_categories_type ON categories(type);

-- políticas de segurança
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own categories" ON categories FOR ALL USING (auth.uid() = user_id);

-- conceder permissões
GRANT ALL PRIVILEGES ON categories TO authenticated;

-- dados iniciais
INSERT INTO categories (user_id, name, color, icon, type) VALUES
(auth.uid(), 'Salário', '#10B981', 'briefcase', 'income'),
(auth.uid(), 'Freelance', '#3B82F6', 'laptop', 'income'),
(auth.uid(), 'Alimentação', '#EF4444', 'utensils', 'expense'),
(auth.uid(), 'Transporte', '#F59E0B', 'car', 'expense'),
(auth.uid(), 'Lazer', '#8B5CF6', 'gamepad-2', 'expense');
```

Tabela de Transações (transactions)
```sql
-- criar tabela
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    amount DECIMAL(12,2) NOT NULL,
    type VARCHAR(20) CHECK (type IN ('income', 'expense')) NOT NULL,
    description TEXT,
    transaction_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date DESC);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_category ON transactions(category_id);

-- políticas de segurança
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own transactions" ON transactions FOR ALL USING (auth.uid() = user_id);

-- conceder permissões
GRANT ALL PRIVILEGES ON transactions TO authenticated;
```

Tabela de Investimentos (investments)
```sql
-- criar tabela
CREATE TABLE investments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    amount_invested DECIMAL(12,2) NOT NULL,
    current_value DECIMAL(12,2) NOT NULL,
    percentage_return DECIMAL(5,2) GENERATED ALWAYS AS (
        CASE 
            WHEN amount_invested > 0 THEN ((current_value - amount_invested) / amount_invested * 100)
            ELSE 0
        END
    ) STORED,
    investment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- criar índices
CREATE INDEX idx_investments_user_id ON investments(user_id);
CREATE INDEX idx_investments_type ON investments(type);
CREATE INDEX idx_investments_return ON investments(percentage_return DESC);

-- políticas de segurança
ALTER TABLE investments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own investments" ON investments FOR ALL USING (auth.uid() = user_id);

-- conceder permissões
GRANT ALL PRIVILEGES ON investments TO authenticated;
```