'use client'

type Column = {
  key: string
  label: string
  render?: (value: any, row: any) => React.ReactNode
}

type DataTableProps = {
  columns: Column[]
  data: any[]
  emptyMessage?: string
}

export default function DataTable({ columns, data, emptyMessage = 'No data found' }: DataTableProps) {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl border p-12 text-center text-gray-400">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="text-left px-4 py-3 font-medium text-gray-600">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {data.map((row, i) => (
              <tr key={row.id || i} className="hover:bg-gray-50 transition">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}