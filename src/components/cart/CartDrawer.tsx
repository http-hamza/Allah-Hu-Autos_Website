'use client'

import { useState } from 'react'
import { ShoppingCart, X } from 'lucide-react'
import { useCartStore } from '@/stores/cart-store'
import CartItem from './CartItem'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'

export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false)
  const { items, getSubtotal, getItemCount } = useCartStore()

  return (
    <>
      {/* Cart button (shown in header) */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative flex items-center gap-1 text-gray-700 hover:text-green-700"
      >
        <ShoppingCart size={22} />
        <span className="hidden md:inline text-sm">Cart</span>
        {getItemCount() > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {getItemCount()}
          </span>
        )}
      </button>

      {/* Drawer overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dark background */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer panel */}
          <div className="relative w-full max-w-md bg-white h-full shadow-xl flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-bold text-lg">Cart ({getItemCount()})</h2>
              <button onClick={() => setIsOpen(false)}>
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <ShoppingCart size={48} className="mx-auto mb-3" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                items.map((item) => (
                  <CartItem key={item.variantId} item={item} />
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t p-4 space-y-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Subtotal</span>
                  <span className="text-green-700">{formatPrice(getSubtotal())}</span>
                </div>
                <Link
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  className="block w-full bg-green-700 hover:bg-green-800 text-white text-center py-3 rounded-xl font-semibold"
                >
                  View Cart & Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}