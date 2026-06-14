import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const colors = ['#2563eb', '#16a34a', '#dc2626', '#d97706'];

export default function StatusChart({ data, loading }) {
  return (
    <article className="chart-panel">
      <h2>Status dos atendimentos</h2>
      {loading ? (
        <div className="empty-state">Carregando...</div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={data} dataKey="total" nameKey="status" innerRadius={55} outerRadius={92} paddingAngle={3}>
              {data.map((entry, index) => (
                <Cell key={entry.status} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </article>
  );
}
