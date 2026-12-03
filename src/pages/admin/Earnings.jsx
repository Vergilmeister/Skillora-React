import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { DollarSign, CheckCircle, XCircle, Clock } from 'lucide-react'

const STATUS_STYLES = {
  pending: { badge: 'badge-yellow', label: 'Pending', icon: Clock },
  verified: { badge: 'badge-green', label: 'Verified ✓', icon: CheckCircle },
  rejected: { badge: 'badge-red', label: 'Rejected', icon: XCircle },
}

// Review queue for approving or rejecting student-submitted earnings.
export default function AdminEarnings() {
  const { earnings, verifyEarning, getTotalVerifiedEarnings } = useAuth()
  const [filterStatus, setFilterStatus] = useState('all')
  const [modal, setModal] = useState(null)
  const [adminNote, setAdminNote] = useState('')

  // Summarize verified/pending payout values and apply the chosen status filter.
  const verifiedTotal = getTotalVerifiedEarnings()
  const pendingTotal = earnings.filter(e => e.status === 'pending').reduce((s, e) => s + e.amount, 0)
  const filtered = filterStatus === 'all' ? earnings : earnings.filter(e => e.status === filterStatus)

  function handleDecision(decision) {
    verifyEarning(modal.id, decision, adminNote)
    setModal(null)
    setAdminNote('')
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Earnings Verification" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card border-[#00E59B25]">
              <p className="text-xs text-[#91A49A] mb-1">Total Verified Earnings</p>
              <p className="text-3xl font-bold text-[#00E59B]">₹{verifiedTotal.toLocaleString()}</p>
            </div>
            <div className="card">
              <p className="text-xs text-[#91A49A] mb-1">Pending Verification</p>
              <p className="text-3xl font-bold text-yellow-400">₹{pendingTotal.toLocaleString()}</p>
            </div>
            <div className="card">
              <p className="text-xs text-[#91A49A] mb-1">Total Records</p>
              <p className="text-3xl font-bold text-[#3B82F6]">{earnings.length}</p>
            </div>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'verified', 'rejected'].map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`text-sm px-4 py-2 rounded-xl font-medium capitalize transition-all ${
                  filterStatus === s ? 'bg-[#00E59B] text-[#080E0C]' : 'btn-secondary'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Earnings records show their review state and offer review for pending items. */}
          {filtered.length === 0 ? (
            <div className="card text-center py-12">
              <DollarSign size={40} className="text-[#24362D] mx-auto mb-3" />
              <p className="text-[#91A49A]">No earning records found.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(earn => {
                const style = STATUS_STYLES[earn.status] || STATUS_STYLES.pending
                const Icon = style.icon
                return (
                  <div key={earn.id} className="card flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-semibold text-[#F1F7F3]">{earn.projectTitle}</h4>
                        <span className={`${style.badge} flex items-center gap-1`}>
                          <Icon size={12} /> {style.label}
                        </span>
                      </div>
                      <p className="text-sm text-[#91A49A]">
                        Student: <span className="text-[#F1F7F3] font-medium">{earn.studentName}</span> · Submitted: {earn.submittedDate}
                      </p>
                      <p className="text-sm text-[#91A49A] mt-1">{earn.description}</p>
                      {earn.adminNote && (
                        <p className="text-xs text-[#F1F7F3] mt-1 italic">Verification note: {earn.adminNote}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      <p className="text-2xl font-bold" style={{
                        color: earn.status === 'verified' ? '#00E59B' :
                          earn.status === 'rejected' ? '#EF4444' : '#EAB308'
                      }}>
                        ₹{earn.amount?.toLocaleString()}
                      </p>
                      {earn.status === 'pending' && (
                        <button
                          onClick={() => { setModal(earn); setAdminNote('') }}
                          className="btn-primary text-xs px-4 py-2"
                        >
                          Review
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Review modal captures administrator notes with the final decision. */}
          <Modal isOpen={!!modal} onClose={() => setModal(null)} title="Verify Earning Submission">
            {modal && (
              <div className="space-y-4">
                <div className="card2 p-4 space-y-1">
                  <p className="font-semibold text-[#F1F7F3]">{modal.projectTitle}</p>
                  <p className="text-sm text-[#91A49A]">Student: {modal.studentName}</p>
                  <p className="text-2xl font-bold text-[#00E59B] pt-1">₹{modal.amount?.toLocaleString()}</p>
                  <p className="text-xs text-[#91A49A] pt-1">{modal.description}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Verification Notes</label>
                  <textarea
                    className="input-field"
                    rows={3}
                    placeholder="Add verification note or reason for rejection..."
                    value={adminNote}
                    onChange={e => setAdminNote(e.target.value)}
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleDecision('reject')}
                    className="btn-danger flex-1 flex items-center justify-center gap-2"
                  >
                    <XCircle size={15} /> Reject
                  </button>
                  <button
                    onClick={() => handleDecision('verify')}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={15} /> Verify Earning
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
