'use client'

import { useVehicleStore } from '@/stores/vehicle-store'
import { Car, X } from 'lucide-react'
import Link from 'next/link'

// Thin bar shown below header when a vehicle is selected
export default function VehicleSelectorBar() {
  const { selectedMakeName, selectedModelName, selectedYear, selectedVehicleId, clearVehicle } = useVehicleStore()

  if (!selectedVehicleId) return null

  return (
    <div className="bg-green-50 border-b border-green-200">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-green-800">
          <Car size={16} />
          <span>
            Showing products for: <strong>{selectedMakeName} {selectedModelName} {selectedYear}</strong>
          </span>
        </div>
        <button
          onClick={clearVehicle}
          className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700"
        >
          <X size={14} /> Clear
        </button>
      </div>
    </div>
  )
}