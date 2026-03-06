import VehicleSelector from '@/components/vehicle/VehicleSelector'

export default function HeroBanner() {
  return (
    <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          We Take Pride in Your Ride
        </h1>
        <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
          Premium car accessories, professional installation & home service.
          Serving Lahore & Quetta.
        </p>
        <div className="max-w-2xl mx-auto">
          <VehicleSelector />
        </div>
      </div>
    </section>
  )
}