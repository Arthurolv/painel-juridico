import { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, FileText, RefreshCw, Search } from 'lucide-react';
import { fetchAtendimentos, fetchMetrics } from './services/api.js';
import { exportToCsv, exportToPdf } from './utils/exporters.js';
import KpiCard from './components/KpiCard.jsx';
import StatusChart from './components/StatusChart.jsx';
import MonthlyChart from './components/MonthlyChart.jsx';
import Filters from './components/Filters.jsx';
import AtendimentoTable from './components/AtendimentoTable.jsx';
import Pagination from './components/Pagination.jsx';

const initialFilters = {
  search: '',
  status: '',
  area: '',
  advogado: '',
  dataInicio: '',
  dataFim: ''
};

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

export default function App() {
  const [metrics, setMetrics] = useState(null);
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [filters, setFilters] = useState(initialFilters);
  const [loadingTable, setLoadingTable] = useState(true);
  const [loadingMetrics, setLoadingMetrics] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');

  const tableParams = useMemo(() => ({
    ...filters,
    page: meta.page,
    limit: meta.limit
  }), [filters, meta.page, meta.limit]);

  const loadMetrics = useCallback(async () => {
    setLoadingMetrics(true);
    try {
      const response = await fetchMetrics();
      setMetrics(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMetrics(false);
    }
  }, []);

  const loadAtendimentos = useCallback(async () => {
    setLoadingTable(true);
    setError('');

    try {
      const response = await fetchAtendimentos(tableParams);
      setItems(response.data);
      setMeta((current) => ({
        ...current,
        total: response.meta.total,
        totalPages: response.meta.totalPages,
        page: response.meta.page
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingTable(false);
    }
  }, [tableParams]);

  useEffect(() => {
    loadMetrics();
  }, [loadMetrics]);

  useEffect(() => {
    loadAtendimentos();
  }, [loadAtendimentos]);

  function updateFilters(nextFilters) {
    setFilters(nextFilters);
    setMeta((current) => ({ ...current, page: 1 }));
  }

  async function exportCurrent(format) {
    setExporting(true);
    setError('');

    try {
      const response = await fetchAtendimentos({ ...filters, page: 1, limit: 500 });
      if (format === 'csv') {
        exportToCsv(response.data);
      } else {
        exportToPdf(response.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setExporting(false);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Painel interno</p>
          <h1>Atendimentos jurídicos</h1>
        </div>
        <button className="icon-button" onClick={() => { loadMetrics(); loadAtendimentos(); }} title="Atualizar dados">
          <RefreshCw size={18} />
        </button>
      </header>

      {error && (
        <div className="alert" role="alert">
          {error}
        </div>
      )}

      <section className="kpi-grid" aria-label="Indicadores principais">
        <KpiCard title="Total de Atendimentos" value={metrics?.totalAtendimentos ?? '-'} loading={loadingMetrics} />
        <KpiCard title="Total Concluídos" value={metrics?.totalConcluidos ?? '-'} loading={loadingMetrics} />
        <KpiCard title="Total Cancelados" value={metrics?.totalCancelados ?? '-'} loading={loadingMetrics} />
        <KpiCard title="Receita Total" value={metrics ? formatCurrency(metrics.receitaTotal) : '-'} loading={loadingMetrics} />
      </section>

      <section className="charts-grid">
        <StatusChart data={metrics?.statusDistribution || []} loading={loadingMetrics} />
        <MonthlyChart data={metrics?.monthlyEvolution || []} loading={loadingMetrics} />
      </section>

      <section className="table-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Busca e filtros</p>
            <h2>Agendamentos</h2>
          </div>
          <div className="export-actions">
            <button onClick={() => exportCurrent('csv')} disabled={exporting} title="Exportar CSV">
              <Download size={16} />
              CSV
            </button>
            <button onClick={() => exportCurrent('pdf')} disabled={exporting} title="Exportar PDF">
              <FileText size={16} />
              PDF
            </button>
          </div>
        </div>

        <div className="search-row">
          <Search size={18} />
          <input
            value={filters.search}
            onChange={(event) => updateFilters({ ...filters, search: event.target.value })}
            placeholder="Buscar por cliente, advogado ou área jurídica"
          />
        </div>

        <Filters filters={filters} onChange={updateFilters} />
        <AtendimentoTable items={items} loading={loadingTable} />
        <Pagination
          page={meta.page}
          limit={meta.limit}
          total={meta.total}
          totalPages={meta.totalPages}
          onPageChange={(page) => setMeta((current) => ({ ...current, page }))}
          onLimitChange={(limit) => setMeta((current) => ({ ...current, limit, page: 1 }))}
        />
      </section>
    </main>
  );
}
