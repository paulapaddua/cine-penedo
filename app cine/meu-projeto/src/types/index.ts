export interface Movie {
  id: string
  title: string
  description: string
  imageUrl: string
  duration: number
  genre: string
  rating: string
}

export interface Session {
  id: string
  movieId: string
  date: string
  time: string
  availableSeats: number
  totalSeats: number
  room: string
}

export interface User {
  username: string
  password: string
  type: 'admin' | 'client'
}