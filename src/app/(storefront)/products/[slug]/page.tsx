import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ProductDetailClient from './ProductDetailClient'

export default async function ProductPage({
  params,
}: {
  params: { slug: string }
}) {
  const supabase = await createClient()

  const { data: product } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(id, name, slug),
      images:product_images(id, url, alt_text, is_primary, sort_order, variant_id),
      variants:product_variants(id, sku, name, price, compare_at_price, color, size, material, brand),
      compatibility:product_vehicle_compatibility(
        id,
        is_universal,
        vehicle_id,
        model_id,
        make_id
      )
    `)
    .eq('slug', params.slug)
    .eq('is_active', true)
    .single()

  if (!product) notFound()

  // Fetch inventory for all variants
  const variantIds = product.variants.map((v: any) => v.id)

  let inventoryData: any[] = []

  if (variantIds.length > 0) {
    const { data } = await supabase
      .from('inventory')
      .select(`
        variant_id,
        quantity,
        branch:branches(id, name, city)
      `)
      .in('variant_id', variantIds)

    // FIX: Supabase returns branch as array, we need to flatten it
    inventoryData = (data || []).map((inv: any) => ({
      variant_id: inv.variant_id,
      quantity: inv.quantity,
      // branch comes as array from Supabase, take the first item
      branch: Array.isArray(inv.branch) ? inv.branch[0] || null : inv.branch,
    }))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <ProductDetailClient
        product={product as any}
        inventory={inventoryData}
      />
    </div>
  )
}