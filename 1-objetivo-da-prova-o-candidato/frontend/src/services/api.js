const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

function buildQuery(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value);
    }
  });

  return query.toString();
}

async function request(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });
  const payload = await response.json();

  if (!response.ok || !payload.success) {
    throw new Error(payload.error?.message || 'Erro ao consultar a API.');
  }

  return payload;
}

export async function fetchAtendimentos(params, signal) {
  const query = buildQuery(params);
  return request(`/atendimentos${query ? `?${query}` : ''}`, signal);
}

export async function fetchMetrics(signal) {
  return request('/metrics', signal);
}

export async function fetchAllAtendimentos(filters) {
  const limit = 500;
  const { data, meta } = await fetchAtendimentos({ ...filters, page: 1, limit });
  const items = [...data];

  for (let page = 2; page <= meta.totalPages; page += 1) {
    const response = await fetchAtendimentos({ ...filters, page, limit });
    items.push(...response.data);
  }

  return items;
}
