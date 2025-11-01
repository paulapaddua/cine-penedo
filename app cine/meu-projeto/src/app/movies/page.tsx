'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { BackgroundDecoration } from '@/components/BackgroundDecoration'
import { MovieCarousel } from '@/components/MovieCarousel'
import { useAuthStore } from '@/store/authStore'

export default function MoviesPage() {
  const router = useRouter()
  const { isAuthenticated, userType, logout } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated || userType !== 'client') {
      router.push('/')
    }
  }, [isAuthenticated, userType, router])

  if (!isAuthenticated || userType !== 'client') {
    return null
  }

  return (
    <div className="min-h-screen relative py-12 px-5">
      <BackgroundDecoration />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Filmes em Cartaz</h1>
          <button
            onClick={logout}
            className="btn-primary"
            aria-label="Sair"
          >
            Sair
          </button>
        </div>
        <div className="mb-4">
          <p className="text-white/70">
            Clique em um filme para ver os horários disponíveis
          </p>
        </div>
        <MovieCarousel />
      </div>
    </div>
  )
}
