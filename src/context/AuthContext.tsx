import React, { createContext, useContext, useEffect, useState } from 'react'
import { User } from '../types'

interface AuthContextType {
  user: User | null
  login: (u: User) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(()=>{
    const saved = localStorage.getItem('jt_user_v1')
    if (saved) setUser(JSON.parse(saved))
  }, [])

  const login = (u: User) => { setUser(u); localStorage.setItem('jt_user_v1', JSON.stringify(u)) }
  const logout = () => { setUser(null); localStorage.removeItem('jt_user_v1') }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
