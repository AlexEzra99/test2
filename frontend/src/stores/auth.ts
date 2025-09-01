import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '@/services/api'

interface AuthResponse {
  token: string
  email: string
  expiresAt: string
}

interface LoginData {
  email: string
  password: string
}

interface RegisterData {
  email: string
  password: string
  confirmPassword: string
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<string | null>(localStorage.getItem('user'))

  const isAuthenticated = computed(() => !!token.value)

  const login = async (data: LoginData): Promise<boolean> => {
    try {
      const response = await api.post<AuthResponse>('/auth/login', data)
      const { token: newToken, email } = response.data
      
      token.value = newToken
      user.value = email
      
      localStorage.setItem('token', newToken)
      localStorage.setItem('user', email)
      
      // Set token in axios headers
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      
      return true
    } catch (error) {
      console.error('Login failed:', error)
      return false
    }
  }

  const register = async (data: RegisterData): Promise<boolean> => {
    try {
      const response = await api.post<AuthResponse>('/auth/register', data)
      const { token: newToken, email } = response.data
      
      token.value = newToken
      user.value = email
      
      localStorage.setItem('token', newToken)
      localStorage.setItem('user', email)
      
      // Set token in axios headers
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      
      return true
    } catch (error) {
      console.error('Registration failed:', error)
      return false
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // Remove token from axios headers
    delete api.defaults.headers.common['Authorization']
  }

  const initializeAuth = () => {
    if (token.value) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    logout,
    initializeAuth
  }
})
