// frontend/lib/api.ts
import axios from "axios"
import Cookies from "js-cookie"

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Add a request interceptor to attach the JWT token
api.interceptors.request.use((config) => {
  const token = Cookies.get("token") // Read token from cookies
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
