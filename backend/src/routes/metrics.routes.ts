import { Router, Request, Response } from 'express';
import { prometheusMetrics } from '../telemetry/prometheus';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    res.set('Content-Type', prometheusMetrics.getContentType());
    const metrics = await prometheusMetrics.getMetrics();
    res.end(metrics);
  } catch (error) {
    res.status(500).send('Error collecting metrics');
  }
});

export default router;