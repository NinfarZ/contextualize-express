import { Router } from 'express';
import { activityId, publicBaseUrl } from '../config.ts';
import type { InstanceStore } from '../storage/instanceStore.ts';

export function deploymentRouter(store: InstanceStore) {
  const router = Router();

  router.get('/deploy', async (req, res) => {
    const id = activityId(req.query.activityID);
    if (!id) {
      res.status(400).json({ error: 'activityID é obrigatório' });
      return;
    }
    await store.ensure(id);
    res.type('text/plain').send(`${publicBaseUrl()}/activity/${encodeURIComponent(id)}`);
  });

  return router;
}
