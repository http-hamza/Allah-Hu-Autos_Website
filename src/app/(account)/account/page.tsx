'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Package, Calendar, Car, MapPin, User, LogOut } from 'lucide-react'

export default function AccountPage() {
  const supabase = createClient()
  const router = useRouter()
  const [profile, setProfile] = useState<any>(null)
  const [stats, setStats] = useState({ orders: 0, bookings: 0, vehicles: 0 })

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(prof)

      const { count: orders } = await supabase.from('orders').select('*', { count: 'exact', head: true }).eq('user_id', user.id)
      const { count: bookings } = await supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('user_id', user.id)
      const { count: vehicles } = await supabase.from('user_vehicles').select('*', { count: 'exact', head: true }).eq('user_id', user.id)

      setStats({ orders: orders || 0, bookings: bookings || 0, vehicles: vehicles || 0 })
    }
    load()
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  const menuItems = [
    { href: '/account/orders', icon: Package, label: 'My Orders', count: stats.orders },
    { href: '/account/bookings', icon: Calendar, label: 'My Bookings', count: stats.bookings },
    { href: '/account/vehicles', icon: Car, label: 'My Garage', count: stats.vehicles },
    { href: '/account/addresses', icon: MapPin, label: 'My Addresses', count: null },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Profile header */}
      <div className="bg-white border rounded-xl p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <User size={32} className="text-green-700" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{profile?.full_name || 'User'}</h1>
            <p className="text-sm text-gray-500">{profile?.phone}</p>
            {profile?.role === 'admin' && (
              <Link href="/admin" className="text-xs text-green-700 hover:underline">
                → Go to Admin Panel
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="space-y-3 mb-6">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between bg-white border rounded-xl p-4 hover:border-green-300 transition"
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} className="text-gray-500" />
              <span className="font-medium">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.count !== null && (
                <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                  {item.count}
                </span>
              )}
              <span className="text-gray-400">→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-600 rounded-xl p-3 hover:bg-red-50 transition"
      >
        <LogOut size={18} /> Logout
      </button>
    </div>
  )
}