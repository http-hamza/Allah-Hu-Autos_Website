'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { MapPin, Trash2, Plus } from 'lucide-react'
import { CITIES } from '@/lib/constants'
import toast from 'react-hot-toast'

export default function MyAddressesPage() {
  const supabase = createClient()
  const router = useRouter()
  const [addresses, setAddresses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)

  async function loadAddresses() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { data } = await supabase
      .from('user_addresses')
      .select('*')
      .eq('user_id', user.id)
      .order('is_default', { ascending: false })

    setAddresses(data || [])
    setLoading(false)
  }

  useEffect(() => { loadAddresses() }, [])

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const formData = new FormData(e.currentTarget)

    const { error } = await supabase.from('user_addresses').insert({
      user_id: user.id,
      label: formData.get('label') as string,
      address_line: formData.get('address') as string,
      city: formData.get('city') as string,
      postal_code: formData.get('postal') as string || null,
    })

    if (error) { toast.error(error.message); return }

    toast.success('Address added!')
    setShowAdd(false)
    loadAddresses()
  }

  async function handleRemove(id: string) {
    await supabase.from('user_addresses').delete().eq('id', id)
    toast.success('Address removed')
    loadAddresses()
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📍 My Addresses</h1>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-800 flex items-center gap-1"
        >
          <Plus size={16} /> Add Address
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-white border rounded-xl p-4 mb-6 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">Label</label>
              <select name="label" className="w-full border rounded-lg px-3 py-2 mt-1 text-sm">
                <option value="Home">Home</option>
                <option value="Office">Office</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">City</label>
              <select name="city" required className="w-full border rounded-lg px-3 py-2 mt-1 text-sm">
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Full Address</label>
            <textarea name="address" required rows={2} className="w-full border rounded-lg px-3 py-2 mt-1 text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium">Postal Code (optional)</label>
            <input name="postal" className="w-full border rounded-lg px-3 py-2 mt-1 text-sm" />
          </div>
          <button type="submit" className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm">
            Save Address
          </button>
        </form>
      )}

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : addresses.length === 0 ? (
        <div className="text-center py-12 bg-white border rounded-xl">
          <MapPin size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400">No addresses saved yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr: any) => (
            <div key={addr.id} className="bg-white border rounded-xl p-4 flex justify-between items-start">
              <div>
                <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                  {addr.label}
                </span>
                <p className="font-medium mt-1">{addr.address_line}</p>
                <p className="text-sm text-gray-500">{addr.city} {addr.postal_code || ''}</p>
                {addr.is_default && <span className="text-xs text-blue-600">★ Default</span>}
              </div>
              <button onClick={() => handleRemove(addr.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}