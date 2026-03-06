import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { formatPrice } from '@/lib/utils'

export default async function AdminProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const { data: product } = await supabase
    .from('products')
    .select('*, category:categories(name), variants:product_variants(*), images:product_images(*)')
    .eq('id', params.id)
    .single()

  if (!product) notFound()

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">{product.name}</h1>

      <div className="bg-white rounded-xl border p-6 mb-6 text-sm space-y-2">
        <p><span className="text-gray-500">Category:</span> {product.category?.name}</p>
        <p><span className="text-gray-500">Base Price:</span> {formatPrice(Number(product.base_price))}</p>
        <p><span className="text-gray-500">Installable:</span> {product.is_installable ? '✅ Yes' : '❌ No'}</p>
        <p><span className="text-gray-500">Home Install:</span> {product.home_install ? '✅ Yes' : '❌ No'}</p>
        <p><span className="text-gray-500">Featured:</span> {product.is_featured ? '✅ Yes' : '❌ No'}</p>
        <p><span className="text-gray-500">Active:</span> {product.is_active ? '✅ Yes' : '❌ No'}</p>
        {product.description && <div><p className="text-gray-500">Description:</p><p>{product.description}</p></div>}
      </div>

      <div className="bg-white rounded-xl border p-6 mb-6">
        <h2 className="font-semibold mb-3">Variants ({product.variants?.length || 0})</h2>
        <div className="space-y-2">
          {product.variants?.map((v: any) => (
            <div key={v.id} className="border rounded-lg p-3 flex justify-between items-center text-sm">
              <div>
                <p className="font-medium">{v.name}</p>
                <p className="text-xs text-gray-400">SKU: {v.sku}</p>
                <p className="text-xs text-gray-500">
                  {[v.color, v.size, v.material, v.brand].filter(Boolean).join(' • ')}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-700">{formatPrice(Number(v.price))}</p>
                {v.compare_at_price && <p className="text-xs text-gray-400 line-through">{formatPrice(Number(v.compare_at_price))}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}