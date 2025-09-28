import { Router } from 'express';
import invoiceRoutes from './invoice.routes';
import metricsRoutes from './metrics.routes';

const router = Router();

// Mount invoice routes
router.use('/invoices', invoiceRoutes);

// Mount metrics routes
router.use('/metrics', metricsRoutes);

export default router;
