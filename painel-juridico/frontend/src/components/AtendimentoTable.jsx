function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('pt-BR');
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

export default function AtendimentoTable({ items, loading }) {
  if (loading) {
    return <div className="empty-state" role="status">Carregando atendimentos...</div>;
  }

  if (!items.length) {
    return <div className="empty-state" role="status">Nenhum atendimento encontrado.</div>;
  }

  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Lista de atendimentos">
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Data</th>
            <th>Hora</th>
            <th>Advogado</th>
            <th>Área jurídica</th>
            <th>Status</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.cliente}</td>
              <td>{formatDate(item.data)}</td>
              <td>{item.hora}</td>
              <td>{item.advogado}</td>
              <td>{item.areaJuridica}</td>
              <td><span className={`status status-${item.status.toLowerCase().replaceAll(' ', '-')}`}>{item.status}</span></td>
              <td>{formatCurrency(item.valor)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
