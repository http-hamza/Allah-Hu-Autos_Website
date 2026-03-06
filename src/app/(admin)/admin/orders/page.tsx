import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { status?: string; page?: string }
}) {
  const supabase = await createClient()

  let query = supabase
    .from('orders')
    .select(`
      *,
      items:order_items(count)
    `, { count: 'exact' })
    .order('placed_at', { ascending: false })

  if (searchParams.status) {
    query = query.eq('status', searchParams.status)
  }

  const page = Number(searchParams.page) || 1
  const limit = 20
  query = query.range((page - 1) * limit, page * limit - 1)

  const { data: orders, count } = await query

  const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      {/* Status filter tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        <Link href="/admin/orders"
          className={`px-4 py-2 rounded-lg text-sm ${!searchParams.status ? 'bg-green-700 text-white' : 'bg-white border'}`}>
          All ({count || 0})
        </Link>
        {statuses.map(s => (
          <Link key={s} href={`/admin/orders?status=${s}`}
            className={`px-4 py-2 rounded-lg text-sm capitalize ${searchParams.status === s ? 'bg-green-700 text-white' : 'bg-white border'}`}>
            {s}
          </Link>
        ))}
      </div>

      {/* Orders table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3">Order #</th>
              <th className="text-left px-4 py-3">Customer</th>
              <th className="text-left px-4 py-3">City</th>
              <th className="text-left px-4 py-3">Total</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Fulfillment</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-left px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders?.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{order.order_number}</td>
                <td className="px-4 py-3">{order.shipping_name}</td>
                <td className="px-4 py-3">{order.shipping_city}</td>
                <td className="px-4 py-3 font-medium">Rs {Number(order.grand_total).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs capitalize ${
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    order.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs">{order.fulfillment.replace(/_/g, ' ')}</td>
                <td className="px-4 py-3 text-gray-500">{new Date(order.placed_at).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${order.id}`} className="text-green-700 hover:underline">
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}