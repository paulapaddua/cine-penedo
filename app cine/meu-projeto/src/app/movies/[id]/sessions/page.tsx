'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { BackgroundDecoration } from '@/components/BackgroundDecoration'
import { HeaderLogo } from '@/components/HeaderLogo'
import { Logo } from '@/components/Logo'
import { useAuthStore } from '@/store/authStore'
import { getMovieById, getMovieSessions } from '@/mocks/moviesMock'
import type { Session } from '@/types'

export default function MovieSessionsPage() {
  const params = useParams()
  const router = useRouter()
  const movieId = params.id as string
  const { isAuthenticated, userType } = useAuthStore()

  const movie = getMovieById(movieId)
  const sessions = getMovieSessions(movieId)

  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)

  if (!isAuthenticated || userType !== 'client') {
    router.push('/')
    return null
  }

  // Agrupar sessões por data
  const sessionsByDate = sessions.reduce((acc, session) => {
    if (!acc[session.date]) {
      acc[session.date] = []
    }
    acc[session.date].push(session)
    return acc
  }, {} as Record<string, Session[]>)

  // Formatar data para DD/MM/YYYY
  const formatDateShort = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  // Obter datas únicas
  const availableDates = Object.keys(sessionsByDate).sort()

  // Obter horários disponíveis para a data selecionada
  const availableTimes = selectedDate
    ? sessionsByDate[selectedDate]
        .map((s) => s.time)
        .filter((time, index, arr) => arr.indexOf(time) === index)
        .sort()
    : []

  // Quando uma data é selecionada, resetar o horário
  const handleDateSelect = (date: string) => {
    setSelectedDate(date)
    setSelectedTime(null)
    setSelectedSession(null)
  }

  // Quando um horário é selecionado, encontrar a sessão correspondente
  const handleTimeSelect = (time: string) => {
    if (!selectedDate) return

    setSelectedTime(time)
    const session = sessionsByDate[selectedDate].find((s) => s.time === time)
    setSelectedSession(session || null)
  }

  // Handler para confirmar seleção
  const handleConfirm = () => {
    if (selectedSession) {
      // Aqui você pode navegar para a página de seleção de assentos
      alert(
        `Sessão confirmada: ${selectedSession.date} às ${selectedSession.time} - ${selectedSession.room}`
      )
      // router.push(`/movies/${movieId}/seats/${selectedSession.id}`)
    }
  }

  if (!movie) {
    return (
      <div className="screen-container">
        <div className="text-xl">Filme não encontrado</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative py-8 px-5">
      <BackgroundDecoration />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Logo no topo central */}
        <div className="flex justify-center mb-8">
          <HeaderLogo />
        </div>

        {/* Card central com poster à esquerda e logo à direita */}
        <div className="bg-secondary-purple rounded-3xl overflow-hidden shadow-2xl mb-8 border border-light-purple/30">
          <div className="flex h-[400px] md:h-[500px]">
            {/* Lado esquerdo: Poster do filme */}
            <div className="relative w-1/2">
              <Image
                src={movie.imageUrl}
                alt={movie.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Lado direito: Logo e informações */}
            <div className="w-1/2 bg-primary-purple flex flex-col items-center justify-center p-8">
              <div className="mb-6">
                <Logo className="max-w-[180px]" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-2">
                {movie.title}
              </h2>
              <div className="flex gap-4 text-sm text-white/70 justify-center mt-4">
                <span>{movie.duration} min</span>
                <span>•</span>
                <span>{movie.genre}</span>
                <span>•</span>
                <span>{movie.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Botões de seleção de data */}
        {availableDates.length > 0 && (
          <div className="mb-6">
            <div className="flex gap-4 justify-center flex-wrap">
              {availableDates.map((date) => {
                const isSelected = selectedDate === date
                return (
                  <button
                    key={date}
                    onClick={() => handleDateSelect(date)}
                    className={`px-6 py-3 rounded-xl font-semibold text-base transition-all duration-300 ${
                      isSelected
                        ? 'bg-light-purple border-2 border-accent-green text-white shadow-lg scale-105'
                        : 'bg-primary-purple border-2 border-light-purple/50 text-white hover:bg-secondary-purple hover:border-light-purple'
                    }`}
                  >
                    {formatDateShort(date)}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Botões de seleção de horário */}
        {availableTimes.length > 0 && (
          <div className="mb-8">
            <div className="flex gap-4 justify-center flex-wrap">
              {availableTimes.map((time) => {
                const isSelected = selectedTime === time
                return (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className={`px-6 py-3 rounded-xl font-semibold text-base transition-all duration-300 ${
                      isSelected
                        ? 'bg-light-purple border-2 border-accent-green text-white shadow-lg scale-105'
                        : 'bg-primary-purple border-2 border-light-purple/50 text-white hover:bg-secondary-purple hover:border-light-purple'
                    }`}
                  >
                    {time}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Botões de ação */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.back()}
            className="px-8 py-4 rounded-xl font-semibold text-base bg-primary-purple border-2 border-light-purple/50 text-white hover:bg-secondary-purple hover:border-light-purple transition-all duration-300"
          >
            Voltar
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedSession}
            className={`px-8 py-4 rounded-xl font-semibold text-base border-2 transition-all duration-300 ${
              selectedSession
                ? 'bg-primary-purple border-accent-green text-white hover:bg-light-purple hover:shadow-lg shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                : 'bg-primary-purple/50 border-light-purple/30 text-white/50 cursor-not-allowed'
            }`}
          >
            Confirmar
          </button>
        </div>

        {/* Mostrar informações da sessão selecionada */}
        {selectedSession && (
          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm">
              Sala: {selectedSession.room} •{' '}
              {selectedSession.availableSeats} lugares disponíveis
            </p>
          </div>
        )}
      </div>
    </div>
  )
}