import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../utils/auth'

// Simple protected route wrapper. Use to wrap pages that require authentication.
export default function ProtectedRoute({ children }) {
  const user = getCurrentUser()
  if (!user) return <Navigate to="/login" replace />
  return children
}
