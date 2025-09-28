import { InvoiceCreationService } from "../../src/services/invoice.creation.service";
import { InvoiceCalculatorService } from "../../src/services/invoice.calculator.service";
import { IInvoiceRepository } from "../../src/interfaces/repositories.interface";
import { CreateInvoiceDto } from "../../src/models/invoice.model";

describe("InvoiceCreationService", () => {
  let invoiceCreationService: InvoiceCreationService;
  let mockInvoiceRepository: jest.Mocked<IInvoiceRepository>;
  let mockCalculatorService: jest.Mocked<InvoiceCalculatorService>;

  beforeEach(() => {
    // Mock the repository
    mockInvoiceRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn().mockResolvedValue(0),
      exists: jest.fn(),
    } as any;

    // Mock the calculator service
    mockCalculatorService = {
      calculateItemTotal: jest.fn(),
      calculateInvoiceSubtotal: jest.fn(),
      calculateInvoiceTotal: jest.fn(),
    } as jest.Mocked<InvoiceCalculatorService>;

    // Create service instance with mocked dependencies
    invoiceCreationService = new InvoiceCreationService(
      mockInvoiceRepository,
      mockCalculatorService
    );
  });

  describe("createInvoice", () => {
    it("should create an invoice with calculated totals", async () => {
      // Arrange
      const createInvoiceDTO: CreateInvoiceDto = {
        customer_name: "John Doe",
        customer_address: "123 Main St",
        items: [
          {
            product_code: "PROD001",
            description: "Test Product",
            quantity: 2,
            price: 10.5,
          },
        ],
      };

      const calculatedTotals = {
        subtotal: 21.0,
        total: 21.0,
      };

      const createdInvoice = {
        id: "1",
        invoice_number: "INV-001",
        customer_name: "John Doe",
        customer_address: "123 Main St",
        date: new Date().toISOString(),
        subtotal: 21.0,
        total: 21.0,
        items: createInvoiceDTO.items,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      mockCalculatorService.calculateItemTotal.mockReturnValue(21.0);
      mockCalculatorService.calculateInvoiceSubtotal.mockReturnValue(21.0);
      mockCalculatorService.calculateInvoiceTotal.mockReturnValue(21.0);
      mockInvoiceRepository.create.mockResolvedValue(createdInvoice);

      // Act
      const result = await invoiceCreationService.create(createInvoiceDTO);

      // Assert
      expect(mockCalculatorService.calculateItemTotal).toHaveBeenCalledWith(10.5, 2);
      expect(mockCalculatorService.calculateInvoiceSubtotal).toHaveBeenCalledWith(createInvoiceDTO.items);
      expect(mockCalculatorService.calculateInvoiceTotal).toHaveBeenCalledWith(21.0);
      expect(mockInvoiceRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          customer_name: createInvoiceDTO.customer_name,
          customer_address: createInvoiceDTO.customer_address,
          invoice_number: expect.stringMatching(/^INV-\d{6}-\d{4}$/),
          subtotal: 21.0,
          total: 21.0,
          items: {
            create: expect.arrayContaining([
              expect.objectContaining({
                product_code: "PROD001",
                description: "Test Product",
                price: 10.5,
                quantity: 2,
                total: 21.0,
              }),
            ]),
          },
        })
      );
      expect(result).toEqual(createdInvoice);
    });

    it("should throw error for missing items", async () => {
      // Arrange
      const createInvoiceDTO: CreateInvoiceDto = {
        customer_name: "John Doe",
        customer_address: "123 Main St",
        items: undefined as any,
      };

      // Act & Assert
      await expect(
        invoiceCreationService.create(createInvoiceDTO)
      ).rejects.toThrow("Invoice must have at least one item");
    });
  });
});
