import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { FolderOpen, Calendar, CheckCircle, RotateCcw, TrendingUp } from 'lucide-react'

const STATUS_STYLES = {
  'in-progress': { badge: 'badge-blue', label: 'In Progress' },
  'submitted': { badge: 'badge-yellow', label: 'Submitted for Review' },
  'completed': { badge: 'badge-green', label: 'Completed ✓' },
}

// Admin project board for monitoring progress and reviewing completed submissions.
export default function AdminProjects() {
  const { projects, completeProject, reviewProject } = useAuth()
  const [filterStatus, setFilterStatus] = useState('all')
  const [reviewModal, setReviewModal] = useState(null)
  const [notes, setNotes] = useState('')

  // Apply the selected lifecycle status to the project list.
  const filtered = filterStatus === 'all' ? projects : projects.filter(p => p.status === filterStatus)

  // Save approval or revision feedback, then reset the review dialog state.
  function handleReview(decision) {
    reviewProject(reviewModal.id, decision, notes)
    setReviewModal(null)
    setNotes('')
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Projects" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#3B82F6]">{projects.filter(p => p.status === 'in-progress').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">In Progress</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-yellow-400">{projects.filter(p => p.status === 'submitted').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Pending Review</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{projects.filter(p => p.status === 'completed').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Completed</p>
            </div>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {['all', 'in-progress', 'submitted', 'completed'].map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`text-sm px-4 py-2 rounded-xl font-medium capitalize transition-all ${
                  filterStatus === s ? 'bg-[#00E59B] text-[#080E0C]' : 'btn-secondary'
                }`}
              >
                {s === 'all' ? 'All Projects' : s.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Project cards show progress logs and expose status-appropriate actions. */}
          {filtered.length === 0 ? (
            <div className="card text-center py-12">
              <FolderOpen size={40} className="text-[#24362D] mx-auto mb-3" />
              <p className="text-[#91A49A]">No projects found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map(proj => {
                const style = STATUS_STYLES[proj.status] || STATUS_STYLES['in-progress']
                return (
                  <div key={proj.id} className="card">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-semibold text-[#F1F7F3] text-lg">{proj.title}</h3>
                          <span className={style.badge}>{style.label}</span>
                        </div>
                        <p className="text-sm text-[#91A49A]">
                          Allocated to: <span className="text-[#F1F7F3] font-medium">{proj.studentName}</span> ·
                          Started: {proj.startDate}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xl font-bold text-[#00E59B]">₹{proj.budget?.toLocaleString()}</p>
                        <p className="text-xs text-[#91A49A] flex items-center gap-1 justify-end">
                          <Calendar size={12} /> Due: {proj.deadline || 'TBD'}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-[#91A49A] mb-4">{proj.description}</p>

                    {/* Progress bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-[#91A49A]">Progress</span>
                        <span className="text-xs font-bold text-[#00E59B]">{proj.progress}%</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[#24362D]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${proj.progress}%`,
                            background: proj.progress >= 100 ? '#00E59B' : 'linear-gradient(to right, #3B82F6, #00E59B)'
                          }}
                        />
                      </div>
                    </div>

                    {/* Submissions */}
                    {proj.submissions?.length > 0 && (
                      <div className="mb-4 space-y-2">
                        <p className="text-xs text-[#91A49A] font-medium">Student Progress Updates</p>
                        {proj.submissions.map((sub, i) => (
                          <div key={i} className="card2 p-2.5 flex items-start gap-2">
                            <TrendingUp size={14} className="text-[#00E59B] mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs text-[#F1F7F3]">{sub.note}</p>
                              <p className="text-xs text-[#91A49A]">{sub.date} · {sub.progress}%</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-[#24362D]">
                      {proj.status === 'submitted' && (
                        <button
                          onClick={() => { setReviewModal(proj); setNotes('') }}
                          className="btn-primary text-xs px-4 py-2 flex items-center gap-1.5"
                        >
                          <CheckCircle size={14} /> Review Submission
                        </button>
                      )}
                      {proj.status === 'in-progress' && (
                        <button
                          onClick={() => completeProject(proj.id)}
                          className="btn-secondary text-xs px-4 py-2 flex items-center gap-1.5"
                        >
                          <CheckCircle size={14} /> Mark Completed
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Review Modal */}
          <Modal isOpen={!!reviewModal} onClose={() => setReviewModal(null)} title="Review Project Submission">
            {reviewModal && (
              <div className="space-y-4">
                <div className="card2 p-3">
                  <p className="font-medium text-[#F1F7F3]">{reviewModal.title}</p>
                  <p className="text-xs text-[#91A49A] mt-1">Student: {reviewModal.studentName} · Progress: {reviewModal.progress}%</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Review Notes / Feedback</label>
                  <textarea
                    className="input-field"
                    rows={3}
                    placeholder="Add feedback for the student..."
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleReview('revise')}
                    className="btn-danger flex-1 flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={15} /> Request Revision
                  </button>
                  <button
                    onClick={() => handleReview('approve')}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={15} /> Approve Completion
                  </button>
                </div>
              </div>
            )}
          </Modal>
        </main>
      </div>
    </div>
  )
}
