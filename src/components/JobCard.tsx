import React from 'react'
import { Link } from 'react-router-dom'
import { Job } from '../types'

interface Props { job: Job }

const statusColors: Record<Job['status'], string> = {
  Applied: 'bg-yellow-100 text-yellow-800',
  Interviewed: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800'
}

export default function JobCard({ job }: Props) {
  return (
    <div className="card flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold">{job.company}</h3>
        <div className="text-sm text-gray-600">{job.role} • {job.location || 'Remote'}</div>
        <div className={`inline-block mt-2 px-2 py-0.5 rounded text-sm ${statusColors[job.status]}`}>{job.status}</div>
        <div className="text-xs text-gray-400 mt-1">Applied: {new Date(job.dateApplied).toLocaleDateString()}</div>
      </div>
      <div className="flex gap-2 items-center">
        <Link to={`/jobs/${job.id}`} className="px-3 py-1 bg-primary text-white rounded">Details</Link>
      </div>
    </div>
  )
}
