'use client'

import { useEffect, useState } from 'react'
import { Cake } from '@/types'
import { cakeService } from '@/services/api'
import CakeCard from '@/components/CakeCard'
import CakeFilters from '@/components/CakeFilters'
import Hero from '@/components/Hero'

export default function Home() {
  const [cakes, setCakes] = useState<Cake[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<any>({
    name: '',
    minPrice: undefined,
    maxPrice: undefined,
    featured: undefined,
    category: '',
    sortBy: ''
  })

  useEffect(() => {
    loadCakes()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  const loadCakes = async () => {
    try {
      setLoading(true)
      const data = await cakeService.filterCakes(filters)
      setCakes(data)
    } catch (error) {
      console.error('Error loading cakes:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Hero />
      
      <div className="container mx-auto px-4 py-12">
        <CakeFilters filters={filters} setFilters={setFilters} />
        
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <>
            {cakes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">No cakes found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cakes.map((cake) => (
                  <CakeCard key={cake.id} cake={cake} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
