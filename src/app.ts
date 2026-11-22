import express, { type ErrorRequestHandler } from 'express';
import { InstanceStore } from './storage/instanceStore.ts';
import { configurationRouter } from './routes/configuration.ts';
import { deploymentRouter } from './routes/deployment.ts';
import { analyticsRouter } from './routes/analytics.ts';

export function createApp(store = new InstanceStore()) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));
  app.use((_req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use(configurationRouter);
  app.use(deploymentRouter(store));
  app.use(analyticsRouter(store));

  app.use((_req, res) => res.status(404).json({ error: 'Rota não encontrada ou ainda não implementada' }));

  const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err?.type === 'entity.parse.failed') {
      res.status(400).json({ error: 'JSON inválido' });
      return;
    }
    if (err?.type === 'entity.too.large') {
      res.status(413).json({ error: 'Pedido demasiado grande' });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Erro interno do servidor' });
  };
  app.use(errorHandler);
  return app;
}
