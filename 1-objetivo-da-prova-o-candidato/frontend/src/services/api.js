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

async function request(path) {
  const response = await fetch(`${API_URL}${path}`);
  const payload = await response.json();

  if (!response.ok || !payload.success) {
    throw new Error(payload.error?.message || 'Erro ao consultar a API.');
  }

  return payload;
}

export async function fetchAtendimentos(params) {
  const query = buildQuery(params);
  return request(`/atendimentos${query ? `?${query}` : ''}`);
}

export async function fetchMetrics() {
  return request('/metrics');
}
