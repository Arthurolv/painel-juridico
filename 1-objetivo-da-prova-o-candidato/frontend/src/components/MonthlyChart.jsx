import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function MonthlyChart({ data, loading }) {
  return (
    <article className="chart-panel">
      <h2>Evolução mensal</h2>
      {loading ? (
        <div className="empty-state">Carregando...</div>
      ) : (
        <ResponsiveContainer width="100%" height={214}>
          <AreaChart data={data} margin={{ top: 12, right: 14, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="monthly-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#4165a7" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#4165a7" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#e1e7f0" strokeDasharray="4 4" />
            <XAxis dataKey="mes" axisLine={false} tickLine={false} tickMargin={8} minTickGap={25} />
            <YAxis allowDecimals={false} axisLine={false} tickLine={false} width={31} />
            <Tooltip />
            <Area type="monotone" name="Atendimentos" dataKey="total" stroke="#4165a7" fill="url(#monthly-fill)" strokeWidth={3} dot={{ r: 3, fill: '#4165a7' }} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </article>
  );
}
