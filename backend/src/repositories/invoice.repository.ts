import { Invoice, InvoiceItem } from '../generated/prisma';
import { prisma } from '../config/db';
import { IInvoiceRepository } from '../interfaces/repositories.interface';
import { InvoiceFilter } from '@models/invoice.model';

type InvoiceWithItems = Invoice & {
  items: InvoiceItem[];
};

export class InvoiceRepository implements IInvoiceRepository {
  findAll(
    filter?: InvoiceFilter,
    skip?: number,
    limit?: number
  ): Promise<Invoice[] | null> {
    return prisma.invoice.findMany({
      where: filter,
      skip,
      take: limit,
    });
  }
  exists(id: string): Promise<boolean> {
    throw new Error('Method not implemented.' + id);
  }

  async findById(id: string): Promise<InvoiceWithItems | null> {
    return prisma.invoice.findUnique({
      where: { id },
      include: { items: true },
    });
  }

  async findMany(skip = 0, take = 20): Promise<InvoiceWithItems[]> {
    return prisma.invoice.findMany({
      skip,
      take,
      include: { items: true },
      orderBy: { created_at: 'desc' },
    });
  }

  async findByInvoiceNumber(
    invoiceNumber: string
  ): Promise<InvoiceWithItems | null> {
    return prisma.invoice.findUnique({
      where: { invoice_number: invoiceNumber },
      include: { items: true },
    });
  }

  async create(data: any): Promise<InvoiceWithItems> {
    return prisma.invoice.create({
      data,
      include: { items: true },
    });
  }

  async update(id: string, data: any): Promise<InvoiceWithItems> {
    return prisma.invoice.update({
      where: { id },
      data,
      include: { items: true },
    });
  }

  async delete(id: string): Promise<InvoiceWithItems> {
    return prisma.invoice.delete({
      where: { id },
      include: { items: true },
    });
  }

  async count(filter?: InvoiceFilter): Promise<number> {
    return prisma.invoice.count({
      where: filter,
    });
  }
}

// Export singleton instance
export const invoiceRepository = new InvoiceRepository();
