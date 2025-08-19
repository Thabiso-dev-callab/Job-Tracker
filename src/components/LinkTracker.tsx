import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function LinkTracker(){
  const loc = useLocation()
  useEffect(()=>{
    localStorage.setItem('jt_last_link', loc.pathname + loc.search)
  }, [loc.pathname, loc.search])
  return null
}
