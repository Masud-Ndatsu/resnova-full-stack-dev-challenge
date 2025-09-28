import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { invoiceService } from "../services/invoiceService";
import type {
  CreateInvoiceRequest,
  InvoiceItem,
} from "../interfaces/invoice.interface";

const CreateInvoicePage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<Omit<CreateInvoiceRequest, "items">>(
    {
      customer_name: "",
      customer_address: "",
    }
  );

  const [newItem, setNewItem] = useState<
    Omit<InvoiceItem, "id" | "total_price">
  >({
    product_code: "",
    description: "",
    quantity: 1,
    price: 0,
  });

  const [items, setItems] = useState<Omit<InvoiceItem, "id" | "total_price">[]>(
    []
  );

  // Calculate subtotal and total
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );
  const taxRate = 0; // You can add a tax input if needed
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  const createInvoiceMutation = useMutation({
    mutationFn: (data: CreateInvoiceRequest) =>
      invoiceService.createInvoice(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
      toast.success("Invoice created successfully!");
      navigate("/invoices");
    },
    onError: (error: Error) => {
      toast.error(`Failed to create invoice: ${error.message}`);
    },
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "tax_rate" ? parseFloat(value) || 0 : value,
    }));
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.customer_name.trim()) {
      toast.error("Customer name is required");
      return;
    }

    if (!formData.customer_address.trim()) {
      toast.error("Customer address is required");
      return;
    }

    const validItems = items.filter(
      (item) =>
        item.product_code.trim() !== "" &&
        item.description.trim() !== "" &&
        item.quantity > 0 &&
        item.price > 0
    );

    if (validItems.length === 0) {
      toast.error("At least one valid item is required");
      return;
    }

    const invoiceData: CreateInvoiceRequest = {
      ...formData,
      items: validItems,
    };

    createInvoiceMutation.mutate(invoiceData);
  };

  return (
    <div className="px-4 py-6 sm:px-0 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-600">Create Invoice</h1>
        <p className="mt-2 text-gray-600">
          Fill in the details below to create a new invoice.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Information */}
        <div className="card bg-white shadow-xl">
          <div className="card-body text-gray-600">
            <div className="md:grid md:grid-cols-3 md:gap-6">
              <div className="md:col-span-1">
                <h3 className="card-title text-lg">Customer Information</h3>
                <p className="text-sm mt-1">
                  Details about the customer for this invoice.
                </p>
              </div>
              <div className="mt-5 md:mt-0 md:col-span-2">
                <div className="grid grid-cols-6 gap-6">
                  <div className="col-span-6 sm:col-span-3">
                    <div className="form-control w-full">
                      <label className="label" htmlFor="customer_name">
                        <span className="font-medium">Customer Name *</span>
                      </label>
                      <input
                        type="text"
                        name="customer_name"
                        id="customer_name"
                        required
                        value={formData.customer_name || ""}
                        onChange={handleInputChange}
                        className="input input-bordered w-full bg-white text-gray-700 border-gray-300"
                        placeholder="Enter customer name"
                      />
                    </div>
                  </div>

                  <div className="col-span-6">
                    <div className="form-control w-full">
                      <label className="label" htmlFor="customer_address">
                        <span className="font-medium">Customer Address *</span>
                      </label>
                      <textarea
                        name="customer_address"
                        id="customer_address"
                        rows={3}
                        value={formData.customer_address || ""}
                        onChange={handleInputChange}
                        className="textarea textarea-bordered w-full bg-white text-gray-700 border-gray-300"
                        placeholder="Enter customer address"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice Items */}
        <div className="card bg-white shadow-xl">
          <div className="card-body text-gray-600">
            <div className="mb-4">
              <h3 className="card-title text-lg">Product Details</h3>
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
              <table className="table w-full">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-200">
                    <th className="font-semibold text-gray-700 text-left">
                      Product Code
                    </th>
                    <th className="font-semibold text-gray-700 text-left">
                      Description
                    </th>
                    <th className="font-semibold text-gray-700 text-right">
                      Price per Unit
                    </th>
                    <th className="font-semibold text-gray-700 text-right">
                      Quantity
                    </th>
                    <th className="font-semibold text-gray-700 text-right">
                      Line Total
                    </th>
                    <th className="font-semibold text-gray-700 text-center w-20">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-100 hover:bg-gray-50/30"
                    >
                      <td className="text-gray-700">{item.product_code}</td>
                      <td className="text-gray-700">{item.description}</td>
                      <td className="text-right text-gray-700">
                        ${item.price.toFixed(2)}
                      </td>
                      <td className="text-right text-gray-700">
                        {item.quantity}
                      </td>
                      <td className="text-right font-medium text-gray-800">
                        ${(item.quantity * item.price).toFixed(2)}
                      </td>
                      <td className="text-center">
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          disabled={items.length === 1}
                          className="btn btn-xs btn-error"
                          title="Remove item"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add Product Form */}
            <div className="bg-gray-50/30 rounded-lg p-4 mt-6">
              <h4 className="font-medium text-gray-700 mb-4">
                Add New Product
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-medium text-gray-700">
                      Product Code *
                    </span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full bg-white text-gray-700 border-gray-300"
                    value={newItem.product_code || ""}
                    onChange={(e) =>
                      setNewItem({ ...newItem, product_code: e.target.value })
                    }
                    placeholder="Enter product code"
                  />
                </div>
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-medium text-gray-700">
                      Description *
                    </span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full bg-white text-gray-700 border-gray-300"
                    value={newItem.description || ""}
                    onChange={(e) =>
                      setNewItem({ ...newItem, description: e.target.value })
                    }
                    placeholder="Enter product description"
                  />
                </div>
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-medium text-gray-700">
                      Price per Unit *
                    </span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="input input-bordered w-full bg-white text-gray-700 border-gray-300"
                    value={newItem.price || 0}
                    onChange={(e) =>
                      setNewItem({
                        ...newItem,
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    placeholder="0.00"
                  />
                </div>
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-medium text-gray-700">
                      Quantity *
                    </span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    className="input input-bordered w-full bg-white text-gray-700 border-gray-300"
                    value={newItem.quantity || 1}
                    onChange={(e) =>
                      setNewItem({
                        ...newItem,
                        quantity: parseInt(e.target.value) || 1,
                      })
                    }
                    placeholder="1"
                  />
                </div>
                <div className="form-control w-full">
                  <label className="label lg:hidden">
                    <span className="label-text font-medium text-gray-700">
                      Action
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        newItem.product_code.trim() &&
                        newItem.description.trim() &&
                        newItem.quantity > 0 &&
                        newItem.price > 0
                      ) {
                        setItems((prev) => [...prev, newItem]);
                        setNewItem({
                          product_code: "",
                          description: "",
                          quantity: 1,
                          price: 0,
                        });
                        toast.success("Product added successfully!");
                      } else {
                        toast.error(
                          "Please fill in all required fields with valid values"
                        );
                      }
                    }}
                    className="btn btn-primary w-full"
                    disabled={
                      !newItem.product_code.trim() ||
                      !newItem.description.trim() ||
                      newItem.quantity <= 0 ||
                      newItem.price <= 0
                    }
                  >
                    + Add Product
                  </button>
                </div>
              </div>
            </div>

            {/* Invoice Summary */}
            <div className="flex flex-col items-end mt-8">
              <div className="w-full md:w-80 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Subtotal:</span>
                  <span className="text-sm font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Tax (0%):</span>
                  <span className="text-sm font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-base font-semibold">Total:</span>
                  <span className="text-base font-bold">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/invoices")}
            className="btn btn-ghost"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createInvoiceMutation.isPending}
            className="btn btn-primary"
          >
            {createInvoiceMutation.isPending && (
              <span className="loading loading-spinner loading-sm"></span>
            )}
            {createInvoiceMutation.isPending ? "Creating..." : "Create Invoice"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateInvoicePage;
