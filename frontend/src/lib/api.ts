import axios from 'axios'
import { removeUserId } from './auth'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080',
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeUserId()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
