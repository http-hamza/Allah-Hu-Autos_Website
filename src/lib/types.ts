// ============================================
// All TypeScript types in one place
// ============================================

export type VehicleMake = {
  id: string
  name: string
  logo_url: string | null
  sort_order: number
}

export type VehicleModel = {
  id: string
  make_id: string
  name: string
}

export type Vehicle = {
  id: string
  model_id: string
  year_start: number
  year_end: number | null
  body_type: string | null
  model?: VehicleModel & { make?: VehicleMake }
}

export type Category = {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  parent_id: string | null
  sort_order: number
  is_active: boolean
}

export type Product = {
  id: string
  category_id: string
  name: string
  slug: string
  description: string | null
  short_desc: string | null
  base_price: number
  is_active: boolean
  is_featured: boolean
  is_installable: boolean
  home_install: boolean
  tags: string[] | null
  created_at: string
  updated_at: string
  category?: Category
  variants?: ProductVariant[]
  images?: ProductImage[]
  compatibility?: ProductCompatibility[]
}

export type ProductVariant = {
  id: string
  product_id: string
  sku: string
  name: string
  price: number
  compare_at_price: number | null
  color: string | null
  size: string | null
  material: string | null
  brand: string | null
  is_active: boolean
}

export type ProductImage = {
  id: string
  product_id: string
  variant_id: string | null
  url: string
  alt_text: string | null
  sort_order: number
  is_primary: boolean
}

export type ProductCompatibility = {
  id: string
  product_id: string
  variant_id: string | null
  vehicle_id: string | null
  model_id: string | null
  make_id: string | null
  is_universal: boolean
  vehicle?: Vehicle
}

export type Branch = {
  id: string
  name: string
  city: string
  address: string
  phone: string | null
  opening_time: string
  closing_time: string
  is_active: boolean
}

export type Inventory = {
  id: string
  variant_id: string
  branch_id: string
  quantity: number
  low_stock_threshold: number
  variant?: ProductVariant
  branch?: Branch
}

export type Profile = {
  id: string
  full_name: string | null
  phone: string | null
  role: 'customer' | 'admin' | 'staff' | 'installer'
  avatar_url: string | null
}

export type UserAddress = {
  id: string
  user_id: string
  label: string
  address_line: string
  city: string
  postal_code: string | null
  is_default: boolean
}

export type UserVehicle = {
  id: string
  user_id: string
  vehicle_id: string
  nickname: string | null
  is_default: boolean
  vehicle?: Vehicle
}

export type Order = {
  id: string
  order_number: string
  user_id: string
  branch_id: string
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  fulfillment: 'delivery_only' | 'delivery_with_install' | 'home_installation'
  shipping_name: string | null
  shipping_phone: string | null
  shipping_address: string | null
  shipping_city: string | null
  subtotal: number
  install_total: number
  delivery_fee: number
  grand_total: number
  payment_method: string
  payment_status: 'unpaid' | 'paid' | 'refunded'
  notes: string | null
  placed_at: string
  confirmed_at: string | null
  delivered_at: string | null
  items?: OrderItem[]
  branch?: Branch
}

export type OrderItem = {
  id: string
  order_id: string
  variant_id: string
  product_name: string
  variant_name: string | null
  quantity: number
  unit_price: number
  line_total: number
  install_requested: boolean
  install_charge: number
  install_type: 'branch' | 'home' | null
}

export type Booking = {
  id: string
  booking_number: string
  user_id: string
  branch_id: string
  order_id: string | null
  booking_type: 'installation' | 'home_installation' | 'consultation'
  status: 'requested' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  preferred_date: string
  preferred_time: string
  address: string | null
  notes: string | null
  created_at: string
  branch?: Branch
  order?: Order
}

export type Review = {
  id: string
  product_id: string
  user_id: string
  rating: number
  title: string | null
  body: string | null
  is_approved: boolean
  created_at: string
  user?: Profile
  product?: Product
}