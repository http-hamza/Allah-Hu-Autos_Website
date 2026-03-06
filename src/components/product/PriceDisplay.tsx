import { formatPrice, getDiscountPercent } from '@/lib/utils'

type PriceDisplayProps = {
  price: number
  compareAtPrice?: number | null
  size?: 'sm' | 'md' | 'lg'
}

export default function PriceDisplay({ price, compareAtPrice, size = 'md' }: PriceDisplayProps) {
  const hasDiscount = compareAtPrice && compareAtPrice > price
  const discountPercent = hasDiscount ? getDiscountPercent(compareAtPrice, price) : 0

  const sizes = {
    sm: { price: 'text-sm', compare: 'text-xs', badge: 'text-xs px-1.5 py-0.5' },
    md: { price: 'text-lg', compare: 'text-sm', badge: 'text-xs px-2 py-0.5' },
    lg: { price: 'text-3xl', compare: 'text-lg', badge: 'text-sm px-2 py-0.5' },
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={`font-bold text-green-700 ${sizes[size].price}`}>
        {formatPrice(price)}
      </span>

      {hasDiscount && (
        <>
          <span className={`text-gray-400 line-through ${sizes[size].compare}`}>
            {formatPrice(compareAtPrice)}
          </span>
          <span className={`bg-red-100 text-red-700 rounded-full font-medium ${sizes[size].badge}`}>
            {discountPercent}% OFF
          </span>
        </>
      )}
    </div>
  )
}