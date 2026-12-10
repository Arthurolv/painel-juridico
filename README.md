# Painel Jurídico

Aplicação full stack para consultar agendamentos, acompanhar indicadores e exportar relatórios de atendimentos jurídicos. O projeto usa uma base demonstrativa em JSON.

![Captura do painel com indicadores, gráficos de status e evolução mensal, filtros e tabela de agendamentos](docs/painel.png)

## Funcionalidades

- Indicadores gerais de atendimentos, conclusões, cancelamentos e receita.
- Gráficos com distribuição por status e evolução mensal.
- Busca por cliente, advogado ou área jurídica, combinada com filtros de status, área, advogado e período.
- Tabela paginada e exportação de todos os resultados filtrados em CSV ou PDF.
- Layout adaptado para desktop e celular.

## Executar localmente

Use Node.js 22.12 ou superior e npm. Após clonar o repositório, execute na pasta do projeto.

```bash
cd painel-juridico
npm ci
npm run install:all
npm run dev
```

Abra o [painel](http://localhost:5173) ou consulte a [rota de saúde da API](http://localhost:3001/api/health). No PowerShell, use `npm.cmd` no lugar de `npm` se a política de execução bloquear scripts.

## Testes e build

Na mesma pasta, execute `npm test` para rodar os testes do back-end e `npm run build` para gerar o front-end em `frontend/dist/`.

## Tecnologias e estrutura

| Pasta | Responsabilidade |
| --- | --- |
| [`frontend/`](painel-juridico/frontend/) | Interface em React e Vite, gráficos com Recharts e exportação de PDF com jsPDF. |
| [`backend/`](painel-juridico/backend/) | API REST em Node.js e Express, com filtros, paginação e agregações sobre a base JSON. |

Consulte a [documentação técnica](painel-juridico/README.md) para ver os endpoints e as decisões do projeto.
