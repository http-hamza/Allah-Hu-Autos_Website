'use client'

import { useState } from 'react'
import { useVehicleStore } from '@/stores/vehicle-store'
import { useCartStore } from '@/stores/cart-store'
import { formatPrice, getDiscountPercent } from '@/lib/utils'
import { ShoppingCart, Wrench, Check, X } from 'lucide-react'
import toast from 'react-hot-toast'

// Define types for the props
type VariantType = {
  id: string
  sku: string
  name: string
  price: number
  compare_at_price: number | null
  color: string | null
  size: string | null
  material: string | null
  brand: string | null
}

type ImageType = {
  id: string
  url: string
  alt_text: string | null
  is_primary: boolean
}

type CompatType = {
  id: string
  is_universal: boolean
  vehicle_id: string | null
  model_id: string | null
  make_id: string | null
}

// FIX: branch can be null (not always present)
type InventoryType = {
  variant_id: string
  quantity: number
  branch: {
    id: string
    name: string
    city: string
  } | null
}

type ProductType = {
  id: string
  name: string
  slug: string
  description: string | null
  base_price: number
  is_installable: boolean
  home_install: boolean
  category: { id: string; name: string; slug: string } | null
  variants: VariantType[]
  images: ImageType[]
  compatibility: CompatType[]
}

type Props = {
  product: ProductType
  inventory: InventoryType[]
}

export default function ProductDetailClient({ product, inventory }: Props) {
  const [selectedVariant, setSelectedVariant] = useState<VariantType>(product.variants[0])
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [showInstall, setShowInstall] = useState(false)
  const [installType, setInstallType] = useState<'branch' | 'home'>('branch')
  const [quantity, setQuantity] = useState(1)

  const selectedVehicleId = useVehicleStore((s) => s.selectedVehicleId)
  const selectedModelId = useVehicleStore((s) => s.selectedModelId)
  const selectedMakeId = useVehicleStore((s) => s.selectedMakeId)
  const selectedMakeName = useVehicleStore((s) => s.selectedMakeName)
  const selectedModelName = useVehicleStore((s) => s.selectedModelName)
  const selectedYear = useVehicleStore((s) => s.selectedYear)
  const addItem = useCartStore((s) => s.addItem)

  // Check if product fits user's selected vehicle
  const isCompatible = product.compatibility?.some((c: CompatType) =>
    c.is_universal ||
    c.vehicle_id === selectedVehicleId ||
    c.model_id === selectedModelId ||
    c.make_id === selectedMakeId
  )

  // Get stock for selected variant at each branch
  const variantStock = inventory.filter(
    (inv: InventoryType) => inv.variant_id === selectedVariant?.id
  )

  // Get unique options from variants
  const colors: string[] = []
  const sizes: string[] = []
  const brands: string[] = []

  product.variants.forEach((v: VariantType) => {
    if (v.color && !colors.includes(v.color)) colors.push(v.color)
    if (v.size && !sizes.includes(v.size)) sizes.push(v.size)
    if (v.brand && !brands.includes(v.brand)) brands.push(v.brand)
  })

  const currentPrice = Number(selectedVariant?.price || product.base_price)
  const comparePrice = selectedVariant?.compare_at_price
    ? Number(selectedVariant.compare_at_price)
    : null

  // Sort images - primary first
  const sortedImages = [...(product.images || [])].sort((a: ImageType, b: ImageType) => {
    if (a.is_primary && !b.is_primary) return -1
    if (!a.is_primary && b.is_primary) return 1
    return 0
  })
  const currentImage = sortedImages[selectedImageIndex]

  const installCharge = installType === 'home' ? 2000 : 1500

  function handleAddToCart() {
    if (!selectedVariant) {
      toast.error('Please select a variant')
      return
    }
    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      variantName: selectedVariant.name,
      imageUrl: sortedImages[0]?.url || null,
      price: currentPrice,
      quantity: quantity,
      installRequested: showInstall,
      installType: showInstall ? installType : null,
      installCharge: showInstall ? installCharge : 0,
    })
    toast.success('Added to cart!')
  }

  function selectVariantByOption(field: string, value: string) {
    const match = product.variants.find((v: VariantType) => {
      if (field === 'color') return v.color === value
      if (field === 'size') return v.size === value
      if (field === 'brand') return v.brand === value
      return false
    })
    if (match) setSelectedVariant(match)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* LEFT: Images */}
      <div>
        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
          {currentImage ? (
            <img
              src={currentImage.url}
              alt={currentImage.alt_text || product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">🚗</div>
          )}
        </div>
        {sortedImages.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {sortedImages.map((img: ImageType, index: number) => (
              <button
                key={img.id}
                onClick={() => setSelectedImageIndex(index)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 ${
                  selectedImageIndex === index ? 'border-green-500' : 'border-transparent hover:border-gray-300'
                }`}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT: Product Info */}
      <div>
        <p className="text-sm text-gray-500 mb-1">{product.category?.name}</p>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>

        {/* Compatibility badge */}
        {selectedVehicleId && (
          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm mb-4 ${
            isCompatible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {isCompatible ? <Check size={16} /> : <X size={16} />}
            {isCompatible
              ? `Fits your ${selectedMakeName} ${selectedModelName} ${selectedYear}`
              : `May not fit your ${selectedMakeName} ${selectedModelName} ${selectedYear}`
            }
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl font-bold text-green-700">{formatPrice(currentPrice)}</span>
          {comparePrice && comparePrice > currentPrice && (
            <>
              <span className="text-lg text-gray-400 line-through">{formatPrice(comparePrice)}</span>
              <span className="bg-red-100 text-red-700 text-sm px-2 py-0.5 rounded-full">
                {getDiscountPercent(comparePrice, currentPrice)}% OFF
              </span>
            </>
          )}
        </div>

        {/* Color selector */}
        {colors.length > 0 && (
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Color: <span className="text-green-700">{selectedVariant?.color || 'Select'}</span>
            </label>
            <div className="flex gap-2 flex-wrap">
              {colors.map((color: string) => (
                <button
                  key={color}
                  onClick={() => selectVariantByOption('color', color)}
                  className={`px-4 py-2 rounded-lg border text-sm ${
                    selectedVariant?.color === color
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Size selector */}
        {sizes.length > 0 && (
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Size: <span className="text-green-700">{selectedVariant?.size || 'Select'}</span>
            </label>
            <div className="flex gap-2 flex-wrap">
              {sizes.map((size: string) => (
                <button
                  key={size}
                  onClick={() => selectVariantByOption('size', size)}
                  className={`px-4 py-2 rounded-lg border text-sm ${
                    selectedVariant?.size === size
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Brand selector */}
        {brands.length > 0 && (
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Brand: <span className="text-green-700">{selectedVariant?.brand || 'Select'}</span>
            </label>
            <div className="flex gap-2 flex-wrap">
              {brands.map((brand: string) => (
                <button
                  key={brand}
                  onClick={() => selectVariantByOption('brand', brand)}
                  className={`px-4 py-2 rounded-lg border text-sm ${
                    selectedVariant?.brand === brand
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stock info per branch */}
        <div className="mb-6 space-y-2">
          <label className="text-sm font-medium text-gray-700">Availability</label>
          {variantStock.length > 0 ? (
            variantStock.map((stock: InventoryType, index: number) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                {stock.quantity > 0 ? (
                  <span className="text-green-600">✅ In Stock</span>
                ) : (
                  <span className="text-red-500">❌ Out of Stock</span>
                )}
                <span className="text-gray-500">at {stock.branch?.name || 'Branch'}</span>
                {stock.quantity > 0 && stock.quantity <= 5 && (
                  <span className="text-orange-500 text-xs">(Only {stock.quantity} left!)</span>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400">Stock info unavailable</p>
          )}
        </div>

        {/* Quantity */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700 mb-2 block">Quantity</label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 border rounded-lg flex items-center justify-center hover:bg-gray-50 text-lg"
            >
              -
            </button>
            <span className="font-medium text-lg w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 border rounded-lg flex items-center justify-center hover:bg-gray-50 text-lg"
            >
              +
            </button>
          </div>
        </div>

        {/* Installation option */}
        {product.is_installable && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showInstall}
                onChange={(e) => setShowInstall(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <Wrench size={18} className="text-blue-600" />
              <span className="text-sm font-medium">Add Professional Installation</span>
            </label>

            {showInstall && (
              <div className="mt-3 ml-6 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="installType"
                    checked={installType === 'branch'}
                    onChange={() => setInstallType('branch')}
                    className="text-blue-600"
                  />
                  <span className="text-sm">🏪 At Branch ({formatPrice(1500)})</span>
                </label>
                {product.home_install && (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="installType"
                      checked={installType === 'home'}
                      onChange={() => setInstallType('home')}
                      className="text-blue-600"
                    />
                    <span className="text-sm">🏠 Home Installation ({formatPrice(2000)})</span>
                  </label>
                )}
              </div>
            )}
          </div>
        )}

        {/* Add to Cart button */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
        >
          <ShoppingCart size={20} />
          Add to Cart — {formatPrice(currentPrice * quantity + (showInstall ? installCharge * quantity : 0))}
        </button>

        {/* Description */}
        {product.description && (
          <div className="mt-8 border-t pt-6">
            <h2 className="font-semibold mb-3">Description</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
          </div>
        )}
      </div>
    </div>
  )
}