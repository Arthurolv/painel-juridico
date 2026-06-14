import { listAtendimentos, findAtendimentoById } from '../services/atendimentoService.js';
import { parsePagination } from '../utils/pagination.js';
import { ok } from '../utils/responses.js';

export function getAtendimentos(req, res, next) {
  try {
    const pagination = parsePagination(req.query);
    const result = listAtendimentos({
      ...req.query,
      page: pagination.page,
      limit: pagination.limit
    });

    res.json(ok(result.items, {
      page: pagination.page,
      limit: pagination.limit,
      total: result.total,
      totalPages: result.totalPages,
      filters: result.filters
    }));
  } catch (error) {
    next(error);
  }
}

export function getAtendimentoById(req, res, next) {
  try {
    const atendimento = findAtendimentoById(req.params.id);

    if (!atendimento) {
      const error = new Error('Atendimento não encontrado.');
      error.status = 404;
      throw error;
    }

    res.json(ok(atendimento));
  } catch (error) {
    next(error);
  }
}
