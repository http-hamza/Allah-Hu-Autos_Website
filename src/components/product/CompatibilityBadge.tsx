'use client'

import { Check, X, AlertCircle } from 'lucide-react'
import { useVehicleStore } from '@/stores/vehicle-store'

type CompatibilityBadgeProps = {
  compatibility: any[]
}

export default function CompatibilityBadge({ compatibility }: CompatibilityBadgeProps) {
  const { selectedVehicleId, selectedModelId, selectedMakeId, selectedMakeName, selectedModelName, selectedYear } = useVehicleStore()

  // No vehicle selected
  if (!selectedVehicleId) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-gray-100 text-gray-600">
        <AlertCircle size={14} />
        Select your vehicle to check compatibility
      </div>
    )
  }

  // Check compatibility
  const isCompatible = compatibility?.some((c: any) =>
    c.is_universal === true ||
    c.vehicle_id === selectedVehicleId ||
    c.model_id === selectedModelId ||
    c.make_id === selectedMakeId
  )

  const vehicleLabel = `${selectedMakeName} ${selectedModelName} ${selectedYear}`

  if (isCompatible) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-green-100 text-green-800">
        <Check size={14} />
        Fits your {vehicleLabel}
      </div>
    )
  }

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-red-100 text-red-700">
      <X size={14} />
      May not fit your {vehicleLabel}
    </div>
  )
}