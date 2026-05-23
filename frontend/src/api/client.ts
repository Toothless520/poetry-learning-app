import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({ baseURL: API_BASE })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const poemApi = {
  list: (params: Record<string, any> = {}) => api.get('/poems', { params }),
  detail: (id: number) => api.get(`/poems/${id}`),
  poemOfDay: () => api.get('/poem-of-day'),
}

export const analysisApi = {
  analyze: (poem_id: number, refresh = false) =>
    api.post('/analyze', { poem_id, refresh }),
}

export const writingApi = {
  score: (poem_id: number, user_content: string) =>
    api.post('/score-writing', { poem_id, user_content }),
}

export const checkinApi = {
  checkin: (user_id: number, poem_id: number) =>
    api.post('/checkin', { user_id, poem_id }),
  stats: (user_id: number) => api.get('/user/stats', { params: { user_id } }),
  userCheckins: (user_id: number) =>
    api.get('/user/checkins', { params: { user_id, year: 2026, month: 5 } }),
  userWritings: (user_id: number) =>
    api.get('/user/writings', { params: { user_id, limit: 20 } }),
}

export const authApi = {
  register: (username: string, password: string, role = 'child', grade = 1) =>
    api.post('/auth/register', { username, password, role, grade }),
  login: (username: string, password: string) =>
    api.post('/auth/login', { username, password }),
}

export default api
