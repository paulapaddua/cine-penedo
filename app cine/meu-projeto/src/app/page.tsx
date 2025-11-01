'use client'

import { useRouter } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { BackgroundDecoration } from '@/components/BackgroundDecoration'

export default function HomePage() {
  const router = useRouter()

  const handleLoginClick = () => {
    router.push('/user-type')
  }

  return (
    <div className="screen-container relative">
      <BackgroundDecoration />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-8">
        <Logo />
        <button
          type="button"
          onClick={handleLoginClick}
          className="btn-primary text-lg px-7 py-4 shadow-lg"
          aria-label="Fazer login"
        >
          Login
          <div className="arrow-down w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-transparent border-t-accent-green" />
        </button>
      </div>
    </div>
  )
}
