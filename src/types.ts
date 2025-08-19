export type Status = 'Applied' | 'Interviewed' | 'Rejected'

export interface Job {
  id: number
  company: string
  role: string
  status: Status
  dateApplied: string // ISO date
  details: string
  location?: string
  contact?: string
}

export interface User {
  id: number
  email: string
  password: string
}
