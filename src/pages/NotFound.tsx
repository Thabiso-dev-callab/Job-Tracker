import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <main className="container py-12 text-center">
      <h1 className="text-4xl font-extrabold text-danger">404</h1>
      <p className="mt-2">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-block mt-4 px-4 py-2 bg-primary text-white rounded">Go Home</Link>
    </main>
  )
}
