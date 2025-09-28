export interface InvoiceItem {
  id?: string;
  product_code: string;
  description: string;
  quantity: number;
  price: number;
  total_price?: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  customer_name: string;
  customer_address: string;
  date: string;
  subtotal: number;
  total: number;
  items?: InvoiceItem[];
  created_at: string;
  updated_at: string;
}

export interface CreateInvoiceRequest {
  customer_name: string;
  customer_address: string;
  items: Omit<InvoiceItem, "id" | "total_price">[];
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  data: T;
  message: string;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface InvoicesResponse extends ApiResponse<Invoice[]> {}
