import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Zap, Eye, EyeOff, AlertCircle } from 'lucide-react'

const DEPARTMENTS = [
  'Computer Science', 'Information Technology', 'Electronics',
  'Mechanical Engineering', 'Civil Engineering', 'MBA', 'Design', 'Commerce',
]
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'PG 1st Year', 'PG 2nd Year']

// Registration form for creating a student profile and starting a session.
export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  // Keep the registration fields together; separate flags control feedback.
  const [form, setForm] = useState({
    name: '', email: '', studentId: '', department: '', year: '', password: '', confirm: '',
  })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Keep the draft form in sync with typing and clear old errors as it changes.
  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  // Check required fields and password rules before creating the student account.
  async function handleSubmit(e) {
    e.preventDefault()
    const { name, email, studentId, department, year, password, confirm } = form
    if (!name || !email || !studentId || !department || !year || !password) {
      setError('Please fill in all fields.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 400))
    const result = register({ name, email, studentId, department, year, password })
    setLoading(false)

    if (!result.success) {
      setError(result.error)
      return
    }
    navigate('/student/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#080E0C] flex items-center justify-center px-4 py-10">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00E59B08 0%, transparent 70%)' }} />

      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#00E59B] flex items-center justify-center">
              <Zap size={20} className="text-[#080E0C]" />
            </div>
            <span className="text-2xl font-bold text-[#F1F7F3]">SKILLORA</span>
          </Link>
          <h1 className="text-3xl font-bold text-[#F1F7F3]">Create Your Account</h1>
          <p className="text-[#91A49A] mt-2 text-sm">Start your freelancing journey today</p>
        </div>

        {/* Collect identity, academic details, and matching passwords. */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange}
                  placeholder="Arjun Sharma" className="input-field" />
              </div>
              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Student ID *</label>
                <input name="studentId" value={form.studentId} onChange={handleChange}
                  placeholder="SKL-2024-XXX" className="input-field" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-[#91A49A] block mb-2">Email Address *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="you@example.com" className="input-field" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Department *</label>
                <select name="department" value={form.department} onChange={handleChange} className="input-field">
                  <option value="">Select department</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Academic Year *</label>
                <select name="year" value={form.year} onChange={handleChange} className="input-field">
                  <option value="">Select year</option>
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-[#91A49A] block mb-2">Password *</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} name="password" value={form.password}
                  onChange={handleChange} placeholder="At least 6 characters" className="input-field pr-12" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#91A49A] hover:text-[#F1F7F3]">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-[#91A49A] block mb-2">Confirm Password *</label>
              <input type="password" name="confirm" value={form.confirm} onChange={handleChange}
                placeholder="Re-enter password" className="input-field" />
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2">
              {loading
                ? <span className="inline-block w-5 h-5 border-2 border-[#080E0C] border-t-transparent rounded-full animate-spin" />
                : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-[#91A49A] mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-[#00E59B] hover:underline font-medium">Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs text-[#91A49A] mt-6">
          ⚠️ Demo only. New accounts start as "pending" and require admin approval.
        </p>
      </div>
    </div>
  )
}
