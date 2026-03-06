import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import { BOOKING_STATUSES } from '@/lib/constants'

export default async function AdminBookingsPage() {
  const supabase = await createClient()

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, branch:branches(name), user:profiles(full_name, phone)')
    .order('created_at', { ascending: false })
    .limit(50)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">📅 Bookings</h1>
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3">Booking #</th>
              <th className="text-left px-4 py-3">Customer</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Date & Time</th>
              <th className="text-left px-4 py-3">Branch</th>
              <th className="text-left px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bookings?.map((b: any) => {
              const statusInfo = BOOKING_STATUSES[b.status as keyof typeof BOOKING_STATUSES]
              return (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{b.booking_number}</td>
                  <td className="px-4 py-3">{b.user?.full_name || 'N/A'}</td>
                  <td className="px-4 py-3 capitalize text-xs">{b.booking_type.replace(/_/g, ' ')}</td>
                  <td className="px-4 py-3">{formatDate(b.preferred_date)} {b.preferred_time}</td>
                  <td className="px-4 py-3">{b.branch?.name}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${statusInfo?.color || 'bg-gray-100'}`}>
                      {statusInfo?.label || b.status}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}