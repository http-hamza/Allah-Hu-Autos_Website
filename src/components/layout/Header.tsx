import Link from 'next/link'
import { Phone, MapPin, Clock, Search, User, ShoppingCart } from 'lucide-react'

export default function Header() {
  return (
    <header>
      {/* Top bar - business info */}
      <div className="bg-green-800 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <Phone size={14} /> 0321-1234567
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={14} /> Lahore & Quetta
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> 10 AM - 11 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-white shadow-md py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-bold text-green-800">Allahu Auto</span>
            <span className="text-xs text-gray-500">We Take Pride in Your Ride</span>
          </Link>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for products... (LED lights, seat covers, etc.)"
                className="w-full border border-gray-300 rounded-lg py-2 px-4 pr-10 focus:outline-none focus:border-green-500"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
            </div>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <Link href="/login" className="flex items-center gap-1 text-gray-700 hover:text-green-700">
              <User size={22} />
              <span className="hidden md:inline text-sm">Account</span>
            </Link>
            <Link href="/cart" className="flex items-center gap-1 text-gray-700 hover:text-green-700 relative">
              <ShoppingCart size={22} />
              <span className="hidden md:inline text-sm">Cart</span>
              {/* Cart count badge */}
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category navigation */}
      <nav className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-6 py-2 overflow-x-auto text-sm">
            <Link href="/categories/led-lights" className="text-gray-700 hover:text-green-700 whitespace-nowrap">LED Lights</Link>
            <Link href="/categories/seat-covers" className="text-gray-700 hover:text-green-700 whitespace-nowrap">Seat Covers</Link>
            <Link href="/categories/android-panels" className="text-gray-700 hover:text-green-700 whitespace-nowrap">Android Panels</Link>
            <Link href="/categories/car-mats" className="text-gray-700 hover:text-green-700 whitespace-nowrap">Car Mats</Link>
            <Link href="/categories/ambient-lights" className="text-gray-700 hover:text-green-700 whitespace-nowrap">Ambient Lights</Link>
            <Link href="/categories/body-kits" className="text-gray-700 hover:text-green-700 whitespace-nowrap">Body Kits</Link>
            <Link href="/categories/security-systems" className="text-gray-700 hover:text-green-700 whitespace-nowrap">Security Systems</Link>
            <Link href="/products" className="text-green-700 font-medium whitespace-nowrap">View All →</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}