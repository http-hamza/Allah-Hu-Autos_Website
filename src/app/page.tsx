import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import VehicleSelector from '@/components/vehicle/VehicleSelector'
import ProductCard from '@/components/product/ProductCard'

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch featured products
  const { data: featuredProducts } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(name, slug),
      images:product_images(url, alt_text, is_primary),
      variants:product_variants(id, price, compare_at_price)
    `)
    .eq('is_featured', true)
    .eq('is_active', true)
    .limit(8)

  // Fetch categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order')
    .limit(12)

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            We Take Pride in Your Ride
          </h1>
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
            Premium car accessories, professional installation & home service.
            Serving Lahore & Quetta.
          </p>
          {/* Vehicle Selector */}
          <div className="max-w-2xl mx-auto">
            <VehicleSelector />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-md transition group"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl group-hover:bg-green-200 transition">
                🚗
              </div>
              <span className="text-sm font-medium text-gray-700">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-12 bg-gray-50">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredProducts?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Why Choose Allahu Auto?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: '🏪', title: '2 Branches', desc: 'Lahore & Quetta locations' },
            { icon: '🔧', title: 'Expert Installation', desc: 'Professional fitting service' },
            { icon: '🏠', title: 'Home Service', desc: 'We come to your doorstep' },
            { icon: '💰', title: 'Cash on Delivery', desc: 'Pay when you receive' },
          ].map((item) => (
            <div key={item.title} className="text-center p-6 rounded-xl border hover:shadow-md transition">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
