'use client'

import { useRouter } from 'next/navigation'

export function BackButton() {
  const router = useRouter()

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="back-button"
      aria-label="Voltar"
    >
      ←
    </button>
  )
}
