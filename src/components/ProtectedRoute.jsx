import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Gate nested pages by sign-in status and, when provided, the user's role.
export default function ProtectedRoute({ children, role }) {
  const { currentUser } = useAuth()

  // Anonymous visitors must authenticate before seeing a protected page.
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  // Signed-in users are redirected to the dashboard that matches their role.
  if (role && currentUser.role !== role) {
    return <Navigate to={currentUser.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} replace />
  }

  return children
}
