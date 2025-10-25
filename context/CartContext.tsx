'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Cake, CartItem } from '@/types'

interface CartContextType {
  cart: CartItem[]
  addToCart: (cake: Cake, quantity?: number) => void
  removeFromCart: (cakeId: number) => void
  updateQuantity: (cakeId: number, quantity: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalItems: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (cake: Cake, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.cake.id === cake.id)
      if (existingItem) {
        return prevCart.map((item) =>
          item.cake.id === cake.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prevCart, { cake, quantity }]
    })
  }

  const removeFromCart = (cakeId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.cake.id !== cakeId))
  }

  const updateQuantity = (cakeId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cakeId)
      return
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.cake.id === cakeId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.cake.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
        getTotalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
