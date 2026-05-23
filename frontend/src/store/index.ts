import { create } from 'zustand'

interface UserState {
  userId: number | null
  username: string
  token: string
  isLoggedIn: boolean
  setUser: (id: number, name: string, token: string) => void
  logout: () => void
}

export const useUserStore = create<UserState>((set) => ({
  userId: Number(localStorage.getItem('userId')) || null,
  username: localStorage.getItem('username') || '',
  token: localStorage.getItem('token') || '',
  isLoggedIn: !!localStorage.getItem('token'),
  setUser: (id, name, token) => {
    localStorage.setItem('userId', String(id))
    localStorage.setItem('username', name)
    localStorage.setItem('token', token)
    set({ userId: id, username: name, token, isLoggedIn: true })
  },
  logout: () => {
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    localStorage.removeItem('token')
    set({ userId: null, username: '', token: '', isLoggedIn: false })
  },
}))
