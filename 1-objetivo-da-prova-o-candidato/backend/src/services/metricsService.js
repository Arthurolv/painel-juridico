import { getAllAtendimentos } from './atendimentoService.js';

function monthLabel(date) {
  const [year, month] = date.split('-');
  return `${month}/${year}`;
}

export function buildMetrics() {
  const atendimentos = getAllAtendimentos();
  const byStatus = new Map();
  const byMonth = new Map();

  for (const item of atendimentos) {
    byStatus.set(item.status, (byStatus.get(item.status) || 0) + 1);
    byMonth.set(monthLabel(item.data), (byMonth.get(monthLabel(item.data)) || 0) + 1);
  }

  return {
    totalAtendimentos: atendimentos.length,
    totalConcluidos: atendimentos.filter((item) => item.status === 'Concluído').length,
    totalCancelados: atendimentos.filter((item) => item.status === 'Cancelado').length,
    receitaTotal: atendimentos.reduce((sum, item) => sum + Number(item.valor || 0), 0),
    statusDistribution: Array.from(byStatus, ([status, total]) => ({ status, total })),
    monthlyEvolution: Array.from(byMonth, ([mes, total]) => ({ mes, total })).sort((a, b) => {
      const [monthA, yearA] = a.mes.split('/');
      const [monthB, yearB] = b.mes.split('/');
      return `${yearA}-${monthA}`.localeCompare(`${yearB}-${monthB}`);
    })
  };
}
