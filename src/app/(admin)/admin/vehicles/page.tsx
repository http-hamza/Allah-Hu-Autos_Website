import { createClient } from '@/lib/supabase/server'

export default async function AdminVehiclesPage() {
  const supabase = await createClient()

  const { data: makes } = await supabase
    .from('vehicle_makes')
    .select(`
      *,
      models:vehicle_models(
        id, name,
        vehicles:vehicles(id, year_start, year_end, body_type)
      )
    `)
    .order('sort_order')

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">🚗 Vehicle Management</h1>
      <div className="space-y-4">
        {makes?.map((make: any) => (
          <div key={make.id} className="bg-white rounded-xl border p-4">
            <h2 className="font-bold text-lg mb-3">{make.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {make.models?.map((model: any) => (
                <div key={model.id} className="border rounded-lg p-3 bg-gray-50">
                  <p className="font-medium">{model.name}</p>
                  <div className="mt-1 space-y-1">
                    {model.vehicles?.map((v: any) => (
                      <p key={v.id} className="text-xs text-gray-500">
                        {v.year_start}{v.year_end ? `-${v.year_end}` : '+'} {v.body_type && `• ${v.body_type}`}
                      </p>
                    ))}
                    {(!model.vehicles || model.vehicles.length === 0) && (
                      <p className="text-xs text-gray-400">No year ranges added</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}