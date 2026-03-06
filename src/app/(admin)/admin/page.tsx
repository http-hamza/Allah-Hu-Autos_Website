import { createClient } from '@/lib/supabase/server'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch stats
  const { count: totalOrders } = await supabase.from('orders').select('*', { count: 'exact', head: true })
  const { count: pendingOrders } = await supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending')
  const { count: totalProducts } = await supabase.from('products').select('*', { count: 'exact', head: true })
  const { count: totalCustomers } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer')

  // Low stock items
  const { data: lowStock } = await supabase
    .from('inventory')
    .select(`
      quantity,
      low_stock_threshold,
      variant:product_variants(sku, name, product:products(name)),
      branch:branches(name)
    `)
    .lt('quantity', 5)
    .limit(10)

  // Recent orders
  const { data: recentOrders } = await supabase
    .from('orders')
    .select('order_number, status, grand_total, placed_at, shipping_name, shipping_city')
    .order('placed_at', { ascending: false })
    .limit(5)

  const stats = [
    { label: 'Total Orders', value: totalOrders || 0, color: 'bg-blue-100 text-blue-800' },
    { label: 'Pending Orders', value: pendingOrders || 0, color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Total Products', value: totalProducts || 0, color: 'bg-green-100 text-green-800' },
    { label: 'Total Customers', value: totalCustomers || 0, color: 'bg-purple-100 text-purple-800' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border p-6">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-3xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders?.map((order) => (
              <div key={order.order_number} className="flex justify-between items-center text-sm border-b pb-2">
                <div>
                  <p className="font-medium">{order.order_number}</p>
                  <p className="text-gray-500">{order.shipping_name} — {order.shipping_city}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">Rs {Number(order.grand_total).toLocaleString()}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    order.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low stock alerts */}
        <div className="bg-white rounded-xl border p-6">
          <h2 className="font-semibold mb-4">⚠️ Low Stock Alerts</h2>
          <div className="space-y-3">
            {lowStock?.map((item: any, i: number) => (
              <div key={i} className="flex justify-between items-center text-sm border-b pb-2">
                <div>
                  <p className="font-medium">{item.variant?.product?.name}</p>
                  <p className="text-gray-500">{item.variant?.name} — {item.branch?.name}</p>
                </div>
                <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full">
                  {item.quantity} left
                </span>
              </div>
            ))}
            {(!lowStock || lowStock.length === 0) && (
              <p className="text-gray-400 text-sm">✅ All items well stocked</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}