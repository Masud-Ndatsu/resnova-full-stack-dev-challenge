import Joi from 'joi';

export const createInvoiceItemSchema = Joi.object({
  product_code: Joi.string().required().min(1).max(50),
  description: Joi.string().required().min(1).max(255),
  price: Joi.number().positive().required(),
  quantity: Joi.number().integer().positive().required(),
});

export const createInvoiceSchema = Joi.object({
  customer_name: Joi.string().required().min(1).max(100),
  customer_address: Joi.string().required().min(1).max(500),
  items: Joi.array().items(createInvoiceItemSchema).min(1).required(),
});

export const updateInvoiceSchema = Joi.object({
  customer_name: Joi.string().min(1).max(100).optional(),
  customer_address: Joi.string().min(1).max(500).optional(),
  items: Joi.array().items(createInvoiceItemSchema).min(1).optional(),
}).min(1);

export const invoiceFilterSchema = Joi.object({
  customer_name: Joi.string().min(1).max(100).optional(),
  date_from: Joi.date().iso().optional(),
  date_to: Joi.date().iso().min(Joi.ref('date_from')).optional(),
  min_total: Joi.number().min(0).optional(),
  max_total: Joi.number().min(Joi.ref('min_total')).optional(),
});

export const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
});

export const idParamSchema = Joi.object({
  id: Joi.string().required(),
});

export const invoiceNumberParamSchema = Joi.object({
  invoiceNumber: Joi.string().required(),
});
