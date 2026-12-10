const statusOptions = ['', 'Agendado', 'Em andamento', 'Concluído', 'Cancelado'];
const areas = ['', 'Cível', 'Trabalhista', 'Família', 'Empresarial', 'Previdenciário', 'Consumidor'];
const advogados = ['', 'Ana Martins', 'Bruno Carvalho', 'Camila Rocha', 'Diego Nunes', 'Helena Prado', 'Rafael Costa'];

export default function Filters({ filters, onChange }) {
  return (
    <div className="filters-grid">
      <label>
        <span id="status-label">Status</span>
        <select aria-labelledby="status-label" value={filters.status} onChange={(event) => onChange({ ...filters, status: event.target.value })}>
          {statusOptions.map((status) => (
            <option key={status || 'todos'} value={status}>{status || 'Todos'}</option>
          ))}
        </select>
      </label>

      <label>
        <span id="area-label">Área jurídica</span>
        <select aria-labelledby="area-label" value={filters.area} onChange={(event) => onChange({ ...filters, area: event.target.value })}>
          {areas.map((area) => (
            <option key={area || 'todas'} value={area}>{area || 'Todas'}</option>
          ))}
        </select>
      </label>

      <label>
        <span id="advogado-label">Advogado</span>
        <select aria-labelledby="advogado-label" value={filters.advogado} onChange={(event) => onChange({ ...filters, advogado: event.target.value })}>
          {advogados.map((advogado) => (
            <option key={advogado || 'todos'} value={advogado}>{advogado || 'Todos'}</option>
          ))}
        </select>
      </label>

      <label>
        Data inicial
        <input type="date" value={filters.dataInicio} onChange={(event) => onChange({ ...filters, dataInicio: event.target.value })} />
      </label>

      <label>
        Data final
        <input type="date" value={filters.dataFim} onChange={(event) => onChange({ ...filters, dataFim: event.target.value })} />
      </label>

      <button className="secondary-button" onClick={() => onChange({ search: '', status: '', area: '', advogado: '', dataInicio: '', dataFim: '' })}>
        Limpar filtros
      </button>
    </div>
  );
}
