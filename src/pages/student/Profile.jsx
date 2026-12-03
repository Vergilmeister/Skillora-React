import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { User, Edit3, Save, X, Plus } from 'lucide-react'

const TIER_COLORS = { Bronze: '#CD7F32', Silver: '#C0C0C0', Gold: '#FFD700', Platinum: '#00E59B' }

// Student profile with editable personal details and read-only academic status.
export default function StudentProfile() {
  const { currentUser, students, updateStudentProfile } = useAuth()
  // Prefer the saved roster record, falling back to an empty object if unavailable.
  const student = students.find(s => s.id === currentUser?.id) || {}

  // Keep editable fields as a draft until Save sends them to shared auth state.
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: student.name || '',
    phone: student.phone || '',
    bio: student.bio || '',
    linkedin: student.linkedin || '',
    skills: (student.skills || []).join(', '),
  })
  const [newSkill, setNewSkill] = useState('')

  // Convert comma-separated skills into a list before saving the profile draft.
  function handleSave() {
    const skills = form.skills.split(',').map(s => s.trim()).filter(Boolean)
    updateStudentProfile(currentUser.id, { ...form, skills })
    setEditing(false)
  }

  // Use the tier accent for the profile header, with green as a safe fallback.
  const tierColor = TIER_COLORS[student.capabilityTier] || '#00E59B'

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="My Profile" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Identity header, current study details, and capability badge. */}
          <div className="card">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-[#00E59B25] border-2 border-[#00E59B40] flex items-center justify-center text-2xl font-bold text-[#00E59B]">
                {student.avatar || '??'}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold text-[#F1F7F3]">{student.name}</h2>
                    <p className="text-sm text-[#91A49A]">{student.email}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="badge-green">{student.department}</span>
                      <span className="text-xs text-[#91A49A]">{student.year}</span>
                      <span className="text-xs text-[#91A49A]">ID: {student.studentId}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-center px-4 py-2 rounded-xl border border-[#24362D] bg-[#17251F]">
                      <p className="text-xs text-[#91A49A]">Capability</p>
                      <p className="text-lg font-bold" style={{ color: tierColor }}>
                        {student.capabilityTier || 'Bronze'}
                      </p>
                    </div>
                    <span className={`badge-${student.status === 'active' ? 'green' : 'yellow'}`}>
                      {student.status || 'pending'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Edit form */}
            <div className="lg:col-span-2 card">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-[#F1F7F3]">Profile Details</h3>
                {!editing ? (
                  <button onClick={() => setEditing(true)} className="btn-secondary flex items-center gap-2">
                    <Edit3 size={15} /> Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(false)} className="btn-danger flex items-center gap-2">
                      <X size={15} /> Cancel
                    </button>
                    <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                      <Save size={15} /> Save
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Full Name</label>
                  {editing
                    ? <input className="input-field" value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                    : <p className="text-sm text-[#F1F7F3] px-1">{student.name || '—'}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Phone Number</label>
                  {editing
                    ? <input className="input-field" placeholder="+91 XXXXX XXXXX" value={form.phone}
                        onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                    : <p className="text-sm text-[#F1F7F3] px-1">{student.phone || '—'}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Email</label>
                  <p className="text-sm text-[#F1F7F3] px-1">{student.email || '—'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">LinkedIn</label>
                  {editing
                    ? <input className="input-field" placeholder="linkedin.com/in/..." value={form.linkedin}
                        onChange={e => setForm(p => ({ ...p, linkedin: e.target.value }))} />
                    : <p className="text-sm text-[#F1F7F3] px-1">{student.linkedin || '—'}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Bio</label>
                  {editing
                    ? <textarea className="input-field" rows={3} placeholder="Tell us about yourself..."
                        value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} />
                    : <p className="text-sm text-[#F1F7F3] px-1 leading-relaxed">{student.bio || '—'}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Skills (comma-separated)</label>
                  {editing
                    ? <input className="input-field" placeholder="React.js, Python, Figma..."
                        value={form.skills} onChange={e => setForm(p => ({ ...p, skills: e.target.value }))} />
                    : (
                      <div className="flex flex-wrap gap-2 px-1">
                        {(student.skills || []).map(s => (
                          <span key={s} className="badge-green">{s}</span>
                        ))}
                        {!student.skills?.length && <p className="text-sm text-[#91A49A]">No skills added</p>}
                      </div>
                    )}
                </div>
              </div>
            </div>

            {/* Academic summary and visual progression through capability tiers. */}
            <div className="space-y-5">
              <div className="card">
                <h3 className="font-semibold text-[#F1F7F3] mb-4">Academic Info</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Student ID', value: student.studentId },
                    { label: 'Department', value: student.department },
                    { label: 'Year', value: student.year },
                    { label: 'Joined', value: student.joinDate },
                    { label: 'Status', value: student.status },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between items-center">
                      <span className="text-xs text-[#91A49A]">{item.label}</span>
                      <span className={`text-sm font-medium ${
                        item.label === 'Status'
                          ? item.value === 'active' ? 'text-[#00E59B]' : 'text-yellow-400'
                          : 'text-[#F1F7F3]'
                      }`}>{item.value || '—'}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold text-[#F1F7F3] mb-4">Capability Progress</h3>
                <div className="space-y-3">
                  {['Bronze', 'Silver', 'Gold', 'Platinum'].map((tier, i) => {
                    const current = ['Bronze', 'Silver', 'Gold', 'Platinum'].indexOf(student.capabilityTier || 'Bronze')
                    const done = i <= current
                    return (
                      <div key={tier} className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                          done ? 'text-[#080E0C]' : 'bg-[#24362D] text-[#91A49A]'
                        }`} style={done ? { background: TIER_COLORS[tier] } : {}}>
                          {done ? '✓' : i + 1}
                        </div>
                        <span className={`text-sm ${done ? 'font-medium' : 'text-[#91A49A]'}`}
                          style={done ? { color: TIER_COLORS[tier] } : {}}>
                          {tier}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
