import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserType = 'admin' | 'client' | null

interface AuthState {
  userType: UserType
  isAuthenticated: boolean
  username: string | null
  setUserType: (type: UserType) => void
  login: (type: UserType, username: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      userType: null,
      isAuthenticated: false,
      username: null,
      setUserType: (type) => set({ userType: type }),
      login: (type, username) =>
        set({
          userType: type,
          isAuthenticated: true,
          username,
        }),
      logout: () =>
        set({
          userType: null,
          isAuthenticated: false,
          username: null,
        }),
    }),
    {
      name: 'auth-storage',
    }
  )
)
