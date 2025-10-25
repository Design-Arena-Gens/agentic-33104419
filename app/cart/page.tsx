'use client'

import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from 'react-icons/fi'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <FiShoppingBag className="text-6xl text-gray-300 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">Add some delicious cakes to get started!</p>
        <Link href="/" className="btn-primary">
          Browse Cakes
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.cake.id} className="bg-white rounded-lg shadow-md p-4 flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={item.cake.imageUrl}
                    alt={item.cake.name}
                    fill
                    className="object-cover rounded"
                  />
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-lg font-bold text-gray-800">{item.cake.name}</h3>
                  <p className="text-sm text-gray-600">{item.cake.category}</p>
                  <p className="text-primary-600 font-bold mt-1">${item.cake.price.toFixed(2)}</p>
                </div>
                
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeFromCart(item.cake.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 className="text-xl" />
                  </button>
                  
                  <div className="flex items-center space-x-2 border border-gray-300 rounded">
                    <button
                      onClick={() => updateQuantity(item.cake.id, item.quantity - 1)}
                      className="px-2 py-1 hover:bg-gray-100"
                    >
                      <FiMinus />
                    </button>
                    <span className="px-3 font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.cake.id, item.quantity + 1)}
                      className="px-2 py-1 hover:bg-gray-100"
                    >
                      <FiPlus />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>$5.00</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary-600">${(getTotalPrice() + 5).toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <Link href="/checkout" className="block w-full btn-primary text-center">
              Proceed to Checkout
            </Link>
            
            <Link href="/" className="block w-full btn-secondary text-center mt-3">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
