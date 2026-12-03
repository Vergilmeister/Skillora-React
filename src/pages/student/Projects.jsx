import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { FolderOpen, Calendar, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'

const STATUS_STYLES = {
  'in-progress': { badge: 'badge-blue', label: 'In Progress' },
  'submitted': { badge: 'badge-yellow', label: 'Submitted' },
  'completed': { badge: 'badge-green', label: 'Completed ✓' },
}

// Student project board with progress logs and feedback from administrators.
export default function StudentProjects() {
  const { currentUser, projects, updateProjectProgress } = useAuth()
  // Only projects allocated to the signed-in student belong in this view.
  const myProjects = projects.filter(p => p.studentId === currentUser?.id)

  const [updateModal, setUpdateModal] = useState(null)
  const [form, setForm] = useState({ progress: '', note: '' })
  const [error, setError] = useState('')

  // Validate progress and optionally attach a dated note before saving it.
  function handleUpdate(e) {
    e.preventDefault()
    setError('')
    const p = Number(form.progress)
    if (!form.progress || isNaN(p) || p < 0 || p > 100) {
      setError('Enter a valid progress value between 0 and 100.')
      return
    }
    const submission = form.note ? {
      date: new Date().toISOString().split('T')[0],
      note: form.note,
      progress: p,
    } : null
    updateProjectProgress(updateModal.id, p, submission)
    setUpdateModal(null)
    setForm({ progress: '', note: '' })
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="My Projects" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#3B82F6]">{myProjects.filter(p => p.status === 'in-progress').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">In Progress</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-yellow-400">{myProjects.filter(p => p.status === 'submitted').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Submitted</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{myProjects.filter(p => p.status === 'completed').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Completed</p>
            </div>
          </div>

          {/* Project cards display current status, progress history, and feedback. */}
          {myProjects.length === 0 ? (
            <div className="card text-center py-14">
              <FolderOpen size={40} className="text-[#24362D] mx-auto mb-3" />
              <p className="text-[#91A49A] mb-2">No projects yet.</p>
              <p className="text-sm text-[#91A49A]">Submit bids on opportunities to get allocated projects.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {myProjects.map(proj => {
                const style = STATUS_STYLES[proj.status] || STATUS_STYLES['in-progress']
                return (
                  <div key={proj.id} className="card">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-semibold text-[#F1F7F3] text-lg mb-1">{proj.title}</h3>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={style.badge}>{style.label}</span>
                          <span className="text-xs text-[#91A49A] flex items-center gap-1">
                            <Calendar size={12} />Deadline: {proj.deadline}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-[#00E59B]">₹{proj.budget?.toLocaleString()}</p>
                        <p className="text-xs text-[#91A49A]">Started: {proj.startDate}</p>
                      </div>
                    </div>

                    <p className="text-sm text-[#91A49A] leading-relaxed mb-4">{proj.description}</p>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[#91A49A]">Progress</span>
                        <span className="text-sm font-bold text-[#00E59B]">{proj.progress}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-[#24362D]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${proj.progress}%`,
                            background: proj.progress >= 100
                              ? '#00E59B'
                              : 'linear-gradient(to right, #3B82F6, #00E59B)'
                          }}
                        />
                      </div>
                    </div>

                    {/* Submissions */}
                    {proj.submissions?.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-[#91A49A] font-medium mb-2">Progress Logs</p>
                        <div className="space-y-2">
                          {proj.submissions.map((s, i) => (
                            <div key={i} className="card2 p-2 flex items-start gap-2">
                              <TrendingUp size={14} className="text-[#00E59B] flex-shrink-0 mt-0.5" />
                              <div>
                                <p className="text-xs text-[#F1F7F3]">{s.note}</p>
                                <p className="text-xs text-[#91A49A]">{s.date} · Progress set to {s.progress}%</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Admin notes */}
                    {proj.adminNotes && (
                      <div className="mb-4 p-3 rounded-xl bg-[#17251F] border border-[#24362D]">
                        <p className="text-xs text-[#91A49A] font-medium mb-1">Admin Feedback</p>
                        <p className="text-sm text-[#F1F7F3]">{proj.adminNotes}</p>
                      </div>
                    )}

                    {/* Actions */}
                    {proj.status === 'in-progress' && (
                      <button
                        onClick={() => { setUpdateModal(proj); setForm({ progress: proj.progress, note: '' }) }}
                        className="btn-primary flex items-center gap-2"
                      >
                        <TrendingUp size={15} />
                        Update Progress
                      </button>
                    )}
                    {proj.status === 'completed' && (
                      <div className="flex items-center gap-2 text-[#00E59B] font-medium text-sm">
                        <CheckCircle size={16} /> Project Completed
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Progress form optionally records a dated note with the new percentage. */}
          <Modal isOpen={!!updateModal} onClose={() => setUpdateModal(null)} title="Update Project Progress">
            {updateModal && (
              <form onSubmit={handleUpdate} className="space-y-4">
                <p className="text-sm text-[#91A49A]">{updateModal.title}</p>

                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                    <AlertCircle size={15} /> {error}
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Progress % (0–100)</label>
                  <input type="number" min="0" max="100" className="input-field"
                    placeholder="e.g. 75"
                    value={form.progress}
                    onChange={e => setForm(p => ({ ...p, progress: e.target.value }))} />
                  <p className="text-xs text-[#91A49A] mt-1">Set to 100 to submit the project for review.</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Progress Note (optional)</label>
                  <textarea className="input-field" rows={3}
                    placeholder="Describe what you've completed in this update..."
                    value={form.note}
                    onChange={e => setForm(p => ({ ...p, note: e.target.value }))} />
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setUpdateModal(null)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Save Update</button>
                </div>
              </form>
            )}
          </Modal>
        </main>
      </div>
    </div>
  )
}
