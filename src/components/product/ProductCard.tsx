import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/types'

export default function ProductCard({ product }: { product: Product }) {
  // Get primary image
  const primaryImage = product.images?.find((img: any) => img.is_primary)
    || product.images?.[0]

  // Get price range from variants
  const prices = product.variants?.map((v: any) => Number(v.price)) || [Number(product.base_price)]
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  // Check for discount
  const comparePrice = product.variants?.[0]?.compare_at_price

  return (
    <Link
      href={`/products/${product.slug}`}
      className="bg-white rounded-xl border hover:shadow-lg transition group overflow-hidden"
    >
      {/* Image */}
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        {primaryImage ? (
          <img
            src={primaryImage.url}
            alt={primaryImage.alt_text || product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">
            🚗
          </div>
        )}

        {/* Discount badge */}
        {comparePrice && Number(comparePrice) > minPrice && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {Math.round((1 - minPrice / Number(comparePrice)) * 100)}% OFF
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-gray-500 mb-1">
          {(product as any).category?.name}
        </p>
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-green-700 font-bold">
            Rs {minPrice.toLocaleString()}
          </span>
          {comparePrice && Number(comparePrice) > minPrice && (
            <span className="text-gray-400 text-xs line-through">
              Rs {Number(comparePrice).toLocaleString()}
            </span>
          )}
        </div>
        {minPrice !== maxPrice && (
          <span className="text-xs text-gray-400">
            — Rs {maxPrice.toLocaleString()}
          </span>
        )}
      </div>
    </Link>
  )
}