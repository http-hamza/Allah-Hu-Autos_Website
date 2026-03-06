import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { formatDate } from '@/lib/utils'
import { BOOKING_STATUSES } from '@/lib/constants'

export default async function AdminBookingDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const { data: booking } = await supabase
    .from('bookings')
    .select('*, branch:branches(name, city, address), user:profiles(full_name, phone)')
    .eq('id', params.id)
    .single()

  if (!booking) notFound()

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Booking: {booking.booking_number}</h1>
      <div className="bg-white rounded-xl border p-6 space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-4">
          <div><p className="text-gray-500">Customer</p><p className="font-medium">{booking.user?.full_name}</p></div>
          <div><p className="text-gray-500">Phone</p><p className="font-medium">{booking.user?.phone}</p></div>
          <div><p className="text-gray-500">Type</p><p className="font-medium capitalize">{booking.booking_type.replace(/_/g, ' ')}</p></div>
          <div><p className="text-gray-500">Status</p><p className="font-medium capitalize">{booking.status}</p></div>
          <div><p className="text-gray-500">Date</p><p className="font-medium">{formatDate(booking.preferred_date)}</p></div>
          <div><p className="text-gray-500">Time</p><p className="font-medium">{booking.preferred_time}</p></div>
          <div><p className="text-gray-500">Branch</p><p className="font-medium">{booking.branch?.name}</p></div>
        </div>
        {booking.address && <div><p className="text-gray-500">Address</p><p>{booking.address}</p></div>}
        {booking.notes && <div><p className="text-gray-500">Notes</p><p>{booking.notes}</p></div>}
      </div>
    </div>
  )
}