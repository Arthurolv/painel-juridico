export function parsePagination(query) {
  const page = Number.parseInt(query.page || '1', 10);
  const limit = Number.parseInt(query.limit || '10', 10);

  if (Number.isNaN(page) || page < 1) {
    const error = new Error('O parâmetro page deve ser um número maior ou igual a 1.');
    error.status = 400;
    throw error;
  }

  if (Number.isNaN(limit) || limit < 1 || limit > 500) {
    const error = new Error('O parâmetro limit deve ser um número entre 1 e 500.');
    error.status = 400;
    throw error;
  }

  return { page, limit };
}
