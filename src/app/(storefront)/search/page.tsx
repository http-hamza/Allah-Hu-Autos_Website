'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import ProductCard from '@/components/product/ProductCard'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { Search } from 'lucide-react'
import { useDebounce } from '@/hooks/useDebounce'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''

  const supabase = createClient()
  const [query, setQuery] = useState(initialQuery)
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const debouncedQuery = useDebounce(query, 300)

  useEffect(() => {
    async function search() {
      if (!debouncedQuery || debouncedQuery.length < 2) {
        setProducts([])
        return
      }

      setLoading(true)

      const { data } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(name, slug),
          images:product_images(url, alt_text, is_primary),
          variants:product_variants(id, price, compare_at_price)
        `)
        .eq('is_active', true)
        .or(`name.ilike.%${debouncedQuery}%,description.ilike.%${debouncedQuery}%`)
        .order('is_featured', { ascending: false })
        .limit(20)

      setProducts(data || [])
      setLoading(false)
    }

    search()
  }, [debouncedQuery])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Search input */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for LED lights, seat covers, android panels..."
            autoFocus
            className="w-full border-2 border-gray-200 rounded-xl py-3 pl-12 pr-4 text-lg focus:outline-none focus:border-green-500"
          />
        </div>
        {debouncedQuery && (
          <p className="text-sm text-gray-500 mt-2">
            {loading ? 'Searching...' : `${products.length} results for "${debouncedQuery}"`}
          </p>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : debouncedQuery && debouncedQuery.length >= 2 ? (
        <div className="text-center py-16">
          <Search size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-xl text-gray-400 mb-2">No products found</p>
          <p className="text-sm text-gray-400">
            Try different keywords like &quot;LED&quot;, &quot;seat cover&quot;, or &quot;android panel&quot;
          </p>
        </div>
      ) : (
        <div className="text-center py-16">
          <Search size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-xl text-gray-400 mb-2">Search for products</p>
          <p className="text-sm text-gray-400">
            Type at least 2 characters to start searching
          </p>

          {/* Popular searches */}
          <div className="mt-8">
            <p className="text-sm font-medium text-gray-600 mb-3">Popular Searches</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['LED Lights', 'Seat Covers', 'Android Panel', 'Body Kit', 'Ambient Lights', 'Car Mats', 'Horns', 'Spoilers'].map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}