import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'

export default async function AdminReviewsPage() {
  const supabase = await createClient()

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*, user:profiles(full_name), product:products(name)')
    .order('created_at', { ascending: false })
    .limit(50)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">⭐ Reviews</h1>
      <div className="space-y-3">
        {reviews?.map((r: any) => (
          <div key={r.id} className="bg-white border rounded-xl p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{r.product?.name}</p>
                <p className="text-sm text-gray-500">by {r.user?.full_name} • {formatDate(r.created_at)}</p>
                <div className="flex gap-0.5 my-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < r.rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                  ))}
                </div>
                {r.title && <p className="font-medium text-sm">{r.title}</p>}
                {r.body && <p className="text-sm text-gray-600">{r.body}</p>}
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs ${r.is_approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {r.is_approved ? 'Approved' : 'Pending'}
              </span>
            </div>
          </div>
        ))}
        {(!reviews || reviews.length === 0) && (
          <div className="text-center py-12 bg-white border rounded-xl text-gray-400">
            No reviews yet
          </div>
        )}
      </div>
    </div>
  )
}