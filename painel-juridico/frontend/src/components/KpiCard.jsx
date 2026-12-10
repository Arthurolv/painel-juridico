export default function KpiCard({ title, icon: Icon, tone, value, loading }) {
  return (
    <article className="kpi-card">
      <span className={`kpi-icon ${tone}`}><Icon size={19} aria-hidden="true" /></span>
      <div>
        <span>{title}</span>
        <strong>{loading ? '…' : value}</strong>
      </div>
    </article>
  );
}
