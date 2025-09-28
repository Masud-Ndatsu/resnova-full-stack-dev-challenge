import { Router } from 'express';
import { InvoiceController } from '@controllers/invoice.controller';
import { asyncHandler } from '@middlewares/asyn-handler';
import { validate } from '@middlewares/validation.middleware';
import {
  createInvoiceSchema,
  invoiceFilterSchema,
  paginationSchema,
} from '@schemas/index';
import { InvoiceCreationService } from '@services/invoice.creation.service';
import { invoiceRepository } from '@repositories/invoice.repository';
import { InvoiceCalculatorService } from '@services/invoice.calculator.service';
import { InvoiceGetService } from '@services/invoice.get.service';

const router = Router();

const invoiceCalculatorService = new InvoiceCalculatorService();
const invoiceCreationService = new InvoiceCreationService(
  invoiceRepository,
  invoiceCalculatorService
);
const invoiceGetService = new InvoiceGetService(invoiceRepository);

// Create controller instance with dependencies
const invoiceController = new InvoiceController(
  invoiceCreationService,
  invoiceGetService
);

// POST /invoices - Create new invoice
router.post(
  '/',
  validate({ body: createInvoiceSchema }),
  asyncHandler(invoiceController.createInvoice.bind(invoiceController))
);

// GET /invoices - Get all invoices with filtering and pagination
router.get(
  '/',
  validate({
    query: invoiceFilterSchema.concat(paginationSchema),
  }),
  asyncHandler(invoiceController.getAllInvoices.bind(invoiceController))
);

export default router;
