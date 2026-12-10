import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const headers = ['Cliente', 'Data', 'Hora', 'Advogado', 'Área jurídica', 'Status', 'Valor'];

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function rowFromAtendimento(item) {
  return [
    item.cliente,
    new Date(`${item.data}T00:00:00`).toLocaleDateString('pt-BR'),
    item.hora,
    item.advogado,
    item.areaJuridica,
    item.status,
    formatCurrency(item.valor)
  ];
}

export function exportToCsv(items) {
  const lines = [
    headers,
    ...items.map(rowFromAtendimento)
  ].map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','));

  const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'atendimentos-filtrados.csv';
  link.click();
  URL.revokeObjectURL(url);
}

export function exportToPdf(items) {
  const doc = new jsPDF({ orientation: 'landscape' });

  doc.setFontSize(14);
  doc.text('Atendimentos filtrados', 14, 16);
  doc.setFontSize(10);
  doc.text(`Total exportado: ${items.length}`, 14, 23);

  autoTable(doc, {
    head: [headers],
    body: items.map(rowFromAtendimento),
    startY: 30,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [32, 70, 90] }
  });

  doc.save('atendimentos-filtrados.pdf');
}
