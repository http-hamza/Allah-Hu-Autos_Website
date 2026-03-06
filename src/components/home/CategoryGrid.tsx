import Link from 'next/link'
import type { Category } from '@/lib/types'

type CategoryGridProps = {
  categories: Category[]
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  if (!categories || categories.length === 0) return null

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-md transition group"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl group-hover:bg-green-200 transition">
              {cat.image_url ? (
                <img src={cat.image_url} alt={cat.name} className="w-10 h-10 object-contain" />
              ) : (
                '🚗'
              )}
            </div>
            <span className="text-sm font-medium text-gray-700">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}