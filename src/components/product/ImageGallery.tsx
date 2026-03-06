'use client'

import { useState } from 'react'
import type { ProductImage } from '@/lib/types'

type ImageGalleryProps = {
  images: ProductImage[]
  productName: string
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const sortedImages = [...(images || [])].sort((a, b) => {
    if (a.is_primary && !b.is_primary) return -1
    if (!a.is_primary && b.is_primary) return 1
    return a.sort_order - b.sort_order
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const currentImage = sortedImages[selectedIndex]

  return (
    <div>
      {/* Main image */}
      <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
        {currentImage ? (
          <img
            src={currentImage.url}
            alt={currentImage.alt_text || productName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">🚗</div>
        )}
      </div>

      {/* Thumbnails */}
      {sortedImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {sortedImages.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setSelectedIndex(i)}
              className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition ${
                selectedIndex === i ? 'border-green-500' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img src={img.url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}