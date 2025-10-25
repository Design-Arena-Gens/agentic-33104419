'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { FiShoppingCart, FiUser, FiLogOut } from 'react-icons/fi'
import { GiCakeSlice } from 'react-icons/gi'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const { getTotalItems } = useCart()

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <GiCakeSlice className="text-4xl text-primary-600" />
            <span className="text-2xl font-bold text-primary-600">Sweet Delights</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium transition">
              Home
            </Link>
            
            <Link href="/cart" className="relative text-gray-700 hover:text-primary-600 transition">
              <FiShoppingCart className="text-2xl" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">{user?.username}</span>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition"
                >
                  <FiLogOut className="text-xl" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition"
              >
                <FiUser className="text-xl" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
