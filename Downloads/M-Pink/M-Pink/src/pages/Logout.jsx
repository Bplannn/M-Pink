import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../utils/auth'

export default function Logout() {
  const navigate = useNavigate()

  useEffect(() => {
    logoutUser()
    // redirect to login and pass a message in the navigation state
    navigate('/login', { replace: true, state: { message: 'Anda telah logout' } })
  }, [])

  return null
}
