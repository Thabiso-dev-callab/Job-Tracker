import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import api from '../api'
import toast from 'react-hot-toast'
import JobCard from '../components/JobCard'
import { Job } from '../types'

export default function Home(){
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const q = searchParams.get('search') || ''
  const status = searchParams.get('status') || ''
  const sort = searchParams.get('sort') || 'date_desc'
  const page = Number(searchParams.get('page') || '1')
  const perPage = 5

  const [jobs, setJobs] = useState<Job[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const order = sort === 'date_asc' ? 'asc' : 'desc'

  async function fetchJobs(){
    try {
      setLoading(true)
      const params: any = {
        _page: page,
        _limit: perPage,
        _sort: 'dateApplied',
        _order: order
      }
      if (q) params.q = q
      if (status) params.status = status
      const res = await api.get<Job[]>('/jobs', { params })
      const total = Number(res.headers['x-total-count'] || '0')
      setJobs(res.data)
      setTotalCount(total)
    } catch {
      toast.error('Failed to load jobs')
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=>{ fetchJobs() }, [q, status, sort, page])

  const totalPages = useMemo(()=> Math.max(1, Math.ceil(totalCount / perPage)), [totalCount])

  return (
    <main className="container py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Job Applications</h1>
        <button onClick={()=>navigate('/jobs/new')} className="px-4 py-2 bg-accent text-white rounded">+ Add Job</button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <input
          defaultValue={q}
          onChange={e=> setSearchParams({ search: e.target.value, status, sort, page: '1' })}
          placeholder="Search company or role..."
          className="border p-2 rounded w-64"
        />
        <select
          value={status}
          onChange={e=> setSearchParams({ search: q, status: e.target.value, sort, page: '1' })}
          className="border p-2 rounded"
        >
          <option value=''>All Statuses</option>
          <option>Applied</option>
          <option>Interviewed</option>
          <option>Rejected</option>
        </select>
        <select
          value={sort}
          onChange={e=> setSearchParams({ search: q, status, sort: e.target.value, page: '1' })}
          className="border p-2 rounded"
        >
          <option value="date_desc">Newest</option>
          <option value="date_asc">Oldest</option>
        </select>
      </div>

      {loading ? <div className="card">Loading...</div> : (
        <div className="grid gap-3">
          {jobs.length ? jobs.map(j=> <JobCard key={j.id} job={j} />) : <div className="card text-center">No jobs found</div>}
        </div>
      )}

      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-2">
          <button disabled={page===1} onClick={()=> setSearchParams({ search: q, status, sort, page: String(page-1) })} className="px-3 py-1 border rounded disabled:opacity-40">Prev</button>
          <button disabled={page===totalPages} onClick={()=> setSearchParams({ search: q, status, sort, page: String(page+1) })} className="px-3 py-1 border rounded disabled:opacity-40">Next</button>
        </div>
        <div>Page {page} of {totalPages}</div>
      </div>
    </main>
  )
}
