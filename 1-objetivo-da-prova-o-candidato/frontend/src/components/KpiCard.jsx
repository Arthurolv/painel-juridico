export default function KpiCard({ title, value, loading }) {
  return (
    <article className="kpi-card">
      <span>{title}</span>
      <strong>{loading ? 'Carregando...' : value}</strong>
    </article>
  );
}
