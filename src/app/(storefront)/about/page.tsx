import { MapPin, Phone, Clock, Mail, Wrench, Truck, Shield, Star } from 'lucide-react'
import { BUSINESS_PHONE, BUSINESS_EMAIL, BUSINESS_HOURS } from '@/lib/constants'

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About Allahu Auto</h1>
        <p className="text-xl text-gray-500">We Take Pride in Your Ride</p>
      </div>

      {/* Story */}
      <div className="bg-white rounded-xl border p-8 mb-8">
        <h2 className="text-2xl font-bold mb-4">Our Story</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Allahu Auto is a premium car accessories business serving car enthusiasts across
          Pakistan. With branches in Lahore and Quetta, we offer the widest range of car
          accessories, professional installation services, and expert consultation.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Whether you&apos;re looking for LED headlights, android panels, seat covers, body kits,
          or ambient lights — we have everything to transform your vehicle. Our team of
          professional installers ensures every product is fitted perfectly.
        </p>
      </div>

      {/* Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {[
          { icon: Truck, title: 'Product Delivery', desc: 'Cash on delivery across Lahore & Quetta. Free delivery on orders above Rs 5,000.' },
          { icon: Wrench, title: 'Professional Installation', desc: 'Expert installation at our branches with warranty on fitting.' },
          { icon: Shield, title: 'Home Installation', desc: 'We come to your doorstep. Professional installation at your home or office.' },
          { icon: Star, title: 'Expert Consultation', desc: 'Not sure what you need? Book a free consultation with our experts.' },
        ].map((service) => (
          <div key={service.title} className="bg-white rounded-xl border p-6">
            <service.icon size={28} className="text-green-700 mb-3" />
            <h3 className="font-bold mb-2">{service.title}</h3>
            <p className="text-sm text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>

      {/* Branches */}
      <h2 className="text-2xl font-bold mb-4">Our Branches</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl border p-6">
          <h3 className="font-bold text-lg mb-3">📍 Lahore Branch</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p className="flex items-center gap-2"><MapPin size={16} /> Shop #12, Main Boulevard, Gulberg III, Lahore</p>
            <p className="flex items-center gap-2"><Phone size={16} /> 0321-1234567</p>
            <p className="flex items-center gap-2"><Clock size={16} /> {BUSINESS_HOURS}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border p-6">
          <h3 className="font-bold text-lg mb-3">📍 Quetta Branch</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p className="flex items-center gap-2"><MapPin size={16} /> Shop #5, Jinnah Road, Quetta</p>
            <p className="flex items-center gap-2"><Phone size={16} /> 0333-7654321</p>
            <p className="flex items-center gap-2"><Clock size={16} /> {BUSINESS_HOURS}</p>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6 text-sm">
          <p className="flex items-center justify-center gap-2">
            <Phone size={18} className="text-green-700" /> {BUSINESS_PHONE}
          </p>
          <p className="flex items-center justify-center gap-2">
            <Mail size={18} className="text-green-700" /> {BUSINESS_EMAIL}
          </p>
          <p className="flex items-center justify-center gap-2">
            <Clock size={18} className="text-green-700" /> {BUSINESS_HOURS}
          </p>
        </div>
      </div>
    </div>
  )
}