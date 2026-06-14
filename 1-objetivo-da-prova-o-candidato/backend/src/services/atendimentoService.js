import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '../data/atendimentos.json');
const atendimentos = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const VALID_STATUS = new Set(['Agendado', 'Concluído', 'Cancelado', 'Em andamento']);

function normalize(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function sortByDateTime(a, b) {
  return `${b.data}T${b.hora}`.localeCompare(`${a.data}T${a.hora}`);
}

export function applyFilters(items, filters = {}) {
  const search = normalize(filters.search);
  const status = filters.status || '';
  const area = filters.area || '';
  const advogado = filters.advogado || '';
  const dataInicio = filters.dataInicio || '';
  const dataFim = filters.dataFim || '';

  if (status && !VALID_STATUS.has(status)) {
    const error = new Error('Status inválido.');
    error.status = 400;
    throw error;
  }

  if (dataInicio && dataFim && dataInicio > dataFim) {
    const error = new Error('dataInicio não pode ser maior que dataFim.');
    error.status = 400;
    throw error;
  }

  return items.filter((item) => {
    const searchable = normalize(`${item.cliente} ${item.advogado} ${item.areaJuridica}`);
    const matchesSearch = !search || searchable.includes(search);
    const matchesStatus = !status || item.status === status;
    const matchesArea = !area || item.areaJuridica === area;
    const matchesAdvogado = !advogado || item.advogado === advogado;
    const matchesStart = !dataInicio || item.data >= dataInicio;
    const matchesEnd = !dataFim || item.data <= dataFim;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesArea &&
      matchesAdvogado &&
      matchesStart &&
      matchesEnd
    );
  });
}

export function listAtendimentos(filters = {}) {
  const page = Number(filters.page || 1);
  const limit = Number(filters.limit || 10);
  const filtered = applyFilters(atendimentos, filters).sort(sortByDateTime);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;

  return {
    items: filtered.slice(start, start + limit),
    total,
    totalPages,
    filters: {
      search: filters.search || '',
      status: filters.status || '',
      area: filters.area || '',
      advogado: filters.advogado || '',
      dataInicio: filters.dataInicio || '',
      dataFim: filters.dataFim || ''
    }
  };
}

export function findAtendimentoById(id) {
  return atendimentos.find((item) => String(item.id) === String(id));
}

export function getAllAtendimentos() {
  return [...atendimentos];
}
