import { IInvoiceCalculatorService } from "@interfaces/index";

export class InvoiceCalculatorService implements IInvoiceCalculatorService {
  calculateItemTotal(price: number, quantity: number): number {
    return price * quantity;
  }

  calculateInvoiceSubtotal(
    items: { price: number; quantity: number }[]
  ): number {
    return items.reduce(
      (sum, item) => sum + this.calculateItemTotal(item.price, item.quantity),
      0
    );
  }

  calculateInvoiceTotal(
    subtotal: number,
    taxRate?: number,
    discount?: number
  ): number {
    let total = subtotal;

    // Apply discount first
    if (discount && discount > 0) {
      total = total - total * (discount / 100);
    }

    // Apply tax after discount
    if (taxRate && taxRate > 0) {
      total = total + total * (taxRate / 100);
    }

    return Math.round(total * 100) / 100; // Round to 2 decimal places
  }
}

export const invoiceCalculatorService = new InvoiceCalculatorService();
