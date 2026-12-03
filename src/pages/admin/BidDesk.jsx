import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { Gavel, CheckCircle, XCircle, Star, AlertCircle } from 'lucide-react'

const STATUS_STYLES = {
  pending: { badge: 'badge-yellow', label: 'Pending' },
  accepted: { badge: 'badge-green', label: 'Accepted ✓' },
  rejected: { badge: 'badge-red', label: 'Rejected' },
  shortlisted: { badge: 'badge-blue', label: 'Shortlisted ⭐' },
}

// Admin review workspace for filtering student bids and recording decisions.
export default function AdminBidDesk() {
  const { bids, opportunities, students, updateBidStatus } = useAuth()
  // Keep the active status filter and the currently edited decision together.
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedBid, setSelectedBid] = useState(null)
  const [actionForm, setActionForm] = useState({ decision: '', note: '' })
  const [error, setError] = useState('')

  // Narrow the bid list and derive the count displayed on each filter button.
  const filtered = filterStatus === 'all' ? bids : bids.filter(b => b.status === filterStatus)

  // Validate the selected decision, save it, and close/reset the review form.
  function handleAction(e) {
    e.preventDefault()
    if (!actionForm.decision) { setError('Please select a decision.'); return }
    updateBidStatus(selectedBid.id, actionForm.decision, actionForm.note)
    setSelectedBid(null)
    setActionForm({ decision: '', note: '' })
  }

  const counts = {
    all: bids.length,
    pending: bids.filter(b => b.status === 'pending').length,
    shortlisted: bids.filter(b => b.status === 'shortlisted').length,
    accepted: bids.filter(b => b.status === 'accepted').length,
    rejected: bids.filter(b => b.status === 'rejected').length,
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Bid Desk" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{counts.all}</p>
              <p className="text-xs text-[#91A49A] mt-1">Total Bids</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-yellow-400">{counts.pending}</p>
              <p className="text-xs text-[#91A49A] mt-1">Pending</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{counts.accepted}</p>
              <p className="text-xs text-[#91A49A] mt-1">Accepted</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-red-400">{counts.rejected}</p>
              <p className="text-xs text-[#91A49A] mt-1">Rejected</p>
            </div>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'shortlisted', 'accepted', 'rejected'].map(s => (
              <button key={s}
                onClick={() => setFilterStatus(s)}
                className={`text-sm px-4 py-2 rounded-xl font-medium capitalize transition-all ${
                  filterStatus === s ? 'bg-[#00E59B] text-[#080E0C]' : 'btn-secondary'}`}
              >
                {s} {counts[s] !== undefined ? `(${counts[s]})` : ''}
              </button>
            ))}
          </div>

          {/* Filtered proposals, with actions available for pending decisions. */}
          {filtered.length === 0 ? (
            <div className="card text-center py-10">
              <Gavel size={40} className="text-[#24362D] mx-auto mb-3" />
              <p className="text-[#91A49A]">No bids found for this filter.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map(bid => {
                const opp = opportunities.find(o => o.id === bid.opportunityId)
                const style = STATUS_STYLES[bid.status] || STATUS_STYLES.pending
                return (
                  <div key={bid.id} className="card">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-semibold text-[#F1F7F3]">{bid.opportunityTitle}</h3>
                          <span className={style.badge}>{style.label}</span>
                        </div>
                        <p className="text-sm text-[#91A49A]">
                          By: <span className="text-[#F1F7F3] font-medium">{bid.studentName}</span> ·
                          Submitted: {bid.submittedDate}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xl font-bold text-[#00E59B]">₹{bid.proposedAmount?.toLocaleString()}</p>
                        {opp && <p className="text-xs text-[#91A49A]">Budget: ₹{opp.budget?.toLocaleString()}</p>}
                        <p className="text-xs text-[#91A49A]">Timeline: {bid.timeline}</p>
                      </div>
                    </div>

                    <div className="bg-[#17251F] rounded-xl p-3 mb-3">
                      <p className="text-xs text-[#91A49A] font-medium mb-1">Proposal</p>
                      <p className="text-sm text-[#F1F7F3] leading-relaxed">{bid.coverLetter}</p>
                    </div>

                    {bid.adminNote && (
                      <div className="mb-3 p-3 rounded-xl bg-[#17251F] border border-[#24362D]">
                        <p className="text-xs text-[#91A49A]">Admin Note: <span className="text-[#F1F7F3]">{bid.adminNote}</span></p>
                      </div>
                    )}

                    {bid.status === 'pending' && (
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-[#24362D]">
                        <button onClick={() => { setSelectedBid(bid); setActionForm({ decision: 'shortlisted', note: '' }) }}
                          className="btn-secondary flex items-center gap-1 text-xs px-3 py-1.5 text-blue-400 border-blue-800/40">
                          <Star size={12} /> Shortlist
                        </button>
                        <button onClick={() => { setSelectedBid(bid); setActionForm({ decision: 'accepted', note: '' }) }}
                          className="btn-primary flex items-center gap-1 text-xs px-3 py-1.5">
                          <CheckCircle size={12} /> Accept & Allocate
                        </button>
                        <button onClick={() => { setSelectedBid(bid); setActionForm({ decision: 'rejected', note: '' }) }}
                          className="btn-danger flex items-center gap-1 text-xs px-3 py-1.5">
                          <XCircle size={12} /> Reject
                        </button>
                      </div>
                    )}
                    {bid.status === 'shortlisted' && (
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-[#24362D]">
                        <button onClick={() => updateBidStatus(bid.id, 'accepted', 'Accepted after shortlisting.')}
                          className="btn-primary flex items-center gap-1 text-xs px-3 py-1.5">
                          <CheckCircle size={12} /> Accept & Allocate
                        </button>
                        <button onClick={() => updateBidStatus(bid.id, 'rejected', 'Not selected after shortlisting.')}
                          className="btn-danger flex items-center gap-1 text-xs px-3 py-1.5">
                          <XCircle size={12} /> Reject
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Decision modal collects the outcome and optional note for a student. */}
          <Modal isOpen={!!selectedBid} onClose={() => setSelectedBid(null)} title={`Bid Decision: ${selectedBid?.opportunityTitle}`}>
            {selectedBid && (
              <form onSubmit={handleAction} className="space-y-4">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                    <AlertCircle size={15} /> {error}
                  </div>
                )}
                <div className="card2 p-3">
                  <p className="text-sm font-medium text-[#F1F7F3]">Student: {selectedBid.studentName}</p>
                  <p className="text-sm text-[#00E59B] font-bold">Proposed: ₹{selectedBid.proposedAmount?.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Decision *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['shortlisted', 'accepted', 'rejected'].map(d => (
                      <button key={d} type="button"
                        onClick={() => setActionForm(p => ({ ...p, decision: d }))}
                        className={`py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                          actionForm.decision === d
                            ? d === 'accepted' ? 'bg-[#00E59B] text-[#080E0C]'
                              : d === 'rejected' ? 'bg-red-500/80 text-white'
                              : 'bg-blue-500/80 text-white'
                            : 'border border-[#24362D] text-[#91A49A]'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                  {actionForm.decision === 'accepted' && (
                    <p className="text-xs text-[#00E59B] mt-2">✓ Accepting will automatically create a project for this student.</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Note to Student (optional)</label>
                  <textarea className="input-field" rows={2} placeholder="Add a note for the student..."
                    value={actionForm.note} onChange={e => setActionForm(p => ({ ...p, note: e.target.value }))} />
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setSelectedBid(null)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Confirm Decision</button>
                </div>
              </form>
            )}
          </Modal>
        </main>
      </div>
    </div>
  )
}
