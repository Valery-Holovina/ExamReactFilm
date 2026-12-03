
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('ghibli-user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const [token, setToken] = useState(() => {
    return localStorage.getItem('ghibli-token') || null
  })

  async function login(username, password) {
    const response = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username,
        password,
        expiresInMins: 30
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Помилка входу')
    }

    localStorage.setItem('ghibli-user', JSON.stringify(data))
    localStorage.setItem('ghibli-token', data.accessToken)

    setUser(data)
    setToken(data.accessToken)

    return data
  }

  function logout() {
    localStorage.removeItem('ghibli-user')
    localStorage.removeItem('ghibli-token')

    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
