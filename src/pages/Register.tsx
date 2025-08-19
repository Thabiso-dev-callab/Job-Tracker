import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api'
import { User } from '../types'

export default function Register(){
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent){
    e.preventDefault()
    if (!email.includes('@')) { toast.error('Enter valid email'); return }
    if (password.length < 6) { toast.error('Password must be at least 6 chars'); return }
    if (password !== confirm) { toast.error('Passwords do not match'); return }
    try {
      setLoading(true)
      const existing = await api.get<User[]>('/users', { params: { email } })
      if (existing.data.length){ toast.error('Email already registered'); return }
      await api.post('/users', { email, password })
      toast.success('Account created. Please login.')
      nav('/login')
    } catch { toast.error('Registration failed') } finally { setLoading(false) }
  }

  return (
    <main className="container py-12">
      <div className="card max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <form onSubmit={submit} className="grid gap-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded"/>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="border p-2 rounded"/>
          <input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Confirm password" className="border p-2 rounded"/>
          <button className="px-4 py-2 bg-accent text-white rounded">{loading ? 'Creating...' : 'Create account'}</button>
        </form>
        <p className="mt-3 text-sm">Already have an account? <Link to="/login" className="text-primary">Login</Link></p>
      </div>
    </main>
  )
}
