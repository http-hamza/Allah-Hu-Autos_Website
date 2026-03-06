import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Allahu Auto</h3>
          <p className="text-sm text-gray-400 mb-4">We Take Pride in Your Ride</p>
          <p className="text-sm">
            Premium car accessories, installation services, and expert consultation
            for all vehicle types.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/products" className="hover:text-white">All Products</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/booking" className="hover:text-white">Book Appointment</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-semibold mb-4">Popular Categories</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/categories/led-lights" className="hover:text-white">LED Lights</Link></li>
            <li><Link href="/categories/android-panels" className="hover:text-white">Android Panels</Link></li>
            <li><Link href="/categories/seat-covers" className="hover:text-white">Seat Covers</Link></li>
            <li><Link href="/categories/body-kits" className="hover:text-white">Body Kits</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} /> 0321-1234567
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> info@allahuauto.pk
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5" /> Lahore & Quetta
            </li>
            <li className="flex items-center gap-2">
              <Clock size={16} /> 10:00 AM - 11:00 PM
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-gray-700 text-center text-sm text-gray-500">
        © 2026 Allahu Auto. All rights reserved.
      </div>
    </footer>
  )
}