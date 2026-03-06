'use client'

import { useState, useEffect } from 'react'

// Delays a value from updating until user stops typing
// Useful for search — don't search on every keystroke,
// wait until user pauses for 300ms
//
// Usage:
//   const [search, setSearch] = useState('')
//   const debouncedSearch = useDebounce(search, 300)
//   // debouncedSearch only updates 300ms after user stops typing

export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // If value changes again before delay, cancel previous timer
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}