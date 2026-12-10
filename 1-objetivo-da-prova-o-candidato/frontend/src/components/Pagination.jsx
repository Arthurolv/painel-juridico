import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, limit, total, totalPages, onPageChange, onLimitChange }) {
  return (
    <div className="pagination">
      <span>{total} registros</span>
      <label>
        Por página
        <select value={limit} onChange={(event) => onLimitChange(Number(event.target.value))}>
          {[10, 25, 50, 100].map((value) => (
            <option key={value} value={value}>{value}</option>
          ))}
        </select>
      </label>
      <div className="page-controls">
        <button onClick={() => onPageChange(page - 1)} disabled={page <= 1} aria-label="Página anterior">
          <ChevronLeft size={16} />
        </button>
        <strong>{page} / {totalPages}</strong>
        <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} aria-label="Próxima página">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
