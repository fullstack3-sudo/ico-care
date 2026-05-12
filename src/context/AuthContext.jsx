import { createContext, useContext, useState } from 'react'
import { companiesDB } from '../data/mockData'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  function login(ruc, password) {
    const company = companiesDB[ruc]
    if (!company) { setError('RUC no encontrado.'); return false }
    if (company.password !== password) { setError('Contraseña incorrecta.'); return false }
    setError('')
    setUser({ ruc, ...company })
    return true
  }

  function logout() { setUser(null) }

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
