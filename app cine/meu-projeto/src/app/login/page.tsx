'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { BackgroundDecoration } from '@/components/BackgroundDecoration'
import { BackButton } from '@/components/BackButton'
import { useAuthStore } from '@/store/authStore'

export default function LoginPage() {
  const router = useRouter()
  const userType = useAuthStore((state) => state.userType)
  const login = useAuthStore((state) => state.login)
  const [username, setUsername] = useState('12345678910')
  const [password, setPassword] = useState('rayray')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, userType }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Erro ao fazer login')
        setIsLoading(false)
        return
      }

      // Determina o tipo de usuário baseado na resposta da API
      const detectedUserType = data.user.type || (userType || 'client')
      login(detectedUserType, username)

      if (detectedUserType === 'client') {
        router.push('/movies')
      } else {
        router.push('/admin')
      }
    } catch (err) {
      setError('Erro ao conectar com o servidor')
      setIsLoading(false)
    }
  }

  return (
    <div className="screen-container relative">
      <BackgroundDecoration />
      <BackButton />
      <div className="screen-content max-w-md w-full px-5 z-10">
        <div className="bg-primary-purple rounded-2xl p-10 shadow-2xl relative">
          <div className="flex justify-center mb-10">
            <Logo className="max-w-[200px]" />
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group mb-6">
              <label htmlFor="username" className="input-label">
                CPF
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field"
                placeholder="Digite seu CPF"
                required
                autoComplete="username"
                aria-required="true"
                maxLength={11}
              />
            </div>

            <div className="input-group mb-6">
              <label htmlFor="password" className="input-label">
                Senha
              </label>
              <div className="password-input relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pr-12"
                  placeholder="Digite sua senha"
                  required
                  autoComplete="current-password"
                  aria-required="true"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle absolute right-4 top-1/2 -translate-y-1/2 bg-transparent border-none text-white cursor-pointer p-1 hover:text-accent-green flex items-center justify-center"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {error && (
              <div className="mb-4 text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            <div className="forgot-password text-left mb-6">
              <a
                href="#"
                className="text-white text-sm no-underline transition-colors duration-300 hover:text-accent-green"
              >
                Esqueceu sua senha?
              </a>
            </div>

            <div className="form-actions text-center">
              <button
                type="submit"
                disabled={isLoading}
                className="login-btn bg-gradient-to-br from-light-purple to-primary-purple text-white border-none rounded-xl px-8 py-4 text-lg font-semibold cursor-pointer transition-all duration-300 w-full shadow-lg hover:from-accent-green hover:to-light-purple hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
