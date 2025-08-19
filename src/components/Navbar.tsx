import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth()
  const nav = useNavigate()
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-10 border-b">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-extrabold text-primary">Job<span className="text-accent">ly</span></Link>
          <span className="hidden sm:block text-sm text-gray-500">Your fast job tracker</span>
        </div>
        <nav className="flex items-center gap-2">
          <Link to="/landing" className="px-3 py-1 text-sm hover:underline">Landing</Link>
          {user && <Link to="/home" className="px-3 py-1 text-sm hover:underline">Home</Link>}
          {user && <Link to="/dashboard" className="px-3 py-1 text-sm hover:underline">Dashboard</Link>}
          {!user ? (
            <>
              <Link to="/login" className="px-3 py-1 text-white bg-primary rounded">Login</Link>
              <Link to="/register" className="px-3 py-1 text-white bg-accent rounded">Register</Link>
            </>
          ) : (
            <button onClick={()=>{ logout(); nav('/login') }} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
          )}
        </nav>
      </div>
    </header>
  )
}
