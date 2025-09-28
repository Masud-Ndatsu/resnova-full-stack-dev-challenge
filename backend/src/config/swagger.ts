import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';
import fs from 'fs';
import path from 'path';

// Load specs from pre-generated openapi.json file
const openApiPath = path.resolve(__dirname, '../../docs/openapi.json');

const loadedSpecs = JSON.parse(fs.readFileSync(openApiPath, 'utf-8'));

// Add components schemas for invoice API
loadedSpecs.components = {
  schemas: {
    CreateInvoiceRequest: {
      type: 'object',
      required: ['customer_name', 'customer_address', 'items'],
      properties: {
        customer_name: {
          type: 'string',
          minLength: 1,
          maxLength: 100,
          description: 'Name of the customer',
          example: 'John Doe',
        },
        customer_address: {
          type: 'string',
          minLength: 1,
          maxLength: 500,
          description: 'Customer\'s billing address',
          example: '123 Main St, Anytown, ST 12345',
        },
        items: {
          type: 'array',
          minItems: 1,
          description: 'List of invoice items',
          items: {
            $ref: '#/components/schemas/CreateInvoiceItem',
          },
        },
      },
    },
    CreateInvoiceItem: {
      type: 'object',
      required: ['product_code', 'description', 'price', 'quantity'],
      properties: {
        product_code: {
          type: 'string',
          minLength: 1,
          maxLength: 50,
          description: 'Product or service code',
          example: 'PROD-001',
        },
        description: {
          type: 'string',
          minLength: 1,
          maxLength: 255,
          description: 'Description of the product or service',
          example: 'Premium Widget with extended warranty',
        },
        price: {
          type: 'number',
          minimum: 0.01,
          description: 'Price per unit',
          example: 29.99,
        },
        quantity: {
          type: 'integer',
          minimum: 1,
          description: 'Quantity of items',
          example: 2,
        },
      },
    },
    Invoice: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Unique invoice identifier',
          example: 'inv_123456789',
        },
        invoice_number: {
          type: 'string',
          description: 'Human-readable invoice number',
          example: 'INV-202409-0001',
        },
        date: {
          type: 'string',
          format: 'date-time',
          description: 'Invoice creation date',
          example: '2024-09-27T10:30:00Z',
        },
        customer_name: {
          type: 'string',
          description: 'Name of the customer',
          example: 'John Doe',
        },
        customer_address: {
          type: 'string',
          description: 'Customer\'s billing address',
          example: '123 Main St, Anytown, ST 12345',
        },
        subtotal: {
          type: 'number',
          description: 'Subtotal before taxes and discounts',
          example: 59.98,
        },
        total: {
          type: 'number',
          description: 'Total amount including taxes and discounts',
          example: 59.98,
        },
        created_at: {
          type: 'string',
          format: 'date-time',
          description: 'Timestamp when invoice was created',
          example: '2024-09-27T10:30:00Z',
        },
        updated_at: {
          type: 'string',
          format: 'date-time',
          description: 'Timestamp when invoice was last updated',
          example: '2024-09-27T10:30:00Z',
        },
        items: {
          type: 'array',
          description: 'List of invoice items',
          items: {
            $ref: '#/components/schemas/InvoiceItem',
          },
        },
      },
    },
    InvoiceItem: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Unique item identifier',
          example: 'item_123456789',
        },
        product_code: {
          type: 'string',
          description: 'Product or service code',
          example: 'PROD-001',
        },
        description: {
          type: 'string',
          description: 'Description of the product or service',
          example: 'Premium Widget with extended warranty',
        },
        price: {
          type: 'number',
          description: 'Price per unit',
          example: 29.99,
        },
        quantity: {
          type: 'integer',
          description: 'Quantity of items',
          example: 2,
        },
        total: {
          type: 'number',
          description: 'Total amount for this line item (price × quantity)',
          example: 59.98,
        },
      },
    },
    Error: {
      type: 'object',
      properties: {
        success: {
          type: 'boolean',
          example: false,
        },
        message: {
          type: 'string',
          description: 'Error message',
          example: 'Validation failed',
        },
        statusCode: {
          type: 'integer',
          description: 'HTTP status code',
          example: 400,
        },
      },
    },
  },
};

const swaggerUiOptions = {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'HASIP User Service API Documentation',
};

export const setupSwagger = (app: Express): void => {
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(loadedSpecs, swaggerUiOptions)
  );
};

export { loadedSpecs as specs, swaggerUi, swaggerUiOptions };
