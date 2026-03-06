// ============================================
// CART STORE — Manages the shopping cart
// Saved in localStorage so it persists on refresh
// ============================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  variantId: string
  productId: string
  productName: string
  productSlug: string
  variantName: string
  imageUrl: string | null
  price: number
  quantity: number
  // Installation
  installRequested: boolean
  installType: 'branch' | 'home' | null
  installCharge: number
}

type CartState = {
  items: CartItem[]
  branchId: string | null

  // Actions
  addItem: (item: CartItem) => void
  removeItem: (variantId: string) => void
  updateQuantity: (variantId: string, quantity: number) => void
  toggleInstallation: (variantId: string, requested: boolean, type?: 'branch' | 'home', charge?: number) => void
  setBranch: (branchId: string) => void
  clearCart: () => void

  // Computed (as functions since Zustand doesn't do computed)
  getSubtotal: () => number
  getInstallTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      branchId: null,

      addItem: (newItem) => {
        set((state) => {
          // Check if variant already in cart
          const existing = state.items.find(i => i.variantId === newItem.variantId)
          if (existing) {
            return {
              items: state.items.map(i =>
                i.variantId === newItem.variantId
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i
              ),
            }
          }
          return { items: [...state.items, newItem] }
        })
      },

      removeItem: (variantId) => {
        set((state) => ({
          items: state.items.filter(i => i.variantId !== variantId),
        }))
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId)
          return
        }
        set((state) => ({
          items: state.items.map(i =>
            i.variantId === variantId ? { ...i, quantity } : i
          ),
        }))
      },

      toggleInstallation: (variantId, requested, type, charge) => {
        set((state) => ({
          items: state.items.map(i =>
            i.variantId === variantId
              ? {
                  ...i,
                  installRequested: requested,
                  installType: requested ? (type || 'branch') : null,
                  installCharge: requested ? (charge || 0) : 0,
                }
              : i
          ),
        }))
      },

      setBranch: (branchId) => set({ branchId }),

      clearCart: () => set({ items: [], branchId: null }),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      },

      getInstallTotal: () => {
        return get().items.reduce((sum, item) =>
          sum + (item.installRequested ? item.installCharge * item.quantity : 0), 0
        )
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    {
      name: 'allahu-auto-cart',
    }
  )
)