import type { DataTableProps } from "../interfaces/datatable.interface";

function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  emptyMessage = "No data available",
  onRowClick,
  className = "",
}: DataTableProps<T>) {
  const getValue = (row: T, key: string) => {
    return key.split(".").reduce((obj, k) => obj?.[k], row);
  };

  if (loading) {
    return (
      <div className={`bg-white shadow-sm rounded-lg border ${className}`}>
        <div className="flex justify-center items-center py-12">
          <div className="flex items-center space-x-2">
            <div className="loading loading-spinner loading-md"></div>
            <span className="text-gray-500">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className={`bg-white shadow-sm rounded-lg border ${className}`}>
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">{emptyMessage}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden ${className}`}
    >
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr className="bg-gray-50/30">
              {columns.map((column, index) => (
                <th
                  key={`header-${index}`}
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider bg-gray-50/30 ${
                    column.width ? column.width : ""
                  }`}
                  style={column.width ? { width: column.width } : undefined}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.header}</span>
                    {column.sortable && (
                      <svg
                        className="w-4 h-4 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                        />
                      </svg>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`border-b border-gray-50 ${
                  onRowClick
                    ? "hover:bg-gray-50/30 cursor-pointer transition-colors"
                    : ""
                }`}
                onClick={() => onRowClick?.(row, rowIndex)}
              >
                {columns.map((column, colIndex) => {
                  const value = getValue(row, column.key as string);
                  return (
                    <td
                      key={`cell-${rowIndex}-${colIndex}`}
                      className="px-6 py-4 whitespace-nowrap text-sm text-gray-700"
                    >
                      {column.render
                        ? column.render(value, row, rowIndex)
                        : String(value || "")}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataTable;
