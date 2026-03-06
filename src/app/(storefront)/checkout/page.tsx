'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useCartStore } from '@/stores/cart-store'

export default function CheckoutPage() {
  const supabase = createClient()
  const router = useRouter()
  const { items, getSubtotal, getInstallTotal, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [branches, setBranches] = useState<any[]>([])
  const [selectedBranch, setSelectedBranch] = useState('')

  const subtotal = getSubtotal()
  const installTotal = getInstallTotal()
  const deliveryFee = subtotal > 5000 ? 0 : 200
  const grandTotal = subtotal + installTotal + deliveryFee

  // Check if installation is needed
  const hasInstallation = items.some(i => i.installRequested)
  const fulfillment = hasInstallation
    ? (items.some(i => i.installType === 'home') ? 'home_installation' : 'delivery_with_install')
    : 'delivery_only'

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }
      setUser(user)

      const { data: branchData } = await supabase.from('branches').select('*').eq('is_active', true)
      if (branchData) {
        setBranches(branchData)
        setSelectedBranch(branchData[0]?.id || '')
      }
    }
    load()
  }, [])

  async function handlePlaceOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!user || items.length === 0) return
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    // Generate order number
    const orderNumber = `AAO-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`

    // 1. Create the order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_number: orderNumber,
        user_id: user.id,
        branch_id: selectedBranch,
        status: 'pending',
        fulfillment,
        shipping_name: formData.get('name') as string,
        shipping_phone: formData.get('phone') as string,
        shipping_address: formData.get('address') as string,
        shipping_city: formData.get('city') as string,
        subtotal,
        install_total: installTotal,
        delivery_fee: deliveryFee,
        grand_total: grandTotal,
        payment_method: 'cod',
        notes: formData.get('notes') as string,
      })
      .select()
      .single()

    if (orderError || !order) {
      alert('Error placing order: ' + orderError?.message)
      setLoading(false)
      return
    }

    // 2. Create order items
    const orderItems = items.map(item => ({
      order_id: order.id,
      variant_id: item.variantId,
      product_name: item.productName,
      variant_name: item.variantName,
      quantity: item.quantity,
      unit_price: item.price,
      line_total: item.price * item.quantity,
      install_requested: item.installRequested,
      install_charge: item.installCharge,
      install_type: item.installType,
    }))

    await supabase.from('order_items').insert(orderItems)

    // 3. Clear cart & redirect
    clearCart()
    router.push(`/order-confirmation/${order.order_number}`)
    setLoading(false)
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p>Your cart is empty.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Shipping info */}
        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Delivery Information</h2>

          <div>
            <label className="text-sm font-medium">Full Name *</label>
            <input name="name" required className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">Phone (WhatsApp) *</label>
            <input name="phone" type="tel" required className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">City *</label>
            <select name="city" required className="w-full border rounded-lg px-3 py-2 mt-1">
              <option value="Lahore">Lahore</option>
              <option value="Quetta">Quetta</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Full Address *</label>
            <textarea name="address" required rows={3} className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">Select Branch</label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            >
              {branches.map(b => (
                <option key={b.id} value={b.id}>{b.name} - {b.city}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Order Notes (optional)</label>
            <textarea name="notes" rows={2} className="w-full border rounded-lg px-3 py-2 mt-1"
              placeholder="Any special instructions..." />
          </div>
        </div>

        {/* Order summary */}
        <div>
          <div className="bg-gray-50 rounded-xl p-6 sticky top-4">
            <h2 className="font-semibold text-lg mb-4">Order Summary</h2>

            {items.map(item => (
              <div key={item.variantId} className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">
                  {item.productName} × {item.quantity}
                </span>
                <span>Rs {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}

            <hr className="my-3" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rs {subtotal.toLocaleString()}</span>
              </div>
              {installTotal > 0 && (
                <div className="flex justify-between text-blue-600">
                  <span>🔧 Installation</span>
                  <span>Rs {installTotal.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE ✨' : `Rs ${deliveryFee}`}</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-green-700">Rs {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4 text-sm">
              💰 <strong>Cash on Delivery</strong> — Pay when you receive your order
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold mt-4 disabled:opacity-50"
            >
              {loading ? 'Placing Order...' : `Place Order — Rs ${grandTotal.toLocaleString()}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}