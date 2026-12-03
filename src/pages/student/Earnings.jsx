import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { EarningsAreaChart } from '../../components/Chart'
import { DollarSign, Plus, CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react'
import { STUDENT_EARNINGS_DATA } from '../../data/dummyData'

const STATUS_STYLES = {
  pending: { badge: 'badge-yellow', label: 'Pending', icon: Clock },
  verified: { badge: 'badge-green', label: 'Verified ✓', icon: CheckCircle },
  rejected: { badge: 'badge-red', label: 'Rejected', icon: XCircle },
}

// Student payout history and form for submitting a project milestone claim.
export default function StudentEarnings() {
  const { currentUser, earnings, projects, submitEarning, getStudentVerifiedEarnings } = useAuth()

  // Derive this student's project choices and earning totals from shared records.
  const myEarnings = earnings.filter(e => e.studentId === currentUser?.id)
  const myProjects = projects.filter(p => p.studentId === currentUser?.id)
  const verifiedTotal = getStudentVerifiedEarnings(currentUser?.id)
  const pendingTotal = myEarnings.filter(e => e.status === 'pending').reduce((s, e) => s + e.amount, 0)

  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ projectId: '', projectTitle: '', amount: '', description: '' })
  const [error, setError] = useState('')

  // Keep the selected project id and its display title in sync.
  function handleProjectChange(e) {
    const proj = myProjects.find(p => p.id === e.target.value)
    setForm(prev => ({ ...prev, projectId: e.target.value, projectTitle: proj?.title || '' }))
  }

  // Validate and submit a milestone claim, then reset the form on success.
  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.projectId || !form.amount || !form.description) {
      setError('Please fill all fields.')
      return
    }
    if (isNaN(form.amount) || Number(form.amount) <= 0) {
      setError('Enter a valid amount.')
      return
    }
    submitEarning({
      studentId: currentUser.id,
      studentName: currentUser.name,
      projectId: form.projectId,
      projectTitle: form.projectTitle,
      amount: Number(form.amount),
      description: form.description,
    })
    setModal(false)
    setForm({ projectId: '', projectTitle: '', amount: '', description: '' })
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="My Earnings" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card border-[#00E59B25]" style={{ boxShadow: '0 0 20px #00E59B10' }}>
              <p className="text-xs text-[#91A49A] mb-1">Total Verified</p>
              <p className="text-3xl font-bold text-[#00E59B]">₹{verifiedTotal.toLocaleString()}</p>
            </div>
            <div className="card">
              <p className="text-xs text-[#91A49A] mb-1">Pending Verification</p>
              <p className="text-3xl font-bold text-yellow-400">₹{pendingTotal.toLocaleString()}</p>
            </div>
            <div className="card">
              <p className="text-xs text-[#91A49A] mb-1">Total Submissions</p>
              <p className="text-3xl font-bold text-[#3B82F6]">{myEarnings.length}</p>
            </div>
          </div>

          {/* Chart */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[#F1F7F3]">Earnings Trend</h3>
              <button onClick={() => setModal(true)} className="btn-primary flex items-center gap-2 text-sm">
                <Plus size={15} /> Submit Earning
              </button>
            </div>
            <EarningsAreaChart data={STUDENT_EARNINGS_DATA} dataKey="amount" />
          </div>

          {/* Each record includes its verification status, dates, and notes. */}
          <div>
            <h3 className="font-semibold text-[#F1F7F3] mb-4">Earning Records</h3>
            {myEarnings.length === 0 ? (
              <div className="card text-center py-10">
                <DollarSign size={40} className="text-[#24362D] mx-auto mb-3" />
                <p className="text-[#91A49A] mb-4">No earning records yet.</p>
                <button onClick={() => setModal(true)} className="btn-primary">Submit Your First Earning</button>
              </div>
            ) : (
              <div className="space-y-3">
                {myEarnings.map(earn => {
                  const style = STATUS_STYLES[earn.status] || STATUS_STYLES.pending
                  const Icon = style.icon
                  return (
                    <div key={earn.id} className="card flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h4 className="font-medium text-[#F1F7F3]">{earn.projectTitle}</h4>
                          <span className={`${style.badge} flex items-center gap-1`}>
                            <Icon size={12} /> {style.label}
                          </span>
                        </div>
                        <p className="text-sm text-[#91A49A] mb-1">{earn.description}</p>
                        <p className="text-xs text-[#91A49A]">Submitted: {earn.submittedDate}</p>
                        {earn.verifiedDate && (
                          <p className="text-xs text-[#91A49A]">Verified: {earn.verifiedDate}</p>
                        )}
                        {earn.adminNote && (
                          <p className="text-xs text-[#F1F7F3] mt-1 italic">Note: {earn.adminNote}</p>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-2xl font-bold" style={{
                          color: earn.status === 'verified' ? '#00E59B' :
                            earn.status === 'rejected' ? '#EF4444' : '#EAB308'
                        }}>
                          ₹{earn.amount?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Modal form links the claim to a project and captures its amount/details. */}
          <Modal isOpen={modal} onClose={() => setModal(false)} title="Submit Earning Record">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                  <AlertCircle size={15} /> {error}
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Select Project *</label>
                <select className="input-field" value={form.projectId} onChange={handleProjectChange}>
                  <option value="">Choose a project...</option>
                  {myProjects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
                {myProjects.length === 0 && (
                  <p className="text-xs text-yellow-400 mt-1">No projects found. You need an active project to submit earnings.</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Amount Earned (₹) *</label>
                <input type="number" className="input-field" placeholder="e.g. 5000"
                  value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} />
              </div>

              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Description / Milestone *</label>
                <textarea className="input-field" rows={3}
                  placeholder="Describe the work done for this earning..."
                  value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">Submit</button>
              </div>
            </form>
          </Modal>
        </main>
      </div>
    </div>
  )
}
