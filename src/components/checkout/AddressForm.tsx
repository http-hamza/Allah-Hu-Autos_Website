'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { UserAddress } from '@/lib/types'
import { CITIES } from '@/lib/constants'

type AddressFormProps = {
  onAddressSelect: (address: {
    name: string
    phone: string
    address: string
    city: string
  }) => void
}

export default function AddressForm({ onAddressSelect }: AddressFormProps) {
  const supabase = createClient()
  const [savedAddresses, setSavedAddresses] = useState<UserAddress[]>([])
  const [useNew, setUseNew] = useState(false)

  useEffect(() => {
    async function loadAddresses() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from('user_addresses')
        .select('*')
        .eq('user_id', user.id)
        .order('is_default', { ascending: false })

      if (data && data.length > 0) {
        setSavedAddresses(data)
      } else {
        setUseNew(true) // no saved addresses, show form
      }
    }
    loadAddresses()
  }, [])

  function selectSavedAddress(addr: UserAddress) {
    onAddressSelect({
      name: '', // user will fill name separately
      phone: '',
      address: addr.address_line,
      city: addr.city,
    })
  }

  return (
    <div className="space-y-4">
      {/* Saved addresses */}
      {savedAddresses.length > 0 && !useNew && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Saved Addresses</label>
          {savedAddresses.map((addr) => (
            <button
              key={addr.id}
              onClick={() => selectSavedAddress(addr)}
              className="w-full text-left border rounded-lg p-3 hover:border-green-500 transition"
            >
              <span className="text-xs font-medium text-green-700">{addr.label}</span>
              <p className="text-sm text-gray-700">{addr.address_line}</p>
              <p className="text-xs text-gray-500">{addr.city}</p>
            </button>
          ))}
          <button
            onClick={() => setUseNew(true)}
            className="text-sm text-green-700 hover:underline"
          >
            + Use a different address
          </button>
        </div>
      )}

      {/* New address form */}
      {useNew && (
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Full Name *</label>
            <input
              name="name"
              required
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
              placeholder="Ahmed Khan"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Phone (WhatsApp) *</label>
            <input
              name="phone"
              type="tel"
              required
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
              placeholder="03XX-XXXXXXX"
            />
          </div>
          <div>
            <label className="text-sm font-medium">City *</label>
            <select name="city" required className="w-full border rounded-lg px-3 py-2 mt-1 text-sm">
              {CITIES.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Full Address *</label>
            <textarea
              name="address"
              required
              rows={3}
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
              placeholder="House #, Street, Area, Landmark"
            />
          </div>

          {savedAddresses.length > 0 && (
            <button
              onClick={() => setUseNew(false)}
              className="text-sm text-gray-500 hover:underline"
            >
              ← Use saved address
            </button>
          )}
        </div>
      )}
    </div>
  )
}