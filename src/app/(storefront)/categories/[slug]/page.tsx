import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ProductCard from '@/components/product/ProductCard'
import VehicleSelector from '@/components/vehicle/VehicleSelector'

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { page?: string; sort?: string }
}) {
  const supabase = await createClient()

  // Get category
  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!category) notFound()

  // Get products in this category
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
    .eq('category_id', category.id)
    .eq('is_active', true)
    .range(offset, offset + limit - 1)

  // Sort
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
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-green-700">Home</a>
        {' > '}
        <a href="/products" className="hover:text-green-700">Products</a>
        {' > '}
        <span className="text-gray-800">{category.name}</span>
      </nav>

      <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
      {category.description && (
        <p className="text-gray-500 mb-6">{category.description}</p>
      )}

      {/* Vehicle filter */}
      <div className="mb-6">
        <VehicleSelector />
      </div>

      {/* Sort dropdown */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm text-gray-500">{count} products found</span>
        <select className="border rounded-lg px-3 py-2 text-sm">
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* No products */}
      {products?.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-xl mb-2">No products found</p>
          <p className="text-sm">Try changing your vehicle selection or browse other categories.</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => (
            <a
              key={i}
              href={`/categories/${params.slug}?page=${i + 1}&sort=${searchParams.sort || ''}`}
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