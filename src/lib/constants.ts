// All constant values used across the app

export const SITE_NAME = 'Allahu Auto'
export const SITE_TAGLINE = 'We Take Pride in Your Ride'
export const SITE_URL = 'https://allahuauto.pk'

// Business info
export const BUSINESS_PHONE = '0321-1234567'
export const BUSINESS_EMAIL = 'info@allahuauto.pk'
export const BUSINESS_HOURS = '10:00 AM - 11:00 PM'

// Locations
export const CITIES = ['Lahore', 'Quetta'] as const

// Order statuses with labels and colors
export const ORDER_STATUSES = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700' },
  processing: { label: 'Processing', color: 'bg-purple-100 text-purple-700' },
  shipped: { label: 'Shipped', color: 'bg-indigo-100 text-indigo-700' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700' },
} as const

// Booking statuses
export const BOOKING_STATUSES = {
  requested: { label: 'Requested', color: 'bg-yellow-100 text-yellow-700' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700' },
  in_progress: { label: 'In Progress', color: 'bg-purple-100 text-purple-700' },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700' },
  no_show: { label: 'No Show', color: 'bg-gray-100 text-gray-700' },
} as const

// Fulfillment types
export const FULFILLMENT_TYPES = {
  delivery_only: { label: 'Delivery Only', icon: '📦' },
  delivery_with_install: { label: 'Delivery + Installation', icon: '🔧' },
  home_installation: { label: 'Home Installation', icon: '🏠' },
} as const

// Delivery fee logic
export const FREE_DELIVERY_THRESHOLD = 5000 // Free delivery above Rs 5000
export const DELIVERY_FEE = 200 // Rs 200 delivery fee

// Pagination
export const PRODUCTS_PER_PAGE = 12
export const ORDERS_PER_PAGE = 20