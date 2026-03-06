'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useVehicleStore } from '@/stores/vehicle-store'
import type { VehicleMake, VehicleModel, Vehicle } from '@/lib/types'

export default function VehicleSelector() {
  const supabase = createClient()

  // Get EVERYTHING from the store with proper names
  const selectedMakeId = useVehicleStore((s) => s.selectedMakeId)
  const selectedMakeName = useVehicleStore((s) => s.selectedMakeName)
  const selectedModelId = useVehicleStore((s) => s.selectedModelId)
  const selectedModelName = useVehicleStore((s) => s.selectedModelName)
  const selectedVehicleId = useVehicleStore((s) => s.selectedVehicleId)
  const selectedYear = useVehicleStore((s) => s.selectedYear)
  const setMake = useVehicleStore((s) => s.setMake)
  const setModel = useVehicleStore((s) => s.setModel)
  const setVehicle = useVehicleStore((s) => s.setVehicle)
  const clearVehicle = useVehicleStore((s) => s.clearVehicle)

  const [makes, setMakes] = useState<VehicleMake[]>([])
  const [models, setModels] = useState<VehicleModel[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])

  // Load all makes on first render
  useEffect(() => {
    async function loadMakes() {
      const { data } = await supabase
        .from('vehicle_makes')
        .select('*')
        .order('sort_order')
      if (data) setMakes(data)
    }
    loadMakes()
  }, [])

  // When make is selected → load its models
  useEffect(() => {
    if (!selectedMakeId) { setModels([]); return }
    async function loadModels() {
      const { data } = await supabase
        .from('vehicle_models')
        .select('*')
        .eq('make_id', selectedMakeId)
        .order('name')
      if (data) setModels(data)
    }
    loadModels()
  }, [selectedMakeId])

  // When model is selected → load its year ranges
  useEffect(() => {
    if (!selectedModelId) { setVehicles([]); return }
    async function loadVehicles() {
      const { data } = await supabase
        .from('vehicles')
        .select('*')
        .eq('model_id', selectedModelId)
        .order('year_start', { ascending: false })
      if (data) setVehicles(data)
    }
    loadVehicles()
  }, [selectedModelId])

  const hasSelection = selectedMakeId && selectedModelId && selectedYear

  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
      <h3 className="text-sm font-semibold text-green-800 mb-3">
        🚗 Select Your Vehicle to See Compatible Products
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Make dropdown */}
        <select
          value={selectedMakeId || ''}
          onChange={(e) => {
            const make = makes.find(m => m.id === e.target.value)
            if (make) setMake(make.id, make.name)
          }}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">Select Make...</option>
          {makes.map((make) => (
            <option key={make.id} value={make.id}>{make.name}</option>
          ))}
        </select>

        {/* Model dropdown */}
        <select
          value={selectedModelId || ''}
          onChange={(e) => {
            const model = models.find(m => m.id === e.target.value)
            if (model) setModel(model.id, model.name)
          }}
          disabled={!selectedMakeId}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
        >
          <option value="">Select Model...</option>
          {models.map((model) => (
            <option key={model.id} value={model.id}>{model.name}</option>
          ))}
        </select>

        {/* Year dropdown */}
        <select
          value={selectedVehicleId || ''}
          onChange={(e) => {
            const vehicle = vehicles.find(v => v.id === e.target.value)
            if (vehicle) setVehicle(vehicle.id, vehicle.year_start)
          }}
          disabled={!selectedModelId}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
        >
          <option value="">Select Year...</option>
          {vehicles.map((v) => (
            <option key={v.id} value={v.id}>
              {v.year_start}{v.year_end ? ` - ${v.year_end}` : '+'}
            </option>
          ))}
        </select>
      </div>

      {/* Show selected vehicle */}
      {hasSelection && (
        <div className="mt-3 flex items-center justify-between bg-white rounded-lg px-3 py-2">
          <span className="text-sm text-green-800">
            ✅ Showing products for: <strong>{selectedMakeName} {selectedModelName} {selectedYear}</strong>
          </span>
          <button
            onClick={clearVehicle}
            className="text-xs text-red-500 hover:underline"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  )
}