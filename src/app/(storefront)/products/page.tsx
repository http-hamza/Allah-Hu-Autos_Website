import { createClient } from '@/lib/supabase/server'
import ProductCard from '@/components/product/ProductCard'
import VehicleSelector from '@/components/vehicle/VehicleSelector'

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { page?: string; sort?: string }
}) {
  const supabase = await createClient()

  const page = Number(searchParams.page) || 1
  const limit = 12
  const offset = (page - 1) * limit

  let query = supabase
    .from('products')
    .select(`
      *,
      category:categories(name, slug),
      images:product_images(url, alt_text, is_primary),
      variants:product_variants(id, price, compare_at_price)
    `, { count: 'exact' })
    .eq('is_active', true)
    .range(offset, offset + limit - 1)

  switch (searchParams.sort) {
    case 'price-low':
      query = query.order('base_price', { ascending: true })
      break
    case 'price-high':
      query = query.order('base_price', { ascending: false })
      break
    case 'newest':
      query = query.order('created_at', { ascending: false })
      break
    default:
      query = query.order('is_featured', { ascending: false })
  }

  const { data: products, count } = await query
  const totalPages = Math.ceil((count || 0) / limit)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">All Products</h1>
      <p className="text-gray-500 mb-6">Browse our complete collection of car accessories</p>

      {/* Vehicle filter */}
      <div className="mb-6">
        <VehicleSelector />
      </div>

      {/* Sort and count */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm text-gray-500">{count || 0} products</span>
        <select
          className="border rounded-lg px-3 py-2 text-sm"
          defaultValue={searchParams.sort || 'featured'}
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products?.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* No products */}
      {(!products || products.length === 0) && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-xl mb-2">No products found</p>
          <p className="text-sm">Products will appear here once added by admin.</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => (
            <a
              key={i}
              href={`/products?page=${i + 1}&sort=${searchParams.sort || ''}`}
              className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm ${
                page === i + 1
                  ? 'bg-green-700 text-white'
                  : 'border hover:bg-gray-50'
              }`}
            >
              {i + 1}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}