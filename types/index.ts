export interface Cake {
  id: number
  name: string
  description: string
  price: number
  imageUrl: string
  category: string
  featured: boolean
  stockQuantity: number
  flavor: string
  size: string
}

export interface User {
  id: number
  username: string
  email: string
  roles: string[]
}

export interface AuthResponse {
  token: string
  type: string
  id: number
  username: string
  email: string
  roles: string[]
}

export interface LoginRequest {
  username: string
  password: string
}

export interface SignupRequest {
  username: string
  email: string
  password: string
}

export interface CartItem {
  cake: Cake
  quantity: number
}

export interface CakeFilterRequest {
  name?: string
  minPrice?: number
  maxPrice?: number
  featured?: boolean
  category?: string
  sortBy?: string
}

export interface PaymentIntentRequest {
  items: {
    cakeId: number
    quantity: number
  }[]
  email: string
  shippingAddress: string
  phone: string
}
