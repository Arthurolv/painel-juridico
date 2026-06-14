import { buildMetrics } from '../services/metricsService.js';
import { ok } from '../utils/responses.js';

export function getMetrics(_req, res, next) {
  try {
    res.json(ok(buildMetrics()));
  } catch (error) {
    next(error);
  }
}
