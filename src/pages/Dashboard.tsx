import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const { user } = useAuth()
  return (
    <main className="container py-12">
      <div className="card">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-2">Welcome, <span className="font-medium">{user?.email}</span></p>
        <div className="mt-4 flex gap-3">
          <Link to="/home" className="px-4 py-2 bg-primary text-white rounded">View Jobs</Link>
          <Link to="/jobs/new" className="px-4 py-2 bg-accent text-white rounded">Add Job</Link>
        </div>
      </div>
    </main>
  )
}
