'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { formatPrice, formatDate } from '@/lib/utils'
import { ORDER_STATUSES } from '@/lib/constants'

export default function MyOrdersPage() {
  const supabase = createClient()
  const router = useRouter()
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const { data } = await supabase
        .from('orders')
        .select('*, items:order_items(count)')
        .eq('user_id', user.id)
        .order('placed_at', { ascending: false })

      setOrders(data || [])
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">📦 My Orders</h1>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 bg-white border rounded-xl">
          <p className="text-gray-400 mb-4">You haven&apos;t placed any orders yet</p>
          <Link href="/products" className="text-green-700 hover:underline">Start Shopping →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order: any) => {
            const statusInfo = ORDER_STATUSES[order.status as keyof typeof ORDER_STATUSES]
            return (
              <div key={order.id} className="bg-white border rounded-xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold">{order.order_number}</p>
                    <p className="text-xs text-gray-500">{formatDate(order.placed_at)}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusInfo?.color || 'bg-gray-100'}`}>
                    {statusInfo?.label || order.status}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500">
                    {order.shipping_city} • {order.fulfillment.replace(/_/g, ' ')}
                  </p>
                  <p className="font-bold text-green-700">{formatPrice(Number(order.grand_total))}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}