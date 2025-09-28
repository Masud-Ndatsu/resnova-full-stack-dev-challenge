import {
  CreateInvoiceDto,
  UpdateInvoiceDto,
  InvoiceResponse,
  InvoiceFilter,
} from '@models/index';
import { Invoice } from 'generated/prisma';

export interface IBaseRepository<T, CreateData, UpdateData> {
  findById(id: string): Promise<T | null>;
  findMany(skip?: number, take?: number): Promise<T[]>;
  create(data: CreateData): Promise<T>;
  update(id: string, data: UpdateData): Promise<T>;
  delete(id: string): Promise<T>;
  count(filter?: InvoiceFilter): Promise<number>;
}

export interface IInvoiceRepository
  extends IBaseRepository<InvoiceResponse, CreateInvoiceDto, UpdateInvoiceDto> {
  findByInvoiceNumber(invoiceNumber: string): Promise<InvoiceResponse | null>;
  findAll(
    filter?: InvoiceFilter,
    skip?: number,
    limit?: number
  ): Promise<Invoice[] | null>;
  exists(id: string): Promise<boolean>;
}
