import { apiService } from "./api";
import type {
  Invoice,
  CreateInvoiceRequest,
  InvoicesResponse,
} from "../interfaces/invoice.interface";

class InvoiceService {
  async getInvoices(params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<InvoicesResponse> {
    const searchParams = new URLSearchParams();

    if (params?.page) searchParams.append("page", params.page.toString());
    if (params?.limit) searchParams.append("limit", params.limit.toString());
    if (params?.status) searchParams.append("status", params.status);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `/invoices?${queryString}` : "/invoices";

    return apiService.get<InvoicesResponse>(endpoint);
  }

  async getInvoiceById(id: string): Promise<Invoice> {
    return apiService.get<Invoice>(`/invoices/${id}`);
  }

  async createInvoice(invoiceData: CreateInvoiceRequest): Promise<Invoice> {
    return apiService.post<Invoice>("/invoices", invoiceData);
  }

  async updateInvoice(
    id: string,
    invoiceData: Partial<Invoice>
  ): Promise<Invoice> {
    return apiService.put<Invoice>(`/invoices/${id}`, invoiceData);
  }

  async deleteInvoice(id: string): Promise<void> {
    return apiService.delete<void>(`/invoices/${id}`);
  }
}

export const invoiceService = new InvoiceService();
