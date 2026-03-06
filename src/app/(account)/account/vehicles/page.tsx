'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Car, Trash2, Plus } from 'lucide-react'
import VehicleSelector from '@/components/vehicle/VehicleSelector'
import { useVehicleStore } from '@/stores/vehicle-store'
import toast from 'react-hot-toast'

export default function MyVehiclesPage() {
  const supabase = createClient()
  const router = useRouter()
  const [vehicles, setVehicles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)

  const selectedVehicleId = useVehicleStore((s) => s.selectedVehicleId)
  const selectedMakeName = useVehicleStore((s) => s.selectedMakeName)
  const selectedModelName = useVehicleStore((s) => s.selectedModelName)
  const selectedYear = useVehicleStore((s) => s.selectedYear)

  async function loadVehicles() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { data } = await supabase
      .from('user_vehicles')
      .select(`
        *,
        vehicle:vehicles(
          year_start, year_end, body_type,
          model:vehicle_models(
            name,
            make:vehicle_makes(name)
          )
        )
      `)
      .eq('user_id', user.id)

    setVehicles(data || [])
    setLoading(false)
  }

  useEffect(() => { loadVehicles() }, [])

  async function handleAdd() {
    if (!selectedVehicleId) { toast.error('Please select a vehicle first'); return }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { error } = await supabase.from('user_vehicles').insert({
      user_id: user.id,
      vehicle_id: selectedVehicleId,
      nickname: `My ${selectedMakeName} ${selectedModelName} ${selectedYear}`,
    })

    if (error) { toast.error(error.message); return }

    toast.success('Vehicle added to garage!')
    setShowAdd(false)
    loadVehicles()
  }

  async function handleRemove(id: string) {
    await supabase.from('user_vehicles').delete().eq('id', id)
    toast.success('Vehicle removed')
    loadVehicles()
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🚗 My Garage</h1>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-800 flex items-center gap-1"
        >
          <Plus size={16} /> Add Vehicle
        </button>
      </div>

      {showAdd && (
        <div className="bg-white border rounded-xl p-4 mb-6">
          <VehicleSelector />
          <button
            onClick={handleAdd}
            disabled={!selectedVehicleId}
            className="mt-3 bg-green-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
          >
            Save to Garage
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : vehicles.length === 0 ? (
        <div className="text-center py-12 bg-white border rounded-xl">
          <Car size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400">No vehicles saved yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {vehicles.map((v: any) => (
            <div key={v.id} className="bg-white border rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="font-medium">
                  {v.vehicle?.model?.make?.name} {v.vehicle?.model?.name}
                </p>
                <p className="text-sm text-gray-500">
                  {v.vehicle?.year_start}{v.vehicle?.year_end ? `-${v.vehicle.year_end}` : '+'} • {v.vehicle?.body_type}
                </p>
                {v.nickname && <p className="text-xs text-green-700">{v.nickname}</p>}
              </div>
              <button onClick={() => handleRemove(v.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}