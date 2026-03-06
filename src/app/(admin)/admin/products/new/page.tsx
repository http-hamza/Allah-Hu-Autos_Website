'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function NewProductPage() {
  const supabase = createClient()
  const router = useRouter()
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [variants, setVariants] = useState([
    { name: 'Default', sku: '', price: '', color: '', size: '', brand: '' }
  ])

  useEffect(() => {
    async function loadCategories() {
      const { data } = await supabase.from('categories').select('*').order('sort_order')
      if (data) setCategories(data)
    }
    loadCategories()
  }, [])

  function addVariant() {
    setVariants([...variants, { name: '', sku: '', price: '', color: '', size: '', brand: '' }])
  }

  function updateVariant(index: number, field: string, value: string) {
    const updated = [...variants]
    ;(updated[index] as any)[field] = value
    setVariants(updated)
  }

  function removeVariant(index: number) {
    setVariants(variants.filter((_, i) => i !== index))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

    // Create product
    const { data: product, error } = await supabase
      .from('products')
      .insert({
        name,
        slug,
        category_id: formData.get('category') as string,
        description: formData.get('description') as string,
        base_price: Number(variants[0]?.price || 0),
        is_installable: formData.get('installable') === 'on',
        home_install: formData.get('homeInstall') === 'on',
        is_featured: formData.get('featured') === 'on',
      })
      .select()
      .single()

    if (error || !product) {
      alert('Error: ' + error?.message)
      setLoading(false)
      return
    }

    // Create variants
    const variantRows = variants
      .filter(v => v.sku && v.price)
      .map(v => ({
        product_id: product.id,
        sku: v.sku,
        name: v.name,
        price: Number(v.price),
        color: v.color || null,
        size: v.size || null,
        brand: v.brand || null,
      }))

    if (variantRows.length > 0) {
      await supabase.from('product_variants').insert(variantRows)
    }

    router.push('/admin/products')
    setLoading(false)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Add New Product</h1>

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <div className="bg-white rounded-xl border p-6 space-y-4">
          <h2 className="font-semibold">Basic Information</h2>

          <div>
            <label className="text-sm font-medium">Product Name *</label>
            <input name="name" required className="w-full border rounded-lg px-3 py-2 mt-1"
              placeholder="e.g. Premium LED Headlight Bulbs H11" />
          </div>

          <div>
            <label className="text-sm font-medium">Category *</label>
            <select name="category" required className="w-full border rounded-lg px-3 py-2 mt-1">
              <option value="">Select category...</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <textarea name="description" rows={4} className="w-full border rounded-lg px-3 py-2 mt-1"
              placeholder="Detailed product description..." />
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="installable" className="rounded" />
              <span className="text-sm">Can be installed</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="homeInstall" className="rounded" />
              <span className="text-sm">Home installation available</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="featured" className="rounded" />
              <span className="text-sm">Featured product</span>
            </label>
          </div>
        </div>

        {/* Variants */}
        <div className="bg-white rounded-xl border p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">Variants</h2>
            <button type="button" onClick={addVariant}
              className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-lg hover:bg-green-100">
              + Add Variant
            </button>
          </div>

          <div className="space-y-4">
            {variants.map((v, i) => (
              <div key={i} className="border rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium">Variant {i + 1}</span>
                  {variants.length > 1 && (
                    <button type="button" onClick={() => removeVariant(i)}
                      className="text-red-500 text-xs hover:underline">Remove</button>
                  )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <input value={v.name} onChange={(e) => updateVariant(i, 'name', e.target.value)}
                    placeholder="Variant Name" className="border rounded px-2 py-1.5 text-sm" />
                  <input value={v.sku} onChange={(e) => updateVariant(i, 'sku', e.target.value)}
                    placeholder="SKU *" className="border rounded px-2 py-1.5 text-sm" />
                  <input value={v.price} onChange={(e) => updateVariant(i, 'price', e.target.value)}
                    placeholder="Price (Rs) *" type="number" className="border rounded px-2 py-1.5 text-sm" />
                  <input value={v.color} onChange={(e) => updateVariant(i, 'color', e.target.value)}
                    placeholder="Color" className="border rounded px-2 py-1.5 text-sm" />
                  <input value={v.size} onChange={(e) => updateVariant(i, 'size', e.target.value)}
                    placeholder="Size" className="border rounded px-2 py-1.5 text-sm" />
                  <input value={v.brand} onChange={(e) => updateVariant(i, 'brand', e.target.value)}
                    placeholder="Brand" className="border rounded px-2 py-1.5 text-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading}
          className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-xl font-semibold disabled:opacity-50">
          {loading ? 'Creating...' : 'Create Product'}
        </button>
      </form>
    </div>
  )
}