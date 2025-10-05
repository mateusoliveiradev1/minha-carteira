# Minha Carteira - Documento de Requisitos do Produto

## 1. Visão Geral do Produto

Minha Carteira é um aplicativo de gestão financeira pessoal que permite aos usuários controlar suas finanças, acompanhar gastos, gerenciar investimentos e visualizar relatórios detalhados de suas transações financeiras.

- O aplicativo resolve o problema de controle financeiro pessoal, oferecendo uma interface intuitiva para usuários que desejam organizar suas finanças.
- O produto visa democratizar o controle financeiro, tornando-o acessível e fácil de usar para qualquer pessoa.

## 2. Funcionalidades Principais

### 2.1 Papéis de Usuário

| Papel | Método de Registro | Permissões Principais |
|-------|-------------------|----------------------|
| Usuário | Registro por email/senha | Pode gerenciar suas próprias finanças, criar transações, visualizar relatórios |

### 2.2 Módulo de Funcionalidades

Nossos requisitos do Minha Carteira consistem nas seguintes páginas principais:

1. **Dashboard**: visão geral do saldo, gráficos de receitas/despesas, transações recentes, ações rápidas
2. **Transações**: lista completa de transações, filtros por categoria/data, adicionar/editar transações
3. **Investimentos**: portfólio de investimentos, performance, adicionar novos investimentos
4. **Relatórios**: gráficos detalhados, análises mensais/anuais, exportação de dados
5. **Configurações**: perfil do usuário, preferências, categorias personalizadas
6. **Login/Registro**: autenticação de usuários

### 2.3 Detalhes das Páginas

| Nome da Página | Nome do Módulo | Descrição da Funcionalidade |
|----------------|----------------|----------------------------|
| Dashboard | Cartão de Saldo | Exibir saldo atual, receitas e despesas do mês, tendência mensal |
| Dashboard | Lista de Transações Recentes | Mostrar últimas 5-10 transações com categoria, valor e data |
| Dashboard | Cartões de Estatísticas | Exibir métricas como receita mensal, gastos, número de transações |
| Dashboard | Ações Rápidas | Botões para adicionar receita/despesa, ver relatórios, exportar dados |
| Transações | Lista Completa | Exibir todas as transações com paginação e ordenação |
| Transações | Filtros | Filtrar por categoria, data, tipo (receita/despesa), valor |
| Transações | Formulário de Transação | Adicionar/editar transações com categoria, valor, data, descrição |
| Investimentos | Portfólio | Exibir investimentos atuais com valor, performance, percentual |
| Investimentos | Gráfico de Performance | Visualizar evolução dos investimentos ao longo do tempo |
| Investimentos | Adicionar Investimento | Formulário para adicionar novos investimentos |
| Relatórios | Gráficos Mensais | Gráficos de pizza e barras para receitas/despesas por categoria |
| Relatórios | Análise Temporal | Gráficos de linha mostrando evolução ao longo do tempo |
| Relatórios | Exportação | Exportar dados em PDF/Excel com filtros personalizados |
| Configurações | Perfil | Editar informações pessoais, foto, preferências |
| Configurações | Categorias | Gerenciar categorias personalizadas de receitas/despesas |
| Configurações | Preferências | Configurar moeda, idioma, notificações |
| Login | Autenticação | Login com email/senha, recuperação de senha |
| Registro | Cadastro | Criar nova conta com validação de dados |

## 3. Processo Principal

**Fluxo Principal do Usuário:**
1. Usuário acessa a aplicação e faz login
2. É direcionado para o Dashboard com visão geral das finanças
3. Pode adicionar transações através das ações rápidas ou página de transações
4. Visualiza relatórios detalhados na página de relatórios
5. Gerencia investimentos na página específica
6. Configura preferências e categorias nas configurações

```mermaid
graph TD
  A[Login] --> B[Dashboard]
  B --> C[Transações]
  B --> D[Investimentos]
  B --> E[Relatórios]
  B --> F[Configurações]
  C --> G[Adicionar Transação]
  C --> H[Editar Transação]
  D --> I[Adicionar Investimento]
  E --> J[Exportar Relatório]
  F --> K[Gerenciar Categorias]
```

## 4. Design da Interface do Usuário

### 4.1 Estilo de Design

- **Cores Primárias**: Verde (#10B981) para receitas, Vermelho (#EF4444) para despesas, Azul (#3B82F6) para investimentos
- **Cores Secundárias**: Cinza (#6B7280) para textos secundários, Branco (#FFFFFF) para fundos
- **Estilo de Botões**: Botões arredondados com bordas suaves, efeitos de hover
- **Fonte**: Inter ou similar, tamanhos 14px (corpo), 16px (subtítulos), 24px+ (títulos)
- **Layout**: Design baseado em cards, navegação lateral, layout responsivo
- **Ícones**: Lucide React ou Heroicons, estilo minimalista e consistente

### 4.2 Visão Geral do Design das Páginas

| Nome da Página | Nome do Módulo | Elementos da UI |
|----------------|----------------|-----------------|
| Dashboard | Cartão de Saldo | Card com gradiente, saldo em destaque, gráfico de tendência pequeno |
| Dashboard | Transações Recentes | Lista com ícones de categoria, valores coloridos, datas formatadas |
| Dashboard | Estatísticas | Cards pequenos com ícones, números grandes, comparação percentual |
| Transações | Lista | Tabela responsiva, filtros no topo, paginação, ações por linha |
| Transações | Formulário | Modal ou página com campos organizados, validação em tempo real |
| Investimentos | Portfólio | Cards de investimentos, gráfico de pizza, cores diferenciadas |
| Relatórios | Gráficos | Charts.js ou similar, filtros de data, botões de exportação |
| Configurações | Formulários | Seções organizadas, switches para preferências, upload de foto |

### 4.3 Responsividade

O produto é mobile-first com adaptação para desktop. Inclui otimização para interação touch em dispositivos móveis, com navegação por drawer em telas pequenas e sidebar fixa em desktop.