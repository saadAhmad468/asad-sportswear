import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aurex_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem('aurex_user', JSON.stringify(user))
    else localStorage.removeItem('aurex_user')
  }, [user])

  const login = (email, password) => {
    const mockUser = {
      id: 1,
      name: 'Aurex Athlete',
      email,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
      phone: '+92 300 1234567',
      address: 'Lahore, Pakistan',
      memberSince: '2024',
    }
    setUser(mockUser)
    localStorage.setItem('aurex_token', 'mock-jwt-token')
    return mockUser
  }

  const signup = (data) => {
    const mockUser = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
      phone: data.phone || '',
      address: '',
      memberSince: new Date().getFullYear().toString(),
    }
    setUser(mockUser)
    localStorage.setItem('aurex_token', 'mock-jwt-token')
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('aurex_token')
  }

  const updateProfile = (updates) => setUser((prev) => ({ ...prev, ...updates }))

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
