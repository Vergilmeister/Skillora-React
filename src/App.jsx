import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

// Public Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

// Student Pages
import StudentDashboard from './pages/student/Dashboard'
import StudentProfile from './pages/student/Profile'
import StudentTraining from './pages/student/Training'
import StudentOpportunities from './pages/student/Opportunities'
import StudentBids from './pages/student/Bids'
import StudentProjects from './pages/student/Projects'
import StudentEarnings from './pages/student/Earnings'
import StudentWorkHours from './pages/student/WorkHours'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import AdminStudents from './pages/admin/Students'
import AdminTraining from './pages/admin/Training'
import AdminOpportunities from './pages/admin/Opportunities'
import AdminBidDesk from './pages/admin/BidDesk'
import AdminProjects from './pages/admin/Projects'
import AdminEarnings from './pages/admin/Earnings'
import AdminSafeguards from './pages/admin/Safeguards'
import AdminAnalytics from './pages/admin/Analytics'

function ToastBanner() {
  const { toast } = useAuth()
  if (!toast) return null

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-bounce-in">
      <div className={`px-4 py-3 rounded-xl border shadow-xl text-sm font-medium flex items-center gap-2 ${
        toast.type === 'error'
          ? 'bg-red-900/90 border-red-700 text-red-100'
          : 'bg-[#111D18] border-[#00E59B50] text-[#00E59B]'
      }`}>
        <span>{toast.type === 'error' ? '⚠️' : '✓'}</span>
        <span>{toast.message}</span>
      </div>
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student Protected Routes */}
      <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
      <Route path="/student/profile" element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>} />
      <Route path="/student/training" element={<ProtectedRoute role="student"><StudentTraining /></ProtectedRoute>} />
      <Route path="/student/opportunities" element={<ProtectedRoute role="student"><StudentOpportunities /></ProtectedRoute>} />
      <Route path="/student/bids" element={<ProtectedRoute role="student"><StudentBids /></ProtectedRoute>} />
      <Route path="/student/projects" element={<ProtectedRoute role="student"><StudentProjects /></ProtectedRoute>} />
      <Route path="/student/earnings" element={<ProtectedRoute role="student"><StudentEarnings /></ProtectedRoute>} />
      <Route path="/student/workhours" element={<ProtectedRoute role="student"><StudentWorkHours /></ProtectedRoute>} />

      {/* Admin Protected Routes */}
      <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/students" element={<ProtectedRoute role="admin"><AdminStudents /></ProtectedRoute>} />
      <Route path="/admin/training" element={<ProtectedRoute role="admin"><AdminTraining /></ProtectedRoute>} />
      <Route path="/admin/opportunities" element={<ProtectedRoute role="admin"><AdminOpportunities /></ProtectedRoute>} />
      <Route path="/admin/biddesk" element={<ProtectedRoute role="admin"><AdminBidDesk /></ProtectedRoute>} />
      <Route path="/admin/projects" element={<ProtectedRoute role="admin"><AdminProjects /></ProtectedRoute>} />
      <Route path="/admin/earnings" element={<ProtectedRoute role="admin"><AdminEarnings /></ProtectedRoute>} />
      <Route path="/admin/safeguards" element={<ProtectedRoute role="admin"><AdminSafeguards /></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute role="admin"><AdminAnalytics /></ProtectedRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <ToastBanner />
      </BrowserRouter>
    </AuthProvider>
  )
}
