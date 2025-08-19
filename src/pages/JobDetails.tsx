import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api'
import { Job } from '../types'
import toast from 'react-hot-toast'

export default function JobDetails(){
  const { id } = useParams()
  const nav = useNavigate()
  const isNew = id === 'new'
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Partial<Job>>({
    company: '',
    role: '',
    status: 'Applied',
    dateApplied: new Date().toISOString().split('T')[0],
    details: '',
    location: '',
    contact: ''
  })

  useEffect(()=>{
    if (!isNew && id){
      ;(async ()=>{
        try {
          setLoading(true)
          const res = await api.get<Job>(`/jobs/${id}`)
          setForm(res.data)
        } catch { toast.error('Job not found'); nav('/home') }
        finally { setLoading(false) }
      })()
    }
  }, [id, isNew])

  function update<K extends keyof Job>(key: K, value: any){
    setForm(prev => ({ ...prev, [key]: value }))
  }

  async function save(e: React.FormEvent){
    e.preventDefault()
    if (!form.company || !form.role){ toast.error('Company and Role are required'); return }
    try {
      setLoading(true)
      if (isNew){
        const payload = { ...form }
        const res = await api.post('/jobs', payload)
        toast.success('Job added')
        nav(`/jobs/${res.data.id}`)
      } else {
        await api.put(`/jobs/${id}`, form)
        toast.success('Job updated')
        nav('/home')
      }
    } catch { toast.error('Save failed') } finally { setLoading(false) }
  }

  async function remove(){
    if (!id) return
    if (!confirm('Delete this job?')) return
    try {
      setLoading(true)
      await api.delete(`/jobs/${id}`)
      toast.success('Job deleted')
      nav('/home')
    } catch { toast.error('Delete failed') } finally { setLoading(false) }
  }

  return (
    <main className="container py-8">
      <div className="card max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">{isNew ? 'Add Job' : 'Edit Job'}</h2>
        <form onSubmit={save} className="grid gap-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input className="border p-2 rounded" placeholder="Company" value={form.company||''} onChange={e=>update('company', e.target.value)} />
            <input className="border p-2 rounded" placeholder="Role" value={form.role||''} onChange={e=>update('role', e.target.value)} />
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <select className="border p-2 rounded" value={form.status||'Applied'} onChange={e=>update('status', e.target.value as Job['status'])}>
              <option>Applied</option>
              <option>Interviewed</option>
              <option>Rejected</option>
            </select>
            <input type="date" className="border p-2 rounded" value={form.dateApplied?.slice(0,10)||''} onChange={e=>update('dateApplied', e.target.value)} />
            <input className="border p-2 rounded" placeholder="Location" value={form.location||''} onChange={e=>update('location', e.target.value)} />
          </div>
          <input className="border p-2 rounded" placeholder="Contact (email/phone)" value={form.contact||''} onChange={e=>update('contact', e.target.value)} />
          <textarea className="border p-2 rounded" placeholder="Details, duties, requirements..." rows={6} value={form.details||''} onChange={e=>update('details', e.target.value)} />
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-primary text-white rounded">{isNew ? 'Create' : 'Save'}</button>
            {!isNew && <button type="button" onClick={remove} className="px-4 py-2 bg-red-500 text-white rounded">Delete</button>}
          </div>
        </form>
      </div>
    </main>
  )
}
