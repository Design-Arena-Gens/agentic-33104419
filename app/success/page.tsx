'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { FiCheckCircle } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const { clearCart } = useCart()

  useEffect(() => {
    clearCart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="container mx-auto px-4 py-20 text-center">
      <FiCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Payment Successful!</h1>
      <p className="text-xl text-gray-600 mb-2">Thank you for your order.</p>
      {orderId && (
        <p className="text-gray-500 mb-8">Order ID: {orderId}</p>
      )}
      <p className="text-gray-600 mb-8">
        Your delicious cakes are being prepared and will be delivered soon!
      </p>
      <Link href="/" className="btn-primary">
        Continue Shopping
      </Link>
    </div>
  )
}
