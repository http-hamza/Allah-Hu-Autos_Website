'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

type Slot = {
  time: string
  label: string
  available: boolean
}

type BookingSlotPickerProps = {
  branchId: string
  onSelect: (date: string, time: string) => void
}

export default function BookingSlotPicker({ branchId, onSelect }: BookingSlotPickerProps) {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [slots, setSlots] = useState<Slot[]>([])
  const [loading, setLoading] = useState(false)

  // Generate next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i + 1) // start from tomorrow
    return {
      value: date.toISOString().slice(0, 10),
      label: date.toLocaleDateString('en-PK', { weekday: 'short', month: 'short', day: 'numeric' }),
    }
  })

  // Generate time slots when date is selected
  useEffect(() => {
    if (!selectedDate || !branchId) return

    async function loadSlots() {
      setLoading(true)
      // Generate slots locally (10 AM to 10 PM)
      const allSlots: Slot[] = []
      for (let hour = 10; hour <= 22; hour++) {
        const time = `${hour.toString().padStart(2, '0')}:00`
        const ampm = hour >= 12 ? 'PM' : 'AM'
        const h = hour > 12 ? hour - 12 : hour
        allSlots.push({
          time,
          label: `${h}:00 ${ampm}`,
          available: true, // Phase 3 will check actual availability
        })
      }
      setSlots(allSlots)
      setLoading(false)
    }

    loadSlots()
  }, [selectedDate, branchId])

  function handleTimeSelect(time: string) {
    setSelectedTime(time)
    onSelect(selectedDate, time)
  }

  return (
    <div className="space-y-4">
      {/* Date picker */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          📅 Select Date
        </label>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {dates.map((date) => (
            <button
              key={date.value}
              type="button"
              onClick={() => { setSelectedDate(date.value); setSelectedTime('') }}
              className={`px-4 py-2 rounded-lg border text-sm whitespace-nowrap transition ${
                selectedDate === date.value
                  ? 'border-green-500 bg-green-50 text-green-800 font-medium'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              {date.label}
            </button>
          ))}
        </div>
      </div>

      {/* Time slots */}
      {selectedDate && (
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            🕐 Select Time
          </label>
          {loading ? (
            <p className="text-sm text-gray-400">Loading slots...</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {slots.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  onClick={() => slot.available && handleTimeSelect(slot.time)}
                  disabled={!slot.available}
                  className={`px-3 py-2 rounded-lg border text-sm transition ${
                    selectedTime === slot.time
                      ? 'border-green-500 bg-green-50 text-green-800 font-medium'
                      : slot.available
                        ? 'border-gray-200 hover:border-gray-400'
                        : 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                  }`}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Selected summary */}
      {selectedDate && selectedTime && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
          ✅ Appointment: <strong>{selectedDate}</strong> at{' '}
          <strong>{slots.find(s => s.time === selectedTime)?.label}</strong>
        </div>
      )}
    </div>
  )
}