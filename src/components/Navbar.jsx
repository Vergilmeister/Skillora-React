import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, Zap, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// Public-site navigation with role-aware dashboard links and a mobile menu.
export default function Navbar() {
  // Track mobile-menu visibility, current session, and navigation destination.
  const [menuOpen, setMenuOpen] = useState(false)
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  function handleDashboard() {
    if (currentUser?.role === 'admin') navigate('/admin/dashboard')
    else if (currentUser?.role === 'student') navigate('/student/dashboard')
    else navigate('/login')
  }

  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-[#24362D] bg-[#080E0C]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00E59B] flex items-center justify-center">
              <Zap size={16} className="text-[#080E0C]" />
            </div>
            <span className="text-xl font-bold text-[#F1F7F3]">SKILLORA</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-sm text-[#91A49A] hover:text-[#F1F7F3] transition-colors">How It Works</a>
            <a href="#benefits" className="text-sm text-[#91A49A] hover:text-[#F1F7F3] transition-colors">Benefits</a>
            <a href="#marketplace" className="text-sm text-[#91A49A] hover:text-[#F1F7F3] transition-colors">Marketplace</a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <button onClick={handleDashboard} className="btn-primary flex items-center gap-1">
                Dashboard <ChevronRight size={16} />
              </button>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">Log In</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-xl text-[#91A49A] hover:text-[#F1F7F3]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#24362D] py-4 space-y-3">
            <a href="#how-it-works" className="block text-sm text-[#91A49A] hover:text-[#F1F7F3] px-2 py-1">How It Works</a>
            <a href="#benefits" className="block text-sm text-[#91A49A] hover:text-[#F1F7F3] px-2 py-1">Benefits</a>
            <a href="#marketplace" className="block text-sm text-[#91A49A] hover:text-[#F1F7F3] px-2 py-1">Marketplace</a>
            <div className="flex gap-3 pt-2">
              {currentUser ? (
                <button onClick={handleDashboard} className="btn-primary flex-1 text-center">Dashboard</button>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary flex-1 text-center">Log In</Link>
                  <Link to="/register" className="btn-primary flex-1 text-center">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
