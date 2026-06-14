# Painel de Atendimentos Jurídicos

Aplicação full stack para consulta, análise e exportação de atendimentos jurídicos. O back-end expõe uma API REST em Node.js + Express usando um arquivo JSON como fonte de dados, e o front-end React apresenta KPIs, gráficos, filtros, paginação e exportação em CSV/PDF.

## Requisitos

- Node.js 20.19 ou superior
- npm 9 ou superior

## Como executar o back-end

```bash
cd backend
npm install
npm run dev
```

No PowerShell do Windows, se `npm` for bloqueado pela política de execução de scripts, use `npm.cmd` nos mesmos comandos.

A API ficará disponível em `http://localhost:3001`.

Endpoints principais:

- `GET /api/health`
- `GET /api/atendimentos`
- `GET /api/atendimentos/:id`
- `GET /api/metrics`

Exemplo com filtros:

```bash
http://localhost:3001/api/atendimentos?search=ana&status=Concluído&page=1&limit=10
```

## Como executar o front-end

```bash
cd frontend
npm install
npm run dev
```

O front-end ficará disponível em `http://localhost:5173`.

Também é possível instalar e rodar tudo pela raiz:

```bash
npm install
npm run install:all
npm run dev
```

## Dependências utilizadas

Back-end:

- `express`: criação da API REST e definição de rotas.
- `cors`: liberação de acesso do front-end React à API.
- `morgan`: logs HTTP em desenvolvimento.
- `nodemon`: reinicialização automática do servidor durante desenvolvimento.

Front-end:

- `@vitejs/plugin-react` e `vite`: ambiente de desenvolvimento React rápido e simples.
- `react` e `react-dom`: construção da interface com hooks funcionais.
- `lucide-react`: ícones consistentes para botões e indicadores.
- `recharts`: gráficos de pizza e linha no dashboard.
- `jspdf` e `jspdf-autotable`: exportação da listagem filtrada em PDF.

Raiz:

- `concurrently`: execução simultânea de back-end e front-end durante desenvolvimento.

## Decisões técnicas

- O projeto foi separado em `backend/` e `frontend/` para deixar claras as responsabilidades.
- A API segue uma estrutura simples em `routes/`, `controllers/`, `services/`, `utils/` e `data/`.
- Todas as respostas da API usam um formato consistente: `{ success, data, meta, error }`.
- Filtros, busca e paginação são processados no back-end para manter a tabela escalável e previsível.
- O dashboard usa um endpoint próprio de métricas para evitar duplicar regras de agregação no front-end.
- O front-end usa componentes reutilizáveis para KPIs, filtros, tabela, paginação e gráficos.
- A exportação em CSV e PDF usa exatamente o conjunto filtrado atual, buscando todos os registros com os filtros ativos antes de gerar o arquivo.

## Limitações conhecidas e melhorias futuras

- O arquivo `backend/src/data/atendimentos.json` foi gerado como base mock local porque o arquivo citado no enunciado não estava presente no workspace.
- Não há autenticação, pois o enunciado não solicitou controle de acesso.
- O armazenamento é somente leitura em JSON; uma evolução natural seria persistir em banco de dados.
- Testes automatizados cobrem funções principais de filtragem e agregação, mas a interface ainda poderia receber testes E2E.
- O PDF exportado contém as colunas principais da listagem; relatórios mais completos poderiam incluir gráficos e resumos.
