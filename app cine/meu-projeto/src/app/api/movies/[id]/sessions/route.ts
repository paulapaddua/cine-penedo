import { NextRequest, NextResponse } from 'next/server'
import type { Session } from '@/types'

// Mock data de sessões
const sessions: Record<string, Session[]> = {
  '1': [
    {
      id: 's1',
      movieId: '1',
      date: '2024-12-20',
      time: '14:00',
      availableSeats: 45,
      totalSeats: 50,
      room: 'Sala 1',
    },
    {
      id: 's2',
      movieId: '1',
      date: '2024-12-20',
      time: '17:00',
      availableSeats: 32,
      totalSeats: 50,
      room: 'Sala 1',
    },
    {
      id: 's3',
      movieId: '1',
      date: '2024-12-20',
      time: '20:00',
      availableSeats: 12,
      totalSeats: 50,
      room: 'Sala 1',
    },
    {
      id: 's4',
      movieId: '1',
      date: '2024-12-21',
      time: '14:00',
      availableSeats: 50,
      totalSeats: 50,
      room: 'Sala 2',
    },
    {
      id: 's5',
      movieId: '1',
      date: '2024-12-21',
      time: '17:30',
      availableSeats: 38,
      totalSeats: 50,
      room: 'Sala 2',
    },
  ],
  '2': [
    {
      id: 's6',
      movieId: '2',
      date: '2024-12-20',
      time: '15:00',
      availableSeats: 20,
      totalSeats: 50,
      room: 'Sala 3',
    },
    {
      id: 's7',
      movieId: '2',
      date: '2024-12-20',
      time: '19:00',
      availableSeats: 5,
      totalSeats: 50,
      room: 'Sala 3',
    },
    {
      id: 's8',
      movieId: '2',
      date: '2024-12-21',
      time: '16:00',
      availableSeats: 42,
      totalSeats: 50,
      room: 'Sala 3',
    },
  ],
  '3': [
    {
      id: 's9',
      movieId: '3',
      date: '2024-12-20',
      time: '13:00',
      availableSeats: 48,
      totalSeats: 50,
      room: 'Sala 4',
    },
    {
      id: 's10',
      movieId: '3',
      date: '2024-12-20',
      time: '16:00',
      availableSeats: 35,
      totalSeats: 50,
      room: 'Sala 4',
    },
    {
      id: 's11',
      movieId: '3',
      date: '2024-12-21',
      time: '14:00',
      availableSeats: 50,
      totalSeats: 50,
      room: 'Sala 4',
    },
  ],
  '4': [
    {
      id: 's12',
      movieId: '4',
      date: '2024-12-20',
      time: '18:00',
      availableSeats: 28,
      totalSeats: 50,
      room: 'Sala 1',
    },
    {
      id: 's13',
      movieId: '4',
      date: '2024-12-21',
      time: '15:00',
      availableSeats: 45,
      totalSeats: 50,
      room: 'Sala 1',
    },
    {
      id: 's14',
      movieId: '4',
      date: '2024-12-21',
      time: '20:00',
      availableSeats: 18,
      totalSeats: 50,
      room: 'Sala 1',
    },
  ],
  '5': [
    {
      id: 's15',
      movieId: '5',
      date: '2024-12-20',
      time: '21:00',
      availableSeats: 15,
      totalSeats: 50,
      room: 'Sala 2',
    },
    {
      id: 's16',
      movieId: '5',
      date: '2024-12-21',
      time: '19:00',
      availableSeats: 30,
      totalSeats: 50,
      room: 'Sala 2',
    },
  ],
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const movieSessions = sessions[id] || []
  return NextResponse.json(movieSessions)
}
