'use client'

import Image from 'next/image'
import { Cake } from '@/types'
import { useCart } from '@/context/CartContext'
import { FiShoppingCart, FiStar } from 'react-icons/fi'

interface CakeCardProps {
  cake: Cake
}

export default function CakeCard({ cake }: CakeCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(cake)
  }

  return (
    <div className="card">
      <div className="relative h-64 w-full">
        <Image
          src={cake.imageUrl}
          alt={cake.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {cake.featured && (
          <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full flex items-center space-x-1">
            <FiStar className="fill-current" />
            <span className="text-sm font-semibold">Featured</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{cake.name}</h3>
          <span className="text-primary-600 font-bold text-xl">${cake.price.toFixed(2)}</span>
        </div>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{cake.description}</p>
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs bg-gray-200 px-2 py-1 rounded">{cake.category}</span>
          <span className="text-xs text-gray-500">{cake.size}</span>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={cake.stockQuantity === 0}
          className={`w-full flex items-center justify-center space-x-2 py-2 rounded-lg font-medium transition ${
            cake.stockQuantity === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          <FiShoppingCart />
          <span>{cake.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
        </button>
      </div>
    </div>
  )
}
