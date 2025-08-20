import React from "react";

export interface Column<T> {
  header: string;
  accessor: keyof T;
  width?: string;
  render?: (value: any, row: T) => React.ReactNode;
}


export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  striped?: boolean;
  bordered?: boolean;
  hover?: boolean;
  responsive?: boolean;
}

export function DataTable<T extends object>({
  columns,
  data,
  striped = true,
  bordered = true,
  hover = true,
  responsive = true,
}: DataTableProps<T>) {
  return (
    <div className={responsive ? "overflow-x-auto" : ""}>
      <table
        className={`w-full border-collapse ${
          bordered ? "border border-gray-300" : ""
        }`}
      >
        <thead className="bg-red-100">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={`text-left px-4 py-2 font- text-gray-700 ${
                  col.width ?? "min-w-[100px]"
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`${
                striped && rowIndex % 2 === 0 ? "bg-gray-50" : ""
              } ${hover ? "hover:bg-gray-100 transition-colors" : ""}`}
            >
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="px-4 py-2 text-gray-700">
                  {col.render
                    ? col.render(row[col.accessor], row)
                    : (row[col.accessor] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
