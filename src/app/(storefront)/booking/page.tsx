'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useVehicleStore } from '@/stores/vehicle-store'
import { generateBookingNumber } from '@/lib/utils'
import BookingSlotPicker from '@/components/checkout/BookingSlotPicker'
import toast from 'react-hot-toast'

export default function BookingPage() {
  const supabase = createClient()
  const router = useRouter()
  const selectedMakeName = useVehicleStore((s) => s.selectedMakeName)
  const selectedModelName = useVehicleStore((s) => s.selectedModelName)
  const selectedYear = useVehicleStore((s) => s.selectedYear)

  const [branches, setBranches] = useState<any[]>([])
  const [selectedBranch, setSelectedBranch] = useState('')
  const [bookingType, setBookingType] = useState('consultation')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }
      setUser(user)

      const { data } = await supabase.from('branches').select('*').eq('is_active', true)
      if (data) {
        setBranches(data)
        setSelectedBranch(data[0]?.id || '')
      }
    }
    load()
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!user || !selectedDate || !selectedTime) {
      toast.error('Please select date and time')
      return
    }
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    const { error } = await supabase.from('bookings').insert({
      booking_number: generateBookingNumber(),
      user_id: user.id,
      branch_id: selectedBranch,
      booking_type: bookingType,
      status: 'requested',
      preferred_date: selectedDate,
      preferred_time: selectedTime,
      address: bookingType === 'home_installation' ? formData.get('address') as string : null,
      notes: formData.get('notes') as string,
    })

    if (error) {
      toast.error('Error: ' + error.message)
      setLoading(false)
      return
    }

    toast.success('Booking request submitted!')
    router.push('/account/bookings')
    setLoading(false)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">📅 Book an Appointment</h1>
      <p className="text-gray-500 mb-8">
        Schedule installation, consultation, or custom service at our branch
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Branch selection */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Select Branch *</label>
          <div className="grid grid-cols-2 gap-3">
            {branches.map((b: any) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBranch(b.id)}
                className={`p-4 rounded-xl border text-left transition ${
                  selectedBranch === b.id
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-400'
                }`}
              >
                <p className="font-medium">{b.name}</p>
                <p className="text-xs text-gray-500">{b.address}</p>
                <p className="text-xs text-gray-400">{b.opening_time} - {b.closing_time}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Booking type */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Service Type *</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: 'installation', label: '🔧 Installation', desc: 'At branch' },
              { value: 'home_installation', label: '🏠 Home Install', desc: 'We come to you' },
              { value: 'consultation', label: '💬 Consultation', desc: 'Expert advice' },
            ].map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setBookingType(type.value)}
                className={`p-3 rounded-xl border text-center transition ${
                  bookingType === type.value
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-400'
                }`}
              >
                <p className="text-lg">{type.label.split(' ')[0]}</p>
                <p className="text-xs font-medium">{type.label.split(' ').slice(1).join(' ')}</p>
                <p className="text-xs text-gray-400">{type.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle info */}
        {selectedMakeName && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
            🚗 Vehicle: <strong>{selectedMakeName} {selectedModelName} {selectedYear}</strong>
          </div>
        )}

        {/* Home address for home installation */}
        {bookingType === 'home_installation' && (
          <div>
            <label className="text-sm font-medium text-gray-700">Home Address *</label>
            <textarea
              name="address"
              required
              rows={2}
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
              placeholder="Full address for home installation"
            />
          </div>
        )}

        {/* Date & Time picker */}
        <BookingSlotPicker
          branchId={selectedBranch}
          onSelect={(date, time) => {
            setSelectedDate(date)
            setSelectedTime(time)
          }}
        />

        {/* Notes */}
        <div>
          <label className="text-sm font-medium text-gray-700">Notes (optional)</label>
          <textarea
            name="notes"
            rows={3}
            className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
            placeholder="e.g. I want ambient lights installed, need advice on android panel..."
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !selectedDate || !selectedTime}
          className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Book Appointment'}
        </button>
      </form>
    </div>
  )
}