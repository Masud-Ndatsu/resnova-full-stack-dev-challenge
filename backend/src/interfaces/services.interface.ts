import {
  CreateInvoiceDto,
  UpdateInvoiceDto,
  InvoiceResponse,
  InvoiceFilter,
  PaginationOptions,
  PaginatedInvoiceResponse,
} from '@models/index';

// Interface Segregation Principle: Separate read and write operations
export interface IGetInvoiceService {
  getById(id: string): Promise<InvoiceResponse>;
  getByInvoiceNumber(invoiceNumber: string): Promise<InvoiceResponse>;
  getAll(
    filter?: InvoiceFilter,
    pagination?: PaginationOptions
  ): Promise<PaginatedInvoiceResponse>;
}

export interface IInvoiceCreationService {
  create(data: CreateInvoiceDto): Promise<InvoiceResponse>;
  update(id: string, data: UpdateInvoiceDto): Promise<InvoiceResponse>;
  delete(id: string): Promise<void>;
}

export interface IInvoiceCalculatorService {
  calculateItemTotal(price: number, quantity: number): number;
  calculateInvoiceSubtotal(
    items: { price: number; quantity: number }[]
  ): number;
  calculateInvoiceTotal(
    subtotal: number,
    taxRate?: number,
    discount?: number
  ): number;
}
