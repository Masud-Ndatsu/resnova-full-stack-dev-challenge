import { Request, Response, NextFunction } from 'express';
import { SuccessResponse } from '@utils/response';
import {
  CreateInvoiceDto,
  InvoiceFilter,
  PaginationOptions,
} from '@models/index';
import {
  IGetInvoiceService,
  IInvoiceCreationService,
} from '@interfaces/services.interface';

export class InvoiceController {
  constructor(
    private readonly invoiceCreationService: IInvoiceCreationService,
    private readonly invoiceGetService: IGetInvoiceService
  ) {}
  async createInvoice(req: Request, res: Response, next: NextFunction) {
    try {
      const invoiceData: CreateInvoiceDto = req.body;
      const invoice = await this.invoiceCreationService.create(invoiceData);

      SuccessResponse(res, invoice, 'Invoice created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllInvoices(req: Request, res: Response, next: NextFunction) {
    try {
      // Use validated query values from middleware or fallback to req.query
      const queryData = (req as any).validatedQuery || req.query;
      
      const filter: InvoiceFilter = {
        customer_name: queryData.customer_name as string,
        date_from: queryData.date_from
          ? new Date(queryData.date_from as string)
          : undefined,
        date_to: queryData.date_to
          ? new Date(queryData.date_to as string)
          : undefined,
        min_total: queryData.min_total
          ? Number(queryData.min_total)
          : undefined,
        max_total: queryData.max_total
          ? Number(queryData.max_total)
          : undefined,
      };

      const pagination: PaginationOptions = {
        page: Number(queryData.page) || 1,
        limit: Number(queryData.limit) || 10,
      };

      const result = await this.invoiceGetService.getAll(filter, pagination);

      SuccessResponse(
        res,
        result.invoices,
        'Invoices retrieved successfully',
        200,
        {
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.total_pages,
          hasNextPage: result.page < result.total_pages,
          hasPrevPage: result.page > 1,
        }
      );
    } catch (error) {
      next(error);
    }
  }
}
