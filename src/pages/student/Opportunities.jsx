import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { Search, Filter, Briefcase, Calendar, Users, AlertCircle, ChevronRight } from 'lucide-react'

// Individual marketplace listing with details and an optional bid action.
function OpportunityCard({ opp, onApply, alreadyBid }) {
  // The detail dialog is independent for each card in the opportunity list.
  const [showDetail, setShowDetail] = useState(false)
  return (
    <>
      <div className={`card hover:border-[#00E59B30] transition-all duration-200 hover:translate-y-[-1px] ${
        opp.status === 'allocated' ? 'opacity-60' : ''
      }`}>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-[#F1F7F3] mb-1">{opp.title}</h3>
            <div className="flex flex-wrap gap-2">
              <span className="badge-green">{opp.category}</span>
              {opp.status === 'allocated' && <span className="badge-yellow">Allocated</span>}
              {alreadyBid && <span className="badge-blue">Bid Submitted</span>}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xl font-bold text-[#00E59B]">₹{opp.budget?.toLocaleString()}</p>
            <p className="text-xs text-[#91A49A]">{opp.duration}</p>
          </div>
        </div>

        <p className="text-sm text-[#91A49A] mb-4 line-clamp-2 leading-relaxed">{opp.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {(opp.skills || []).map(s => (
            <span key={s} className="text-xs px-2 py-0.5 rounded-md bg-[#17251F] text-[#91A49A] border border-[#24362D]">{s}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#24362D]">
          <div className="flex items-center gap-4 text-xs text-[#91A49A]">
            <span className="flex items-center gap-1"><Calendar size={12} />Due: {opp.deadline}</span>
            <span className="flex items-center gap-1"><Users size={12} />{opp.applicants || 0} applicants</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowDetail(true)} className="btn-secondary text-xs px-3 py-1.5">
              Details
            </button>
            {opp.status !== 'allocated' && !alreadyBid && (
              <button onClick={() => onApply(opp)} className="btn-primary text-xs px-3 py-1.5">
                Submit Bid
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title={opp.title} size="lg">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className="badge-green">{opp.category}</span>
            <span className="badge-green">Budget: ₹{opp.budget?.toLocaleString()}</span>
            <span className="badge-blue">Deadline: {opp.deadline}</span>
            <span className="badge-blue">Duration: {opp.duration}</span>
          </div>
          <p className="text-sm text-[#91A49A] leading-relaxed">{opp.description}</p>
          <div>
            <p className="text-sm font-medium text-[#F1F7F3] mb-2">Required Skills</p>
            <div className="flex flex-wrap gap-2">
              {(opp.skills || []).map(s => <span key={s} className="badge-green">{s}</span>)}
            </div>
          </div>
          <p className="text-xs text-[#91A49A]">Posted: {opp.postedDate} · {opp.applicants} applicants so far</p>
          {opp.status !== 'allocated' && !alreadyBid && (
            <button
              onClick={() => { setShowDetail(false); onApply(opp) }}
              className="btn-primary w-full py-3"
            >
              Submit My Bid
            </button>
          )}
          {alreadyBid && <p className="text-center text-sm text-[#00E59B] font-medium">✓ You have already submitted a bid.</p>}
        </div>
      </Modal>
    </>
  )
}

// Student marketplace with search/category filters and proposal submission.
export default function StudentOpportunities() {
  const { opportunities, bids, currentUser, submitBid } = useAuth()

  // Search/filter and bid-dialog state drive the marketplace's interactive views.
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [bidModal, setBidModal] = useState(null) // selected opportunity
  const [bidForm, setBidForm] = useState({ proposedAmount: '', timeline: '', coverLetter: '' })
  const [bidError, setBidError] = useState('')

  // Build category choices from current listings and apply both filters together.
  const categories = ['all', ...new Set(opportunities.map(o => o.category))]

  const filtered = opportunities.filter(o => {
    const matchSearch = o.title.toLowerCase().includes(search.toLowerCase()) ||
      o.category.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'all' || o.category === category
    return matchSearch && matchCat
  })

  // Validate the proposal, then submit it with the selected listing and student.
  function handleBidSubmit(e) {
    e.preventDefault()
    setBidError('')
    if (!bidForm.proposedAmount || !bidForm.timeline || !bidForm.coverLetter) {
      setBidError('Please fill all fields.')
      return
    }
    if (isNaN(bidForm.proposedAmount) || Number(bidForm.proposedAmount) <= 0) {
      setBidError('Enter a valid amount.')
      return
    }
    const result = submitBid({
      opportunityId: bidModal.id,
      opportunityTitle: bidModal.title,
      studentId: currentUser.id,
      studentName: currentUser.name,
      proposedAmount: Number(bidForm.proposedAmount),
      timeline: bidForm.timeline,
      coverLetter: bidForm.coverLetter,
    })
    if (!result.success) { setBidError(result.error); return }
    setBidModal(null)
    setBidForm({ proposedAmount: '', timeline: '', coverLetter: '' })
  }

  // Start a clean proposal draft for the chosen opportunity.
  function openBid(opp) {
    setBidModal(opp)
    setBidForm({ proposedAmount: '', timeline: '', coverLetter: '' })
    setBidError('')
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Opportunities" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#91A49A]" />
              <input
                className="input-field pl-9"
                placeholder="Search opportunities..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`text-sm px-4 py-2 rounded-xl font-medium transition-all capitalize ${
                    category === cat ? 'bg-[#00E59B] text-[#080E0C]' : 'btn-secondary'}`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Result count and matching opportunity cards (or the empty state). */}
          <p className="text-sm text-[#91A49A]">{filtered.length} opportunit{filtered.length !== 1 ? 'ies' : 'y'} found</p>

          {/* List */}
          <div className="space-y-4">
            {filtered.length === 0 && (
              <div className="card text-center py-10">
                <Briefcase size={40} className="text-[#24362D] mx-auto mb-3" />
                <p className="text-[#91A49A]">No opportunities match your search.</p>
              </div>
            )}
            {filtered.map(opp => (
              <OpportunityCard
                key={opp.id}
                opp={opp}
                onApply={openBid}
                alreadyBid={bids.some(b => b.opportunityId === opp.id && b.studentId === currentUser?.id)}
              />
            ))}
          </div>

          {/* Bid form captures proposed price, timeline, and a cover letter. */}
          <Modal isOpen={!!bidModal} onClose={() => setBidModal(null)} title="Submit Your Bid" size="md">
            {bidModal && (
              <form onSubmit={handleBidSubmit} className="space-y-4">
                <div className="card2 p-3">
                  <p className="text-sm font-medium text-[#F1F7F3]">{bidModal.title}</p>
                  <p className="text-xs text-[#91A49A] mt-1">Budget: ₹{bidModal.budget?.toLocaleString()} · Deadline: {bidModal.deadline}</p>
                </div>

                {bidError && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                    <AlertCircle size={15} /> {bidError}
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Your Proposed Amount (₹) *</label>
                  <input type="number" className="input-field" placeholder="e.g. 12000"
                    value={bidForm.proposedAmount}
                    onChange={e => setBidForm(p => ({ ...p, proposedAmount: e.target.value }))} />
                </div>

                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Delivery Timeline *</label>
                  <input className="input-field" placeholder="e.g. 3 weeks"
                    value={bidForm.timeline}
                    onChange={e => setBidForm(p => ({ ...p, timeline: e.target.value }))} />
                </div>

                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Cover Letter / Proposal *</label>
                  <textarea className="input-field" rows={4}
                    placeholder="Describe your experience, approach and why you're the best fit..."
                    value={bidForm.coverLetter}
                    onChange={e => setBidForm(p => ({ ...p, coverLetter: e.target.value }))} />
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setBidModal(null)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Submit Bid</button>
                </div>
              </form>
            )}
          </Modal>
        </main>
      </div>
    </div>
  )
}
