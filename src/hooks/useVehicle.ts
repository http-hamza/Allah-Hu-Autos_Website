'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useVehicleStore } from '@/stores/vehicle-store'
import type { VehicleMake, VehicleModel, Vehicle } from '@/lib/types'

export function useVehicle() {
  const supabase = createClient()
  const store = useVehicleStore()

  const [makes, setMakes] = useState<VehicleMake[]>([])
  const [models, setModels] = useState<VehicleModel[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(false)

  // Load makes on mount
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

  // Load models when make changes
  useEffect(() => {
    if (!store.selectedMakeId) {
      setModels([])
      return
    }
    async function loadModels() {
      setLoading(true)
      const { data } = await supabase
        .from('vehicle_models')
        .select('*')
        .eq('make_id', store.selectedMakeId)
        .order('name')
      if (data) setModels(data)
      setLoading(false)
    }
    loadModels()
  }, [store.selectedMakeId])

  // Load vehicles when model changes
  useEffect(() => {
    if (!store.selectedModelId) {
      setVehicles([])
      return
    }
    async function loadVehicles() {
      setLoading(true)
      const { data } = await supabase
        .from('vehicles')
        .select('*')
        .eq('model_id', store.selectedModelId)
        .order('year_start', { ascending: false })
      if (data) setVehicles(data)
      setLoading(false)
    }
    loadVehicles()
  }, [store.selectedModelId])

  // Check if a product is compatible with selected vehicle
  function isCompatible(compatibility: any[]): boolean {
    if (!store.selectedVehicleId || !compatibility) return true // no vehicle selected = show all

    return compatibility.some((c: any) =>
      c.is_universal === true ||
      c.vehicle_id === store.selectedVehicleId ||
      c.model_id === store.selectedModelId ||
      c.make_id === store.selectedMakeId
    )
  }

  const hasVehicleSelected = !!(store.selectedMakeId && store.selectedModelId && store.selectedVehicleId)

  const vehicleLabel = hasVehicleSelected
    ? `${store.selectedMakeName} ${store.selectedModelName} ${store.selectedYear}`
    : null

  return {
    makes,
    models,
    vehicles,
    loading,
    hasVehicleSelected,
    vehicleLabel,
    isCompatible,
    ...store,
  }
}