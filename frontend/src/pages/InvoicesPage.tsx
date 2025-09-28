import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { invoiceService } from "../services/invoiceService";
import DataTable from "../components/DataTable";
import type { Invoice } from "../interfaces/invoice.interface";
import type { DataTableColumn } from "../interfaces/datatable.interface";

const InvoicesPage = () => {
  const navigate = useNavigate();
  
  const {
    data: response,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["invoices"],
    queryFn: () => invoiceService.getInvoices(),
  });

  const columns: DataTableColumn<Invoice>[] = [
    {
      key: "invoice_number",
      header: "Invoice Number",
      width: "w-32",
      render: (value) => (
        <div className="badge badge-primary badge-outline font-medium">{value}</div>
      ),
    },
    {
      key: "customer_name",
      header: "Customer",
      width: "w-48",
      render: (value) => (
        <div className="font-medium text-gray-700">{value}</div>
      ),
    },
    {
      key: "date",
      header: "Date",
      width: "w-32",
      render: (value) => (
        <div className="text-gray-600">{new Date(value).toLocaleDateString()}</div>
      ),
    },
    {
      key: "total",
      header: "Total",
      width: "w-24",
      render: (value) => (
        <div className="badge badge-success badge-lg font-mono">${value.toFixed(2)}</div>
      ),
    },
  ];

  // Show toast error when there's an error
  if (error) {
    toast.error(`Failed to load invoices: ${error.message}`);
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg text-gray-600">Loading invoices...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 shadow-md flex items-center space-x-4 max-w-md w-full">
          <svg
            className="w-8 h-8 text-red-400 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" strokeWidth="2" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4m0 4h.01"
            />
          </svg>
          <div>
            <div className="text-lg font-semibold text-red-700 mb-1">
              Error loading invoices
            </div>
            <div className="text-sm text-red-600">
              {(error as Error).message}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const invoices = response?.data || [];

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
        <Link
          to="/invoices/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Create New Invoice
        </Link>
      </div>

      <DataTable
        data={invoices}
        columns={columns}
        loading={isLoading}
        emptyMessage="No invoices found. Create your first invoice to get started!"
        onRowClick={(invoice) => navigate(`/invoices/${invoice.id}`)}
        className="mt-6"
      />
    </div>
  );
};

export default InvoicesPage;
