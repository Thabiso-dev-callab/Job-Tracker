import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import { User } from '../types'

export default function Login(){
  const { login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent){
    e.preventDefault()
    if (!email.includes('@')) { toast.error('Enter a valid email'); return }
    if (password.length < 6) { toast.error('Password must be at least 6 chars'); return }
    try {
      setLoading(true)
      const res = await api.get<User[]>('/users', { params: { email, password } })
      if (res.data.length){ login(res.data[0]); toast.success('Welcome back'); const last = localStorage.getItem('jt_last_link'); nav(last || '/home') }
      else toast.error('Invalid credentials')
    } catch { toast.error('Login failed') } finally { setLoading(false) }
  }

  return (
    <main className="container py-12">
      <div className="card max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <form onSubmit={submit} className="grid gap-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded"/>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="border p-2 rounded"/>
          <button className="px-4 py-2 bg-primary text-white rounded">{loading ? 'Logging...' : 'Login'}</button>
        </form>
        <p className="mt-3 text-sm">No account? <Link to="/register" className="text-primary">Create one</Link></p>
      </div>
    </main>
  )
}
