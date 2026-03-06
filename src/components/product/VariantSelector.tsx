'use client'

import type { ProductVariant } from '@/lib/types'

type VariantSelectorProps = {
  variants: ProductVariant[]
  selectedVariant: ProductVariant
  onSelect: (variant: ProductVariant) => void
}

export default function VariantSelector({ variants, selectedVariant, onSelect }: VariantSelectorProps) {
  // Get unique options
  const colors = [...new Set(variants.map(v => v.color).filter(Boolean))] as string[]
  const sizes = [...new Set(variants.map(v => v.size).filter(Boolean))] as string[]
  const materials = [...new Set(variants.map(v => v.material).filter(Boolean))] as string[]
  const brands = [...new Set(variants.map(v => v.brand).filter(Boolean))] as string[]

  function findVariant(overrides: Partial<ProductVariant>) {
    return variants.find(v =>
      (overrides.color === undefined || v.color === overrides.color) &&
      (overrides.size === undefined || v.size === overrides.size) &&
      (overrides.material === undefined || v.material === overrides.material) &&
      (overrides.brand === undefined || v.brand === overrides.brand)
    )
  }

  function renderOptions(label: string, options: string[], currentValue: string | null, field: keyof ProductVariant) {
    if (options.length === 0) return null

    return (
      <div className="mb-4">
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          {label}: <span className="text-green-700">{currentValue || 'Select'}</span>
        </label>
        <div className="flex gap-2 flex-wrap">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                const match = findVariant({ ...selectedVariant, [field]: option })
                if (match) onSelect(match)
              }}
              className={`px-4 py-2 rounded-lg border text-sm transition ${
                currentValue === option
                  ? 'border-green-500 bg-green-50 text-green-800 font-medium'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      {renderOptions('Color', colors, selectedVariant.color, 'color')}
      {renderOptions('Size', sizes, selectedVariant.size, 'size')}
      {renderOptions('Material', materials, selectedVariant.material, 'material')}
      {renderOptions('Brand', brands, selectedVariant.brand, 'brand')}
    </div>
  )
}