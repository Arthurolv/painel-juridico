import { fail } from '../utils/responses.js';

export function notFoundHandler(req, res, next) {
  const error = new Error(`Rota não encontrada: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  const status = error.status || 500;
  res.status(status).json(fail(error.message || 'Erro interno no servidor.', status));
}
