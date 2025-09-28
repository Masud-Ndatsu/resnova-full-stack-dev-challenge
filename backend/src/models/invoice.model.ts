import { Invoice } from "generated/prisma";

export interface CreateInvoiceItemDto {
  product_code: string;
  description: string;
  price: number;
  quantity: number;
}

export interface CreateInvoiceDto {
  customer_name: string;
  customer_address: string;
  items: CreateInvoiceItemDto[];
}

export interface InvoiceItemResponse {
  id: string;
  product_code: string;
  description: string;
  price: number;
  quantity: number;
  total: number;
}

export interface InvoiceResponse {
  id: string;
  invoice_number: string;
  date: Date;
  customer_name: string;
  customer_address: string;
  subtotal: number;
  total: number;
  created_at: Date;
  updated_at: Date;
  items: InvoiceItemResponse[];
}

export interface UpdateInvoiceDto {
  customer_name?: string;
  customer_address?: string;
  items?: CreateInvoiceItemDto[];
}

export interface InvoiceFilter {
  customer_name?: string;
  date_from?: Date;
  date_to?: Date;
  min_total?: number;
  max_total?: number;
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginatedInvoiceResponse {
  invoices: Invoice[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface InvoiceListResponse {
  invoices: InvoiceResponse[];
}
