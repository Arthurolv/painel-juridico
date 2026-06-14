import test from 'node:test';
import assert from 'node:assert/strict';
import { applyFilters, listAtendimentos } from '../src/services/atendimentoService.js';
import { buildMetrics } from '../src/services/metricsService.js';

test('filtra por busca textual em cliente, advogado e área jurídica', () => {
  const items = [
    { cliente: 'Ana Lima', advogado: 'Bruno Dias', areaJuridica: 'Trabalhista', status: 'Agendado', data: '2026-01-01' },
    { cliente: 'Carlos Reis', advogado: 'Marina Alves', areaJuridica: 'Família', status: 'Concluído', data: '2026-01-02' }
  ];

  assert.equal(applyFilters(items, { search: 'familia' }).length, 1);
  assert.equal(applyFilters(items, { search: 'bruno' }).length, 1);
  assert.equal(applyFilters(items, { search: 'ana' }).length, 1);
});

test('pagina resultados filtrados', () => {
  const result = listAtendimentos({ page: 1, limit: 25, status: 'Concluído' });

  assert.equal(result.items.length <= 25, true);
  assert.equal(result.items.every((item) => item.status === 'Concluído'), true);
  assert.equal(result.total > 0, true);
});

test('calcula métricas principais', () => {
  const metrics = buildMetrics();

  assert.equal(metrics.totalAtendimentos, 500);
  assert.equal(metrics.statusDistribution.length > 0, true);
  assert.equal(metrics.monthlyEvolution.length > 0, true);
  assert.equal(metrics.receitaTotal > 0, true);
});
