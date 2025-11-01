'use client'

import { useRouter } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { BackgroundDecoration } from '@/components/BackgroundDecoration'
import { BackButton } from '@/components/BackButton'
import { useAuthStore } from '@/store/authStore'

export default function UserTypePage() {
  const router = useRouter()
  const setUserType = useAuthStore((state) => state.setUserType)

  const handleUserTypeSelect = (type: 'admin' | 'client') => {
    setUserType(type)
    router.push('/login')
  }

  return (
    <div className="screen-container relative">
      <BackgroundDecoration />
      <BackButton />
      <div className="screen-content max-w-md w-full text-center px-5 z-10">
        <div className="flex justify-center mb-12">
          <Logo className="max-w-[200px]" />
        </div>
        <div className="flex flex-col gap-5 mt-10">
          <button
            type="button"
            onClick={() => handleUserTypeSelect('admin')}
            className="btn-secondary"
            aria-label="Entrar como Administrador"
          >
            <span>Administrador</span>
            <div className="arrow-right w-0 h-0 border-t-[6px] border-b-[6px] border-l-[8px] border-transparent border-l-accent-green" />
          </button>

          <button
            type="button"
            onClick={() => handleUserTypeSelect('client')}
            className="btn-secondary"
            aria-label="Entrar como Cliente"
          >
            <span>Cliente</span>
            <div className="arrow-right w-0 h-0 border-t-[6px] border-b-[6px] border-l-[8px] border-transparent border-l-accent-green" />
          </button>
        </div>
      </div>
    </div>
  )
}
