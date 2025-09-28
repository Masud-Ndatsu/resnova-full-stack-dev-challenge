import {
  IInvoiceCalculatorService,
  IInvoiceCreationService,
} from "@interfaces/services.interface";
import {
  CreateInvoiceDto,
  UpdateInvoiceDto,
  InvoiceResponse,
} from "@models/index";
import { NotFoundError, ValidationError } from "../utils/errors";
import { IInvoiceRepository } from "../interfaces";

export class InvoiceCreationService implements IInvoiceCreationService {
  constructor(
    private readonly invoiceRepository: IInvoiceRepository,
    private readonly invoiceCalculatorService: IInvoiceCalculatorService
  ) {}
  async create(data: CreateInvoiceDto): Promise<InvoiceResponse> {
    if (!data.items) {
      throw new ValidationError("Invoice must have at least one item");
    }
    // Calculate totals for items and invoice
    const itemsWithTotals = data.items.map((item) => ({
      product_code: item.product_code,
      description: item.description,
      price: item.price,
      quantity: item.quantity,
      total: this.invoiceCalculatorService.calculateItemTotal(
        item.price,
        item.quantity
      ),
    }));

    const subtotal = this.invoiceCalculatorService.calculateInvoiceSubtotal(
      data.items
    );
    const total = this.invoiceCalculatorService.calculateInvoiceTotal(subtotal);

    // Generate invoice number
    const invoiceNumber = await this.generateInvoiceNumber();

    // Prepare data for repository
    const invoiceData = {
      ...data,
      invoice_number: invoiceNumber,
      subtotal,
      total,
      items: {
        create: itemsWithTotals,
      },
    };

    const invoice = await this.invoiceRepository.create(invoiceData as any);
    return invoice as InvoiceResponse;
  }

  async update(id: string, data: UpdateInvoiceDto): Promise<InvoiceResponse> {
    // Check if invoice exists
    const exists = await this.invoiceRepository.exists(id);
    if (!exists) {
      throw new NotFoundError(`Invoice with ID ${id} not found`);
    }

    let updateData: any = { ...data };

    // If items are being updated, recalculate totals
    if (data.items) {
      const itemsWithTotals = data.items.map((item) => ({
        ...item,
        total: this.invoiceCalculatorService.calculateItemTotal(
          item.price,
          item.quantity
        ),
      }));

      const subtotal = this.invoiceCalculatorService.calculateInvoiceSubtotal(
        data.items
      );
      const total =
        this.invoiceCalculatorService.calculateInvoiceTotal(subtotal);

      updateData = {
        ...updateData,
        subtotal,
        total,
        items: {
          deleteMany: {},
          create: itemsWithTotals,
        },
      };
    }

    const invoice = await this.invoiceRepository.update(id, updateData);
    return invoice as InvoiceResponse;
  }

  async delete(id: string): Promise<void> {
    // Check if invoice exists
    const exists = await this.invoiceRepository.exists(id);
    if (!exists) {
      throw new NotFoundError(`Invoice with ID ${id} not found`);
    }

    await this.invoiceRepository.delete(id);
  }

  private async generateInvoiceNumber(): Promise<string> {
    const count = await this.invoiceRepository.count();
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return `INV-${year}${month}-${String(count + 1).padStart(4, "0")}`;
  }
}
