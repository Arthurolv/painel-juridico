import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const colors = { Agendado: '#4165a7', Concluído: '#257d68', Cancelado: '#b74f61', 'Em andamento': '#b37820' };
const statusColor = (status) => colors[status] ?? '#667085';

export default function StatusChart({ data, loading }) {
  return (
    <article className="chart-panel">
      <h2>Status dos atendimentos</h2>
      {loading ? (
        <div className="empty-state">Carregando...</div>
      ) : (
        <div className="status-chart">
          <ResponsiveContainer width="100%" height={214}>
            <PieChart>
              <Pie data={data} dataKey="total" nameKey="status" innerRadius="61%" outerRadius="87%" paddingAngle={3} isAnimationActive={false}>
                {data.map(({ status }) => <Cell key={status} fill={statusColor(status)} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <ul className="chart-legend">
            {data.map(({ status, total }) => (
              <li key={status}><span style={{ background: statusColor(status) }} aria-hidden="true" />{status}<strong>{total}</strong></li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
