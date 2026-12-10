import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import atendimentoRoutes from './routes/atendimentoRoutes.js';
import metricsRoutes from './routes/metricsRoutes.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandlers.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString()
    }
  });
});

app.use('/api/atendimentos', atendimentoRoutes);
app.use('/api/metrics', metricsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
