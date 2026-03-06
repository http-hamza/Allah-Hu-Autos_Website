export default function WhyChooseUs() {
  const features = [
    { icon: '🏪', title: '2 Branches', desc: 'Lahore & Quetta locations' },
    { icon: '🔧', title: 'Expert Installation', desc: 'Professional fitting service' },
    { icon: '🏠', title: 'Home Service', desc: 'We come to your doorstep' },
    { icon: '💰', title: 'Cash on Delivery', desc: 'Pay when you receive' },
    { icon: '✅', title: 'Quality Products', desc: 'Tested and verified items' },
    { icon: '📞', title: '10AM - 11PM', desc: 'Extended support hours' },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold text-center mb-8">Why Choose Allahu Auto?</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {features.map((item) => (
          <div key={item.title} className="text-center p-4 rounded-xl border hover:shadow-md transition">
            <div className="text-3xl mb-2">{item.icon}</div>
            <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
            <p className="text-xs text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}