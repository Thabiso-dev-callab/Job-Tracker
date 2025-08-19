import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <main className="container text-center py-12">
      <h1 className="text-4xl font-extrabold text-primary">Track your job applications with <span className="text-accent">style</span></h1>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Join now to organize your job hunt, store your details securely, and continue right where you stopped.</p>
      <div className="mt-8 flex justify-center gap-4">
        <Link className="px-5 py-2 bg-primary text-white rounded shadow" to="/register">Create account</Link>
        <Link className="px-5 py-2 border rounded shadow" to="/login">Login</Link>
      </div>
    </main>
  )
}
