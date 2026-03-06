import { createClient } from '@/lib/supabase/server'
import { BUSINESS_PHONE, BUSINESS_EMAIL, BUSINESS_HOURS, SITE_NAME } from '@/lib/constants'

export default async function AdminSettingsPage() {
  const supabase = await createClient()

  const { data: branches } = await supabase.from('branches').select('*')

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">⚙️ Settings</h1>

      {/* Business Info */}
      <div className="bg-white rounded-xl border p-6 mb-6">
        <h2 className="font-semibold mb-4">Business Information</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Business Name</p>
            <p className="font-medium">{SITE_NAME}</p>
          </div>
          <div>
            <p className="text-gray-500">Phone</p>
            <p className="font-medium">{BUSINESS_PHONE}</p>
          </div>
          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-medium">{BUSINESS_EMAIL}</p>
          </div>
          <div>
            <p className="text-gray-500">Business Hours</p>
            <p className="font-medium">{BUSINESS_HOURS}</p>
          </div>
        </div>
      </div>

      {/* Branches */}
      <div className="bg-white rounded-xl border p-6">
        <h2 className="font-semibold mb-4">Branches</h2>
        <div className="space-y-3">
          {branches?.map((b: any) => (
            <div key={b.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">{b.name}</p>
                  <p className="text-sm text-gray-500">{b.address}</p>
                  <p className="text-sm text-gray-500">{b.phone}</p>
                  <p className="text-xs text-gray-400">{b.opening_time} - {b.closing_time}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs ${b.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {b.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}