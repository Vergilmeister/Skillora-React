import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import { Gavel, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

const STATUS_MAP = {
  pending: { label: 'Pending Review', badge: 'badge-yellow', icon: Clock },
  accepted: { label: 'Accepted ✓', badge: 'badge-green', icon: CheckCircle },
  rejected: { label: 'Rejected', badge: 'badge-red', icon: XCircle },
  shortlisted: { label: 'Shortlisted ⭐', badge: 'badge-blue', icon: CheckCircle },
}

// Student bid history with current review status and any administrator feedback.
export default function StudentBids() {
  const { currentUser, bids, opportunities } = useAuth()
  // Restrict both the displayed list and summary counts to this student's bids.
  const myBids = bids.filter(b => b.studentId === currentUser?.id)

  const pending = myBids.filter(b => b.status === 'pending').length
  const accepted = myBids.filter(b => b.status === 'accepted').length
  const rejected = myBids.filter(b => b.status === 'rejected').length

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="My Bids" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center">
              <p className="text-2xl font-bold text-yellow-400">{pending}</p>
              <p className="text-xs text-[#91A49A] mt-1">Pending</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{accepted}</p>
              <p className="text-xs text-[#91A49A] mt-1">Accepted</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-red-400">{rejected}</p>
              <p className="text-xs text-[#91A49A] mt-1">Rejected</p>
            </div>
          </div>

          {/* Bid cards show proposals, matched opportunity details, and decisions. */}
          {myBids.length === 0 ? (
            <div className="card text-center py-14">
              <Gavel size={40} className="text-[#24362D] mx-auto mb-3" />
              <p className="text-[#91A49A] mb-4">You haven't submitted any bids yet.</p>
              <Link to="/student/opportunities" className="btn-primary inline-block">Browse Opportunities</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {myBids.map(bid => {
                const info = STATUS_MAP[bid.status] || STATUS_MAP.pending
                const Icon = info.icon
                const opp = opportunities.find(o => o.id === bid.opportunityId)

                return (
                  <div key={bid.id} className="card hover:border-[#24362D] transition-all">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-semibold text-[#F1F7F3] mb-1">{bid.opportunityTitle}</h3>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={info.badge + ' flex items-center gap-1 text-xs'}>
                            <Icon size={12} /> {info.label}
                          </span>
                          <span className="text-xs text-[#91A49A]">Submitted: {bid.submittedDate}</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xl font-bold text-[#00E59B]">₹{bid.proposedAmount?.toLocaleString()}</p>
                        <p className="text-xs text-[#91A49A]">{bid.timeline}</p>
                      </div>
                    </div>

                    <div className="bg-[#17251F] rounded-xl p-3 mb-3">
                      <p className="text-xs text-[#91A49A] font-medium mb-1">Your Proposal</p>
                      <p className="text-sm text-[#F1F7F3] leading-relaxed">{bid.coverLetter}</p>
                    </div>

                    {opp && (
                      <div className="flex items-center gap-4 text-xs text-[#91A49A]">
                        <span>Category: <span className="text-[#F1F7F3]">{opp.category}</span></span>
                        <span>Budget: <span className="text-[#F1F7F3]">₹{opp.budget?.toLocaleString()}</span></span>
                        <span>Deadline: <span className="text-[#F1F7F3]">{opp.deadline}</span></span>
                      </div>
                    )}

                    {bid.adminNote && (
                      <div className="mt-3 p-3 rounded-xl bg-[#17251F] border border-[#24362D]">
                        <p className="text-xs text-[#91A49A] font-medium mb-1">Admin Feedback</p>
                        <p className="text-sm text-[#F1F7F3]">{bid.adminNote}</p>
                      </div>
                    )}

                    {bid.status === 'accepted' && (
                      <div className="mt-3 p-3 rounded-xl bg-[#00E59B10] border border-[#00E59B25]">
                        <p className="text-sm text-[#00E59B] font-medium">🎉 Congratulations! Your bid was accepted and a project has been allocated to you.</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
