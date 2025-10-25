import axios from 'axios'
import { Cake, AuthResponse, LoginRequest, SignupRequest, CakeFilterRequest, PaymentIntentRequest } from '@/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authService = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post('/api/auth/login', credentials)
    return response.data
  },

  signup: async (data: SignupRequest): Promise<{ message: string }> => {
    const response = await api.post('/api/auth/signup', data)
    return response.data
  },
}

export const cakeService = {
  getAllCakes: async (): Promise<Cake[]> => {
    const response = await api.get('/api/cakes')
    return response.data
  },

  getCakeById: async (id: number): Promise<Cake> => {
    const response = await api.get(`/api/cakes/${id}`)
    return response.data
  },

  getFeaturedCakes: async (): Promise<Cake[]> => {
    const response = await api.get('/api/cakes/featured')
    return response.data
  },

  filterCakes: async (filters: CakeFilterRequest): Promise<Cake[]> => {
    const response = await api.post('/api/cakes/filter', filters)
    return response.data
  },
}

export const paymentService = {
  createPaymentIntent: async (data: PaymentIntentRequest): Promise<{ clientSecret: string; orderId: string }> => {
    const response = await api.post('/api/payment/create-payment-intent', data)
    return response.data
  },

  confirmPayment: async (paymentIntentId: string): Promise<{ message: string }> => {
    const response = await api.post(`/api/payment/confirm/${paymentIntentId}`)
    return response.data
  },
}

export default api
