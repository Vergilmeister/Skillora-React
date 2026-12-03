import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { Search, Users, CheckCircle, Edit3, AlertCircle, Save, X } from 'lucide-react'

const TIER_COLORS = { Bronze: '#CD7F32', Silver: '#C0C0C0', Gold: '#FFD700', Platinum: '#00E59B' }

// Student roster management for approvals, search, details, and profile edits.
export default function AdminStudents() {
  const { students, approveStudent, updateStudent } = useAuth()
  const [search, setSearch] = useState('')
  const [editModal, setEditModal] = useState(null)
  const [form, setForm] = useState({})
  const [viewModal, setViewModal] = useState(null)

  // Search across common identity fields without changing the saved roster.
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId?.toLowerCase().includes(search.toLowerCase()) ||
    s.department?.toLowerCase().includes(search.toLowerCase())
  )

  // Copy editable roster fields into the draft before showing the edit modal.
  function openEdit(student) {
    setEditModal(student)
    setForm({ name: student.name, department: student.department, year: student.year, capabilityTier: student.capabilityTier || 'Bronze' })
  }

  // Persist the edited fields and close the modal after the update.
  function handleSave() {
    updateStudent(editModal.id, form)
    setEditModal(null)
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Students" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{students.length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Total Students</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#B8F36B]">{students.filter(s => s.status === 'active').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Active</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-yellow-400">{students.filter(s => s.status === 'pending').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Pending Approval</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#91A49A]" />
            <input className="input-field pl-9" placeholder="Search by name, email, ID or department..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {/* Filtered roster table with empty state and per-student admin actions. */}
          <div className="card overflow-x-auto p-0">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-[#24362D]">
                  <th className="table-header text-left">Student</th>
                  <th className="table-header text-left">Department</th>
                  <th className="table-header text-left">Tier</th>
                  <th className="table-header text-left">Status</th>
                  <th className="table-header text-left">Joined</th>
                  <th className="table-header text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="6" className="table-cell text-center text-[#91A49A] py-10">
                      No students found.
                    </td>
                  </tr>
                )}
                {filtered.map(student => (
                  <tr key={student.id} className="hover:bg-[#17251F] transition-colors">
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#00E59B25] border border-[#00E59B40] flex items-center justify-center text-sm font-bold text-[#00E59B] flex-shrink-0">
                          {student.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-[#F1F7F3] text-sm">{student.name}</p>
                          <p className="text-xs text-[#91A49A]">{student.email}</p>
                          <p className="text-xs text-[#91A49A]">{student.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-cell">
                      <p className="text-sm text-[#F1F7F3]">{student.department}</p>
                      <p className="text-xs text-[#91A49A]">{student.year}</p>
                    </td>
                    <td className="table-cell">
                      <span className="text-sm font-semibold" style={{ color: TIER_COLORS[student.capabilityTier] || '#00E59B' }}>
                        {student.capabilityTier || 'Bronze'}
                      </span>
                    </td>
                    <td className="table-cell">
                      <span className={student.status === 'active' ? 'badge-green' : 'badge-yellow'}>
                        {student.status}
                      </span>
                    </td>
                    <td className="table-cell text-[#91A49A] text-xs">{student.joinDate}</td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setViewModal(student)}
                          className="text-xs btn-secondary px-3 py-1.5">
                          View
                        </button>
                        {student.status === 'pending' && (
                          <button onClick={() => approveStudent(student.id)}
                            className="text-xs btn-primary px-3 py-1.5 flex items-center gap-1">
                            <CheckCircle size={12} /> Approve
                          </button>
                        )}
                        <button onClick={() => openEdit(student)}
                          className="text-xs btn-secondary px-3 py-1.5 flex items-center gap-1">
                          <Edit3 size={12} /> Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Read-only profile modal shows academic details and listed skills. */}
          <Modal isOpen={!!viewModal} onClose={() => setViewModal(null)} title="Student Details" size="md">
            {viewModal && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#00E59B25] border border-[#00E59B40] flex items-center justify-center text-2xl font-bold text-[#00E59B]">
                    {viewModal.avatar}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#F1F7F3]">{viewModal.name}</h3>
                    <p className="text-sm text-[#91A49A]">{viewModal.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ['Student ID', viewModal.studentId],
                    ['Department', viewModal.department],
                    ['Year', viewModal.year],
                    ['Status', viewModal.status],
                    ['Capability', viewModal.capabilityTier],
                    ['Joined', viewModal.joinDate],
                  ].map(([label, value]) => (
                    <div key={label} className="card2 p-3">
                      <p className="text-xs text-[#91A49A]">{label}</p>
                      <p className="text-sm font-medium text-[#F1F7F3] mt-0.5">{value || '—'}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs text-[#91A49A] mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {(viewModal.skills || []).map(s => <span key={s} className="badge-green">{s}</span>)}
                    {!viewModal.skills?.length && <p className="text-sm text-[#91A49A]">None listed</p>}
                  </div>
                </div>
                {viewModal.status === 'pending' && (
                  <button onClick={() => { approveStudent(viewModal.id); setViewModal(null) }}
                    className="btn-primary w-full flex items-center justify-center gap-2">
                    <CheckCircle size={16} /> Approve Student
                  </button>
                )}
              </div>
            )}
          </Modal>

          {/* Edit modal changes a small set of administrator-maintained fields. */}
          <Modal isOpen={!!editModal} onClose={() => setEditModal(null)} title="Edit Student Information">
            {editModal && (
              <form onSubmit={e => { e.preventDefault(); handleSave() }} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Name</label>
                  <input className="input-field" value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Department</label>
                  <input className="input-field" value={form.department}
                    onChange={e => setForm(p => ({ ...p, department: e.target.value }))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Year</label>
                  <input className="input-field" value={form.year}
                    onChange={e => setForm(p => ({ ...p, year: e.target.value }))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Capability Tier</label>
                  <select className="input-field" value={form.capabilityTier}
                    onChange={e => setForm(p => ({ ...p, capabilityTier: e.target.value }))}>
                    {['Bronze', 'Silver', 'Gold', 'Platinum'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setEditModal(null)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <Save size={15} /> Save Changes
                  </button>
                </div>
              </form>
            )}
          </Modal>
        </main>
      </div>
    </div>
  )
}
