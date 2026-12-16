import { createContext, useContext, useState } from 'react'

// FRONTEND SIMULATION: users and passwords are kept in localStorage in plain text.
// Replace these functions with API calls to the Node/Express backend later.
const USERS_KEY = 'labha_users'
const SESSION_KEY = 'labha_session'
const DEMO_USER = { name: 'Demo User', email: 'demo@labha.app', password: 'demo1234' }

const AuthContext = createContext(null)

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION_KEY, null))

  const getUsers = () => {
    const users = read(USERS_KEY, [])
    return users.some((u) => u.email === DEMO_USER.email) ? users : [DEMO_USER, ...users]
  }

  const startSession = (found) => {
    const session = { name: found.name, email: found.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
  }

  // Each function returns { ok: true } or { ok: false, error: '...' }
  const login = async (email, password) => {
    await wait(600)
    const found = getUsers().find((u) => u.email === email.toLowerCase() && u.password === password)
    if (!found) return { ok: false, error: 'Email or password is incorrect.' }
    startSession(found)
    return { ok: true }
  }

  const register = async (name, email, password) => {
    await wait(600)
    const users = getUsers()
    if (users.some((u) => u.email === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const newUser = { name, email: email.toLowerCase(), password }
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]))
    startSession(newUser)
    return { ok: true }
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
