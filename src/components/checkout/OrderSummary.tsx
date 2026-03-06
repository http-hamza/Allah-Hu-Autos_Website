'use client'

import { useCartStore } from '@/stores/cart-store'
import { formatPrice } from '@/lib/utils'
import { FREE_DELIVERY_THRESHOLD, DELIVERY_FEE } from '@/lib/constants'

export default function OrderSummary() {
  const { items, getSubtotal, getInstallTotal } = useCartStore()

  const subtotal = getSubtotal()
  const installTotal = getInstallTotal()
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const grandTotal = subtotal + installTotal + deliveryFee

  return (
    <div className="bg-gray-50 rounded-xl p-6">
      <h2 className="font-semibold text-lg mb-4">Order Summary</h2>

      {/* Items */}
      <div className="space-y-2 mb-4">
        {items.map((item) => (
          <div key={item.variantId} className="flex justify-between text-sm">
            <span className="text-gray-600 flex-1 truncate pr-2">
              {item.productName} × {item.quantity}
            </span>
            <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>

      <hr className="my-3" />

      {/* Totals */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        {installTotal > 0 && (
          <div className="flex justify-between text-blue-600">
            <span>🔧 Installation</span>
            <span>{formatPrice(installTotal)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span className="text-gray-500">Delivery</span>
          <span>{deliveryFee === 0 ? 'FREE ✨' : formatPrice(deliveryFee)}</span>
        </div>

        {deliveryFee > 0 && (
          <p className="text-xs text-gray-400">
            Free delivery on orders above {formatPrice(FREE_DELIVERY_THRESHOLD)}
          </p>
        )}

        <hr />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-green-700">{formatPrice(grandTotal)}</span>
        </div>
      </div>

      {/* COD badge */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4 text-sm text-center">
        💰 <strong>Cash on Delivery</strong> — Pay when you receive
      </div>
    </div>
  )
}