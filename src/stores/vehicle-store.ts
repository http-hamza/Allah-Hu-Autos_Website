// ============================================
// Stores the user's selected vehicle globally
// So every page knows "this user drives a Corolla 2022"
// ============================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type VehicleState = {
  selectedMakeId: string | null
  selectedMakeName: string | null
  selectedModelId: string | null
  selectedModelName: string | null
  selectedVehicleId: string | null
  selectedYear: number | null

  setMake: (id: string, name: string) => void
  setModel: (id: string, name: string) => void
  setVehicle: (id: string, year: number) => void
  clearVehicle: () => void
}

export const useVehicleStore = create<VehicleState>()(
  persist(
    (set) => ({
      selectedMakeId: null,
      selectedMakeName: null,
      selectedModelId: null,
      selectedModelName: null,
      selectedVehicleId: null,
      selectedYear: null,

      setMake: (id, name) =>
        set({
          selectedMakeId: id,
          selectedMakeName: name,
          selectedModelId: null,
          selectedModelName: null,
          selectedVehicleId: null,
          selectedYear: null,
        }),

      setModel: (id, name) =>
        set({
          selectedModelId: id,
          selectedModelName: name,
          selectedVehicleId: null,
          selectedYear: null,
        }),

      setVehicle: (id, year) =>
        set({
          selectedVehicleId: id,
          selectedYear: year,
        }),

      clearVehicle: () =>
        set({
          selectedMakeId: null,
          selectedMakeName: null,
          selectedModelId: null,
          selectedModelName: null,
          selectedVehicleId: null,
          selectedYear: null,
        }),
    }),
    {
      name: 'allahu-auto-vehicle', // saved in localStorage
    }
  )
)