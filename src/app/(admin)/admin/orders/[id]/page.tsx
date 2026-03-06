import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { formatPrice, formatDateTime } from '@/lib/utils'
import { ORDER_STATUSES, FULFILLMENT_TYPES } from '@/lib/constants'

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const { data: order } = await supabase
    .from('orders')
    .select('*, items:order_items(*), branch:branches(name, city)')
    .eq('id', params.id)
    .single()

  if (!order) notFound()

  const statusInfo = ORDER_STATUSES[order.status as keyof typeof ORDER_STATUSES]

  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Order: {order.order_number}</h1>
        <span className={`px-3 py-1 rounded-full text-sm ${statusInfo?.color || 'bg-gray-100'}`}>
          {statusInfo?.label || order.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border p-4 text-sm space-y-2">
          <h3 className="font-semibold">Customer Info</h3>
          <p><span className="text-gray-500">Name:</span> {order.shipping_name}</p>
          <p><span className="text-gray-500">Phone:</span> {order.shipping_phone}</p>
          <p><span className="text-gray-500">Address:</span> {order.shipping_address}</p>
          <p><span className="text-gray-500">City:</span> {order.shipping_city}</p>
        </div>
        <div className="bg-white rounded-xl border p-4 text-sm space-y-2">
          <h3 className="font-semibold">Order Info</h3>
          <p><span className="text-gray-500">Date:</span> {formatDateTime(order.placed_at)}</p>
          <p><span className="text-gray-500">Branch:</span> {order.branch?.name}</p>
          <p><span className="text-gray-500">Fulfillment:</span> {order.fulfillment.replace(/_/g, ' ')}</p>
          <p><span className="text-gray-500">Payment:</span> {order.payment_method.toUpperCase()} ({order.payment_status})</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-4 mb-6">
        <h3 className="font-semibold mb-3">Items</h3>
        <div className="space-y-2">
          {order.items?.map((item: any) => (
            <div key={item.id} className="flex justify-between text-sm border-b pb-2">
              <div>
                <p className="font-medium">{item.product_name}</p>
                {item.variant_name && <p className="text-gray-500 text-xs">{item.variant_name}</p>}
                <p className="text-gray-400 text-xs">Qty: {item.quantity} × {formatPrice(Number(item.unit_price))}</p>
                {item.install_requested && (
                  <p className="text-blue-600 text-xs">🔧 Installation ({item.install_type}): {formatPrice(Number(item.install_charge))}</p>
                )}
              </div>
              <p className="font-medium">{formatPrice(Number(item.line_total))}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(Number(order.subtotal))}</span></div>
          {Number(order.install_total) > 0 && <div className="flex justify-between text-blue-600"><span>Installation</span><span>{formatPrice(Number(order.install_total))}</span></div>}
          <div className="flex justify-between"><span>Delivery</span><span>{Number(order.delivery_fee) === 0 ? 'FREE' : formatPrice(Number(order.delivery_fee))}</span></div>
          <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>Total</span><span className="text-green-700">{formatPrice(Number(order.grand_total))}</span></div>
        </div>
      </div>

      {order.notes && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm">
          <p className="font-semibold mb-1">Customer Notes:</p>
          <p>{order.notes}</p>
        </div>
      )}
    </div>
  )
}