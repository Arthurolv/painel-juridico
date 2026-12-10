import { useEffect, useState } from 'react';
import { CalendarCheck, CalendarDays, CalendarX, Download, FileText, RefreshCw, Scale, Search, Wallet } from 'lucide-react';
import { fetchAllAtendimentos, fetchAtendimentos, fetchMetrics } from './services/api.js';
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
  const [metricsError, setMetricsError] = useState('');
  const [tableError, setTableError] = useState('');
  const [exportError, setExportError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const { page, limit } = meta;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setLoadingMetrics(true);
    setMetricsError('');
    fetchMetrics(signal)
      .then(({ data }) => { if (!signal.aborted) setMetrics(data); })
      .catch(() => { if (!signal.aborted) setMetricsError('Não foi possível carregar os indicadores.'); })
      .finally(() => { if (!signal.aborted) setLoadingMetrics(false); });
    return () => controller.abort();
  }, [refresh]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setLoadingTable(true);
    setTableError('');

    fetchAtendimentos({ ...filters, page, limit }, signal)
      .then(({ data, meta: result }) => {
        if (signal.aborted) return;
        setItems(data);
        setMeta({ page: result.page, limit: result.limit, total: result.total, totalPages: result.totalPages });
      })
      .catch((err) => { if (!signal.aborted) setTableError(err.message); })
      .finally(() => { if (!signal.aborted) setLoadingTable(false); });
    return () => controller.abort();
  }, [filters, page, limit, refresh]);

  function updateFilters(nextFilters) {
    setFilters(nextFilters);
    setMeta((current) => ({ ...current, page: 1 }));
  }

  async function exportCurrent(format) {
    setExporting(true);
    setExportError('');

    try {
      const [items, { exportToCsv, exportToPdf }] = await Promise.all([
        fetchAllAtendimentos(filters),
        import('./utils/exporters.js')
      ]);
      if (format === 'csv') {
        exportToCsv(items);
      } else {
        exportToPdf(items);
      }
    } catch (err) {
      setExportError(`Falha na exportação. ${err.message}`);
    } finally {
      setExporting(false);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon"><Scale size={28} aria-hidden="true" /></span>
          <div>
            <p className="eyebrow">Painel jurídico</p>
            <h1>Atendimentos jurídicos</h1>
          </div>
        </div>
        <button className="refresh-button" onClick={() => setRefresh((value) => value + 1)} aria-label="Atualizar dados">
          <RefreshCw size={17} aria-hidden="true" />
          <span>Atualizar dados</span>
        </button>
      </header>

      {metricsError && (
        <div className="alert" role="alert">
          {metricsError}
        </div>
      )}

      <section className="kpi-grid" aria-label="Indicadores principais">
        <KpiCard title="Total de atendimentos" icon={CalendarDays} tone="blue" value={metrics?.totalAtendimentos ?? '—'} loading={loadingMetrics} />
        <KpiCard title="Concluídos" icon={CalendarCheck} tone="green" value={metrics?.totalConcluidos ?? '—'} loading={loadingMetrics} />
        <KpiCard title="Cancelados" icon={CalendarX} tone="red" value={metrics?.totalCancelados ?? '—'} loading={loadingMetrics} />
        <KpiCard title="Receita total" icon={Wallet} tone="gold" value={metrics ? formatCurrency(metrics.receitaTotal) : '—'} loading={loadingMetrics} />
      </section>

      <section className="charts-grid">
        <StatusChart data={metrics?.statusDistribution || []} loading={loadingMetrics} />
        <MonthlyChart data={metrics?.monthlyEvolution || []} loading={loadingMetrics} />
      </section>

      <section className="table-section">
        <div className="section-heading">
          <div>
            <h2>Agendamentos</h2>
          </div>
          <div className="export-actions">
            <button onClick={() => exportCurrent('csv')} disabled={exporting || loadingTable || Boolean(tableError) || !meta.total} aria-label="Exportar CSV">
              <Download size={16} />
              CSV
            </button>
            <button onClick={() => exportCurrent('pdf')} disabled={exporting || loadingTable || Boolean(tableError) || !meta.total} aria-label="Exportar PDF">
              <FileText size={16} />
              PDF
            </button>
          </div>
        </div>

        <div className="search-row">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            aria-label="Buscar por cliente, advogado ou área jurídica"
            value={filters.search}
            onChange={(event) => updateFilters({ ...filters, search: event.target.value })}
            placeholder="Buscar por cliente, advogado ou área jurídica"
          />
        </div>

        <Filters filters={filters} onChange={updateFilters} />
        {exportError && <div className="alert" role="alert">{exportError}</div>}
        {tableError ? <div className="alert" role="alert">{tableError}</div> : <>
          <AtendimentoTable items={items} loading={loadingTable} />
          <Pagination
            page={meta.page}
            limit={meta.limit}
            total={meta.total}
            totalPages={meta.totalPages}
            onPageChange={(page) => setMeta((current) => ({ ...current, page }))}
            onLimitChange={(limit) => setMeta((current) => ({ ...current, limit, page: 1 }))}
          />
        </>}
      </section>
    </main>
  );
}
