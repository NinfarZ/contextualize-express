import { Router } from 'express';
import { activityId, analyticsList } from '../config.ts';
import { sampleAnalytics } from '../services/analyticsService.ts';
import type { InstanceStore } from '../storage/instanceStore.ts';

export function analyticsRouter(store: InstanceStore) {
  const router = Router();

  router.get('/analytics-list', (_req, res) => res.json(analyticsList));

  router.post('/analytics', async (req, res) => {
    const id = activityId(req.body?.activityID);
    if (!id) {
      res.status(400).json({ error: 'activityID é obrigatório' });
      return;
    }
    if (!(await store.exists(id))) {
      res.status(404).json({ error: 'Instância não encontrada; execute primeiro o deploy' });
      return;
    }
    res.json(sampleAnalytics(id));
  });

  router.get('/reports/difficulties', async (req, res) => {
    const id = activityId(req.query.activityID);
    if (!id || !(await store.exists(id))) {
      res.status(404).type('text/plain').send('Relatório demonstrativo não encontrado');
      return;
    }
    res.type('html').send('<!doctype html><html lang="pt"><meta charset="utf-8"><title>Relatório</title><h1>Relatório de dificuldades (exemplo)</h1><p>Dados fictícios para demonstrar a interface.</p></html>');
  });

  return router;
}
