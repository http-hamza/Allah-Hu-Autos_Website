'use client'

import { useState } from 'react'
import { Menu, X, Home, Grid3X3, Package, Phone, User } from 'lucide-react'
import Link from 'next/link'

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/products', label: 'All Products', icon: Package },
    { href: '/categories/led-lights', label: 'LED Lights', icon: Grid3X3 },
    { href: '/categories/seat-covers', label: 'Seat Covers', icon: Grid3X3 },
    { href: '/categories/android-panels', label: 'Android Panels', icon: Grid3X3 },
    { href: '/categories/body-kits', label: 'Body Kits', icon: Grid3X3 },
    { href: '/categories/ambient-lights', label: 'Ambient Lights', icon: Grid3X3 },
    { href: '/about', label: 'About Us', icon: Phone },
    { href: '/account', label: 'My Account', icon: User },
  ]

  return (
    <div className="md:hidden">
      {/* Hamburger button */}
      <button onClick={() => setIsOpen(true)} className="p-2">
        <Menu size={24} />
      </button>

      {/* Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-bold text-green-800">Allahu Auto</span>
              <button onClick={() => setIsOpen(false)}>
                <X size={24} />
              </button>
            </div>

            {/* Links */}
            <nav className="p-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-700"
                >
                  <link.icon size={18} />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}