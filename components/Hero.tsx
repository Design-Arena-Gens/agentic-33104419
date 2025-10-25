'use client'

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-primary-600 to-pink-500 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Welcome to Sweet Delights
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Handcrafted cakes made with love, delivered to your door
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#cakes" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Browse Cakes
          </a>
        </div>
      </div>
    </div>
  )
}
