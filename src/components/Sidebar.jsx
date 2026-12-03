import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, User, BookOpen, Briefcase, Gavel, FolderOpen,
  DollarSign, Clock, Users, Settings, BarChart3, Shield, LogOut,
  ChevronLeft, ChevronRight, Menu, X, Zap
} from 'lucide-react'

// Student navigation entries are rendered for the student role.
const studentLinks = [
  { to: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/student/profile', icon: User, label: 'My Profile' },
  { to: '/student/training', icon: BookOpen, label: 'Training' },
  { to: '/student/opportunities', icon: Briefcase, label: 'Opportunities' },
  { to: '/student/bids', icon: Gavel, label: 'My Bids' },
  { to: '/student/projects', icon: FolderOpen, label: 'Projects' },
  { to: '/student/earnings', icon: DollarSign, label: 'Earnings' },
  { to: '/student/workhours', icon: Clock, label: 'Work Hours' },
]

// Administrative routes are kept separate to match the admin-only workspace.
const adminLinks = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/students', icon: Users, label: 'Students' },
  { to: '/admin/training', icon: BookOpen, label: 'Training' },
  { to: '/admin/opportunities', icon: Briefcase, label: 'Opportunities' },
  { to: '/admin/biddesk', icon: Gavel, label: 'Bid Desk' },
  { to: '/admin/projects', icon: FolderOpen, label: 'Projects' },
  { to: '/admin/earnings', icon: DollarSign, label: 'Earnings' },
  { to: '/admin/safeguards', icon: Shield, label: 'Safeguards' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
]

export default function Sidebar() {
  // Route, role, and layout state determine the active navigation presentation.
  const { currentUser, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Select the menu appropriate for the signed-in user's workspace.
  const links = currentUser?.role === 'admin' ? adminLinks : studentLinks

  // Clear the session before returning the user to the public landing page.
  function handleLogout() {
    logout()
    navigate('/')
  }

  // Shared navigation markup is reused by the mobile drawer and desktop rail.
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-[#24362D]">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00E59B] flex items-center justify-center">
              <Zap size={16} className="text-[#080E0C]" />
            </div>
            <span className="text-lg font-bold text-[#F1F7F3]">SKILLORA</span>
          </Link>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-[#00E59B] flex items-center justify-center mx-auto">
            <Zap size={16} className="text-[#080E0C]" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex p-1.5 rounded-lg text-[#91A49A] hover:text-[#F1F7F3] hover:bg-[#17251F] transition-all ml-auto"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Role badge */}
      {!collapsed && (
        <div className="px-4 pt-4">
          <div className="card2 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#00E59B25] border border-[#00E59B40] flex items-center justify-center text-sm font-bold text-[#00E59B]">
              {currentUser?.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#F1F7F3] truncate">{currentUser?.name}</p>
              <p className="text-xs text-[#91A49A] capitalize">{currentUser?.role}</p>
            </div>
          </div>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 px-3 pt-4 space-y-1 overflow-y-auto">
        {!collapsed && (
          <p className="text-xs text-[#91A49A] font-semibold uppercase tracking-widest px-3 pb-2">
            {currentUser?.role === 'admin' ? 'Administration' : 'Student Portal'}
          </p>
        )}
        {links.map(link => {
          const isActive = location.pathname === link.to
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? link.label : ''}
            >
              <link.icon size={18} />
              {!collapsed && <span>{link.label}</span>}
              {!collapsed && isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00E59B]" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-4 border-t border-[#24362D] pt-3">
        <button
          onClick={handleLogout}
          className={`sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-900/20 ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Logout' : ''}
        >
          <LogOut size={18} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-xl bg-[#111D18] border border-[#24362D] text-[#91A49A]"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar – mobile */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0B1411] border-r border-[#24362D] transform transition-transform duration-300 lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Sidebar – desktop */}
      <aside
        className={`hidden lg:flex flex-col flex-shrink-0 bg-[#0B1411] border-r border-[#24362D] transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
        style={{ minHeight: '100vh' }}
      >
        <SidebarContent />
      </aside>
    </>
  )
}
