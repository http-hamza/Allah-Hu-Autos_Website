import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Package, Phone, ArrowRight } from 'lucide-react'
import { formatPrice, formatDateTime } from '@/lib/utils'
import { ORDER_STATUSES, FULFILLMENT_TYPES } from '@/lib/constants'

export default async function OrderConfirmationPage({
  params,
}: {
  params: { orderNumber: string }
}) {
  const supabase = await createClient()

  const { data: order } = await supabase
    .from('orders')
    .select(`
      *,
      items:order_items(*),
      branch:branches(name, city, phone)
    `)
    .eq('order_number', params.orderNumber)
    .single()

  if (!order) notFound()

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Success icon */}
      <div className="text-center mb-8">
        <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
        <h1 className="text-3xl font-bold text-green-800 mb-2">Order Placed! 🎉</h1>
        <p className="text-gray-500">Thank you for shopping with Allahu Auto</p>
      </div>

      {/* Order info card */}
      <div className="bg-white border rounded-xl p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm text-gray-500">Order Number</p>
            <p className="text-xl font-bold">{order.order_number}</p>
          </div>
          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
            {ORDER_STATUSES[order.status as keyof typeof ORDER_STATUSES]?.label || order.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
          <div>
            <p className="text-gray-500">Date</p>
            <p className="font-medium">{formatDateTime(order.placed_at)}</p>
          </div>
          <div>
            <p className="text-gray-500">Payment</p>
            <p className="font-medium">💰 Cash on Delivery</p>
          </div>
          <div>
            <p className="text-gray-500">Delivery To</p>
            <p className="font-medium">{order.shipping_name}</p>
            <p className="text-gray-500">{order.shipping_address}, {order.shipping_city}</p>
          </div>
          <div>
            <p className="text-gray-500">Branch</p>
            <p className="font-medium">{order.branch?.name}</p>
          </div>
        </div>

        <hr className="my-4" />

        {/* Order items */}
        <h3 className="font-semibold mb-3">Items Ordered</h3>
        <div className="space-y-2">
          {order.items?.map((item: any) => (
            <div key={item.id} className="flex justify-between text-sm">
              <div>
                <span>{item.product_name}</span>
                {item.variant_name && (
                  <span className="text-gray-500"> — {item.variant_name}</span>
                )}
                <span className="text-gray-400"> × {item.quantity}</span>
                {item.install_requested && (
                  <span className="text-blue-600 block text-xs">
                    🔧 Installation ({item.install_type})
                  </span>
                )}
              </div>
              <span className="font-medium">{formatPrice(Number(item.line_total))}</span>
            </div>
          ))}
        </div>

        <hr className="my-4" />

        {/* Totals */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Subtotal</span>
            <span>{formatPrice(Number(order.subtotal))}</span>
          </div>
          {Number(order.install_total) > 0 && (
            <div className="flex justify-between text-blue-600">
              <span>Installation</span>
              <span>{formatPrice(Number(order.install_total))}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-500">Delivery</span>
            <span>{Number(order.delivery_fee) === 0 ? 'FREE' : formatPrice(Number(order.delivery_fee))}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t">
            <span>Total</span>
            <span className="text-green-700">{formatPrice(Number(order.grand_total))}</span>
          </div>
        </div>
      </div>

      {/* What happens next */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
        <h3 className="font-semibold mb-3">📋 What happens next?</h3>
        <ol className="space-y-2 text-sm text-gray-700">
          <li className="flex gap-2">
            <span className="font-bold text-blue-600">1.</span>
            Our team will review and confirm your order
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-blue-600">2.</span>
            You&apos;ll receive a WhatsApp confirmation at {order.shipping_phone}
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-blue-600">3.</span>
            Order will be shipped to your address
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-blue-600">4.</span>
            Pay {formatPrice(Number(order.grand_total))} cash on delivery
          </li>
        </ol>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/account/orders"
          className="flex-1 bg-green-700 hover:bg-green-800 text-white text-center py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
        >
          <Package size={18} /> Track My Orders
        </Link>
        <Link
          href="/products"
          className="flex-1 border border-gray-300 hover:bg-gray-50 text-center py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
        >
          Continue Shopping <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}