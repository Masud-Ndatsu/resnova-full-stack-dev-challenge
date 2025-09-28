import { IInvoiceRepository } from '@interfaces/repositories.interface';
import { IGetInvoiceService } from '@interfaces/services.interface';
import {
  InvoiceResponse,
  InvoiceFilter,
  PaginationOptions,
  PaginatedInvoiceResponse,
} from '@models/index';
import { NotFoundError } from '@utils/errors';
import { Invoice } from 'generated/prisma';

export class InvoiceGetService implements IGetInvoiceService {
  constructor(private readonly invoiceRepository: IInvoiceRepository) {}
  async getById(id: string): Promise<InvoiceResponse> {
    const invoice = await this.invoiceRepository.findById(id);
    if (!invoice) {
      throw new NotFoundError(`Invoice with ID ${id} not found`);
    }
    return invoice as InvoiceResponse;
  }

  async getByInvoiceNumber(invoiceNumber: string): Promise<InvoiceResponse> {
    const invoice = await this.invoiceRepository.findByInvoiceNumber(
      invoiceNumber
    );
    if (!invoice) {
      throw new NotFoundError(`Invoice with number ${invoiceNumber} not found`);
    }
    return invoice as InvoiceResponse;
  }

  async getAll(
    filter?: InvoiceFilter,
    pagination?: PaginationOptions
  ): Promise<PaginatedInvoiceResponse> {
    const where: any = {};

    if (filter?.customer_name) {
      where.customer_name = {
        contains: filter.customer_name,
        mode: 'insensitive',
      };
    }

    if (filter?.date_from || filter?.date_to) {
      where.date = {};
      if (filter.date_from) where.date.gte = filter.date_from;
      if (filter.date_to) where.date.lte = filter.date_to;
    }

    if (filter?.min_total || filter?.max_total) {
      where.total = {};
      if (filter.min_total) where.total.gte = filter.min_total;
      if (filter.max_total) where.total.lte = filter.max_total;
    }

    const page = pagination?.page || 1;
    const limit = pagination?.limit || 10;
    const skip = (page - 1) * limit;

    const total = await this.invoiceRepository.count(where);

    const invoices = await this.invoiceRepository.findAll(where, skip, limit);

    return {
      invoices: invoices as Invoice[],
      total,
      page,
      limit,
      total_pages: Math.ceil(total / limit),
    };
  }
}
