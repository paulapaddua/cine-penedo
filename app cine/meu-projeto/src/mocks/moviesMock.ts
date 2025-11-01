import type { Movie, Session } from '@/types'

// Sessões mockadas para cada filme
const sessionsByMovie: Record<string, Session[]> = {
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
}

// Array de filmes mockados usando imagens locais da pasta public/img
export const moviesMock: Movie[] = [
  {
    id: '1',
    title: 'Filme 1',
    description: 'Uma aventura emocionante que vai te prender do início ao fim.',
    imageUrl: '/img/sonic.png',
    duration: 102,
    genre: 'Ação/Aventura',
    rating: 'L',
  },
  {
    id: '2',
    title: 'Filme 2',
    description: 'Uma história que explora os limites da imaginação e da realidade.',
    imageUrl: '/img/auto.png',
    duration: 95,
    genre: 'Ação',
    rating: '12',
  },
  {
    id: '3',
    title: 'Filme 3',
    description: 'Um drama envolvente sobre escolhas e consequências.',
    imageUrl: '/img/flow.png',
    duration: 88,
    genre: 'Drama',
    rating: '14',
  },
  {
    id: '4',
    title: 'Filme 4',
    description: 'Uma narrativa única que celebra a vida e a superação.',
    imageUrl: '/img/aindaestouaqui.png',
    duration: 112,
    genre: 'Drama',
    rating: '12',
  },
]

// Função helper para obter sessões de um filme
export function getMovieSessions(movieId: string): Session[] {
  return sessionsByMovie[movieId] || []
}

// Função helper para obter um filme por ID
export function getMovieById(id: string): Movie | undefined {
  return moviesMock.find((movie) => movie.id === id)
}
