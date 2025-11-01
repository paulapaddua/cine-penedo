'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { BackgroundDecoration } from '@/components/BackgroundDecoration'
import { useAuthStore } from '@/store/authStore'

export default function AdminPage() {
  const router = useRouter()
  const { isAuthenticated, userType, username, logout } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated || userType !== 'admin') {
      router.push('/')
    }
  }, [isAuthenticated, userType, router])

  if (!isAuthenticated || userType !== 'admin') {
    return null
  }

  return (
    <div className="min-h-screen relative py-12 px-5">
      <BackgroundDecoration />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Painel Administrativo
        </h1>
        <p className="text-white/70 text-lg mb-8">
          Bem-vindo, {username}!
        </p>
        <div className="bg-secondary-purple rounded-xl p-8 shadow-xl">
          <p className="text-white/80">
            Área administrativa - Funcionalidades de gerenciamento estarão
            disponíveis em breve.
          </p>
        </div>
        <button
          onClick={logout}
          className="btn-primary mt-8"
          aria-label="Sair"
        >
          Sair
        </button>
      </div>
    </div>
  )
}
