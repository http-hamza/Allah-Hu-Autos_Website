import { createClient } from '@/lib/supabase/server'

export default async function AdminInventoryPage() {
  const supabase = await createClient()

  const { data: inventory } = await supabase
    .from('inventory')
    .select(`
      *,
      variant:product_variants(sku, name, product:products(name)),
      branch:branches(name, city)
    `)
    .order('quantity', { ascending: true })
    .limit(100)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">📊 Inventory Management</h1>
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3">Product</th>
              <th className="text-left px-4 py-3">Variant</th>
              <th className="text-left px-4 py-3">SKU</th>
              <th className="text-left px-4 py-3">Branch</th>
              <th className="text-left px-4 py-3">Stock</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {inventory?.map((inv: any) => (
              <tr key={inv.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{inv.variant?.product?.name}</td>
                <td className="px-4 py-3 text-gray-500">{inv.variant?.name}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{inv.variant?.sku}</td>
                <td className="px-4 py-3">{inv.branch?.name}</td>
                <td className="px-4 py-3 font-bold">{inv.quantity}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    inv.quantity === 0 ? 'bg-red-100 text-red-700' :
                    inv.quantity <= inv.low_stock_threshold ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {inv.quantity === 0 ? 'Out of Stock' :
                     inv.quantity <= inv.low_stock_threshold ? 'Low Stock' : 'In Stock'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}