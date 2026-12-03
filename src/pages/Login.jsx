import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Zap, Eye, EyeOff, AlertCircle } from 'lucide-react'

// Sign-in page for demo accounts and students who have registered locally.
export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  // Form fields and UI flags drive validation, password visibility, and feedback.
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Update the changed field and clear stale validation feedback.
  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  // Validate credentials, authenticate through context, and route by user role.
  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('Please fill in all fields.')
      return
    }
    setLoading(true)
    // Simulate tiny async delay for realism
    await new Promise(r => setTimeout(r, 400))
    const result = login(form.email, form.password)
    setLoading(false)
    if (!result.success) {
      setError(result.error)
      return
    }
    if (result.user.role === 'admin') navigate('/admin/dashboard')
    else navigate('/student/dashboard')
  }

  // Demo buttons only prefill the form; the normal submit path still logs in.
  function demoLogin(email, password) {
    setForm({ email, password })
  }

  return (
    <div className="min-h-screen bg-[#080E0C] flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00E59B08 0%, transparent 70%)' }} />

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#00E59B] flex items-center justify-center">
              <Zap size={20} className="text-[#080E0C]" />
            </div>
            <span className="text-2xl font-bold text-[#F1F7F3]">SKILLORA</span>
          </Link>
          <h1 className="text-3xl font-bold text-[#F1F7F3]">Welcome Back</h1>
          <p className="text-[#91A49A] mt-2 text-sm">Sign in to your Skillora account</p>
        </div>

        {/* Demo account shortcuts prefill the credentials in the form. */}
        <div className="card2 border-[#00E59B25] mb-6 p-4">
          <p className="text-xs text-[#91A49A] mb-3 font-semibold uppercase tracking-wide">🔑 Demo Accounts</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => demoLogin('admin@skillora.com', 'admin123')}
              className="text-xs bg-[#00E59B15] border border-[#00E59B30] text-[#00E59B] px-3 py-2 rounded-lg hover:bg-[#00E59B25] transition-all"
            >
              <span className="block font-semibold">Admin</span>
              <span className="block text-[#91A49A]">admin@skillora.com</span>
            </button>
            <button
              onClick={() => demoLogin('student@skillora.com', 'student123')}
              className="text-xs bg-[#B8F36B15] border border-[#B8F36B30] text-[#B8F36B] px-3 py-2 rounded-lg hover:bg-[#B8F36B25] transition-all"
            >
              <span className="block font-semibold">Student</span>
              <span className="block text-[#91A49A]">student@skillora.com</span>
            </button>
          </div>
        </div>

        {/* Credentials form, inline validation, and sign-in action. */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-[#91A49A] block mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="input-field"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-[#91A49A] block mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="input-field pr-12"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#91A49A] hover:text-[#F1F7F3] transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="inline-block w-5 h-5 border-2 border-[#080E0C] border-t-transparent rounded-full animate-spin" />
              ) : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-[#91A49A] mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#00E59B] hover:underline font-medium">Create one free</Link>
          </p>
        </div>

        <p className="text-center text-xs text-[#91A49A] mt-6">
          ⚠️ This is a client-side demo. Credentials are not secure. For academic purposes only.
        </p>
      </div>
    </div>
  )
}
