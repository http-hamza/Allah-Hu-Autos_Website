'use client'

import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCartStore } from '@/stores/cart-store'
import type { CartItem as CartItemType } from '@/stores/cart-store'
import { formatPrice } from '@/lib/utils'

type CartItemProps = {
  item: CartItemType
  compact?: boolean // true for drawer, false for full cart page
}

export default function CartItem({ item, compact = true }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()

  return (
    <div className="flex gap-3 bg-white rounded-lg border p-3">
      {/* Image */}
      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xl">🚗</div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{item.productName}</p>
        <p className="text-xs text-gray-500">{item.variantName}</p>
        <p className="text-sm font-bold text-green-700 mt-1">{formatPrice(item.price)}</p>

        {item.installRequested && (
          <p className="text-xs text-blue-600">🔧 +{formatPrice(item.installCharge)}</p>
        )}

        {/* Quantity */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
            className="w-6 h-6 border rounded flex items-center justify-center hover:bg-gray-50"
          >
            <Minus size={12} />
          </button>
          <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
            className="w-6 h-6 border rounded flex items-center justify-center hover:bg-gray-50"
          >
            <Plus size={12} />
          </button>
          <button
            onClick={() => removeItem(item.variantId)}
            className="ml-auto text-red-400 hover:text-red-600"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}