// Helper functions used across the project

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Combines Tailwind classes safely (avoids conflicts)
// Usage: cn("bg-red-500", "bg-blue-500") → "bg-blue-500" (no conflict)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format price to Pakistani Rupees
export function formatPrice(price: number): string {
  return `Rs ${price.toLocaleString()}`
}

// Create URL-friendly slug from text
// "Premium LED Headlight" → "premium-led-headlight"
export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Truncate text to a certain length
// "This is a very long text" → "This is a very..."
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length) + '...'
}

// Format date to readable string
// "2026-03-06T14:30:00Z" → "March 6, 2026"
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Format date with time
// "2026-03-06T14:30:00Z" → "March 6, 2026 at 2:30 PM"
export function formatDateTime(date: string): string {
  return new Date(date).toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

// Calculate discount percentage
export function getDiscountPercent(original: number, current: number): number {
  if (original <= current) return 0
  return Math.round(((original - current) / original) * 100)
}

// Generate order number
export function generateOrderNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const random = String(Math.floor(Math.random() * 9999)).padStart(4, '0')
  return `AAO-${date}-${random}`
}

// Generate booking number
export function generateBookingNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const random = String(Math.floor(Math.random() * 9999)).padStart(4, '0')
  return `BK-${date}-${random}`
}