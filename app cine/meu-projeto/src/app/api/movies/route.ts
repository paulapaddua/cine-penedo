import { NextResponse } from 'next/server'
import type { Movie } from '@/types'

// Mock data de filmes usando imagens locais
const movies: Movie[] = [
  {
    id: '1',
    title: 'Sonic',
    description: 'O ouriço mais rápido do mundo enfrenta novos desafios em uma aventura emocionante.',
    imageUrl: '/img/sonic.png',
    duration: 102,
    genre: 'Ação/Aventura',
    rating: 'L',
  },
  {
    id: '2',
    title: 'Auto',
    description: 'Uma história sobre carros e aventuras nas estradas da vida.',
    imageUrl: '/img/auto.png',
    duration: 95,
    genre: 'Ação',
    rating: '12',
  },
  {
    id: '3',
    title: 'Flow',
    description: 'Uma jornada única que explora os fluxos da vida e das escolhas.',
    imageUrl: '/img/flow.png',
    duration: 88,
    genre: 'Drama',
    rating: '14',
  },
  {
    id: '4',
    title: 'Ainda Estou Aqui',
    description: 'Uma história emocionante sobre superação e persistência.',
    imageUrl: '/img/aindaestouaqui.png',
    duration: 112,
    genre: 'Drama',
    rating: '12',
  },
  {
    id: '5',
    title: 'Filme',
    description: 'Uma narrativa cinematográfica única que celebra a arte do cinema.',
    imageUrl: '/img/filme.png',
    duration: 125,
    genre: 'Drama',
    rating: '14',
  },
]

export async function GET() {
  return NextResponse.json(movies)
}
