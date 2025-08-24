import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('luxury_token')
    const userData = localStorage.getItem('luxury_user')
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('luxury_token')
        localStorage.removeItem('luxury_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock authentication logic
      if (email === 'demo@luxury.com' && password === 'password123') {
        const userData = {
          id: '1',
          name: 'Demo User',
          email: 'demo@luxury.com',
          role: 'customer',
          avatar: null
        }
        
        const token = 'mock_jwt_token_' + Date.now()
        
        localStorage.setItem('luxury_token', token)
        localStorage.setItem('luxury_user', JSON.stringify(userData))
        
        setUser(userData)
        return { success: true }
      } else if (email === 'admin@luxury.com' && password === 'admin123') {
        const userData = {
          id: '2',
          name: 'Admin User',
          email: 'admin@luxury.com',
          role: 'admin',
          avatar: null
        }
        
        const token = 'mock_admin_token_' + Date.now()
        
        localStorage.setItem('luxury_token', token)
        localStorage.setItem('luxury_user', JSON.stringify(userData))
        
        setUser(userData)
        return { success: true }
      } else {
        return { success: false, error: 'Invalid email or password' }
      }
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' }
    }
  }

  const register = async (name, email, password) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock registration logic
      const userData = {
        id: Date.now().toString(),
        name,
        email,
        role: 'customer',
        avatar: null
      }
      
      const token = 'mock_jwt_token_' + Date.now()
      
      localStorage.setItem('luxury_token', token)
      localStorage.setItem('luxury_user', JSON.stringify(userData))
      
      setUser(userData)
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Registration failed. Please try again.' }
    }
  }

  const logout = () => {
    localStorage.removeItem('luxury_token')
    localStorage.removeItem('luxury_user')
    setUser(null)
  }

  const updateProfile = async (updates) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const updatedUser = { ...user, ...updates }
      localStorage.setItem('luxury_user', JSON.stringify(updatedUser))
      setUser(updatedUser)
      
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Profile update failed. Please try again.' }
    }
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthProvider } 