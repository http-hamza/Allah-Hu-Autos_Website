'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import { BOOKING_STATUSES } from '@/lib/constants'

export default function MyBookingsPage() {
  const supabase = createClient()
  const router = useRouter()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const { data } = await supabase
        .from('bookings')
        .select('*, branch:branches(name, city)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setBookings(data || [])
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📅 My Bookings</h1>
        <Link href="/booking" className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-800">
          + New Booking
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : bookings.length === 0 ? (
        <div className="text-center py-12 bg-white border rounded-xl">
          <p className="text-gray-400 mb-4">No bookings yet</p>
          <Link href="/booking" className="text-green-700 hover:underline">Book an Appointment →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking: any) => {
            const statusInfo = BOOKING_STATUSES[booking.status as keyof typeof BOOKING_STATUSES]
            return (
              <div key={booking.id} className="bg-white border rounded-xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold">{booking.booking_number}</p>
                    <p className="text-xs text-gray-500">{booking.booking_type.replace(/_/g, ' ')}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusInfo?.color || 'bg-gray-100'}`}>
                    {statusInfo?.label || booking.status}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  <p>📅 {formatDate(booking.preferred_date)} at {booking.preferred_time}</p>
                  <p>📍 {booking.branch?.name}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}