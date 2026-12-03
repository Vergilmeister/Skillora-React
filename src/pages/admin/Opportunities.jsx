import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { Plus, Edit3, Trash2, Users, Calendar, AlertCircle, Briefcase } from 'lucide-react'

const CATEGORIES = ['Web Development', 'UI/UX Design', 'Data Science', 'Content Writing', 'Digital Marketing', 'Programming', 'Other']

// Top-level form component keeps input DOM nodes stable while form state changes.
function OpportunityForm({ form, setForm, error, onSubmit, submitLabel, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
          <AlertCircle size={15} /> {error}
        </div>
      )}
      <div>
        <label className="text-sm font-medium text-[#91A49A] block mb-2">Title *</label>
        <input className="input-field" placeholder="Opportunity title"
          value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Category *</label>
          <select className="input-field" value={form.category}
            onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
            <option value="">Select category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Budget (₹) *</label>
          <input type="number" className="input-field" placeholder="e.g. 15000"
            value={form.budget} onChange={e => setForm(p => ({ ...p, budget: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Deadline *</label>
          <input type="date" className="input-field"
            value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Duration</label>
          <input className="input-field" placeholder="e.g. 3 weeks"
            value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-[#91A49A] block mb-2">Required Skills (comma-separated)</label>
        <input className="input-field" placeholder="React.js, Python, Figma..."
          value={form.skills} onChange={e => setForm(p => ({ ...p, skills: e.target.value }))} />
      </div>
      <div>
        <label className="text-sm font-medium text-[#91A49A] block mb-2">Description *</label>
        <textarea className="input-field" rows={3} placeholder="Detailed description of the project..."
          value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" className="btn-primary flex-1">{submitLabel}</button>
      </div>
    </form>
  )
}

// Admin catalog for publishing and maintaining student project opportunities.
export default function AdminOpportunities() {
  const { opportunities, addOpportunity, updateOpportunity, deleteOpportunity, bids } = useAuth()

  // Modal selection and shared form state support both create and edit workflows.
  const [addModal, setAddModal] = useState(false)
  const [editModal, setEditModal] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', category: '', budget: '', deadline: '', duration: '', skills: '' })
  const [error, setError] = useState('')

  // Restore blank defaults when opening or leaving either opportunity form.
  function resetForm() {
    setForm({ title: '', description: '', category: '', budget: '', deadline: '', duration: '', skills: '' })
    setError('')
  }

  // Validate required listing details, normalize numeric and comma-separated input.
  function handleAdd(e) {
    e.preventDefault()
    if (!form.title || !form.description || !form.category || !form.budget || !form.deadline) {
      setError('Please fill all required fields.'); return
    }
    addOpportunity({
      ...form,
      budget: Number(form.budget),
      skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
    })
    setAddModal(false)
    resetForm()
  }

  // Reuse the same form values to update an existing opportunity.
  function handleEdit(e) {
    e.preventDefault()
    if (!form.title || !form.budget) { setError('Required fields missing.'); return }
    updateOpportunity(editModal.id, {
      ...form,
      budget: Number(form.budget),
      skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
    })
    setEditModal(null)
    resetForm()
  }

  // Copy the chosen listing into the shared edit form.
  function openEdit(opp) {
    setEditModal(opp)
    setForm({
      title: opp.title, description: opp.description, category: opp.category,
      budget: opp.budget, deadline: opp.deadline, duration: opp.duration,
      skills: (opp.skills || []).join(', '),
    })
    setError('')
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Opportunities" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#F1F7F3]">{opportunities.length} Total Opportunities</h2>
              <p className="text-sm text-[#91A49A]">Manage freelancing opportunities for students.</p>
            </div>
            <button onClick={() => { setAddModal(true); resetForm() }} className="btn-primary flex items-center gap-2">
              <Plus size={16} /> Create Opportunity
            </button>
          </div>

          {/* Quick stats summarize available listings and bid activity. */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{opportunities.filter(o => o.status === 'active').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Active</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#B8F36B]">{opportunities.filter(o => o.status === 'allocated').length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Allocated</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#91A49A]">{opportunities.reduce((s, o) => s + (o.applicants || 0), 0)}</p>
              <p className="text-xs text-[#91A49A] mt-1">Total Applications</p>
            </div>
          </div>

          {/* Opportunity cards include listing details and administrative actions. */}
          <div className="space-y-4">
            {opportunities.map(opp => {
              const oppBids = bids.filter(b => b.opportunityId === opp.id)
              return (
                <div key={opp.id} className="card">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-semibold text-[#F1F7F3]">{opp.title}</h3>
                        <span className={opp.status === 'active' ? 'badge-green' : 'badge-yellow'}>
                          {opp.status}
                        </span>
                      </div>
                      <p className="text-sm text-[#91A49A] mb-2 line-clamp-2">{opp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="badge-blue">{opp.category}</span>
                        {(opp.skills || []).slice(0, 3).map(s => (
                          <span key={s} className="text-xs px-2 py-0.5 rounded bg-[#17251F] text-[#91A49A] border border-[#24362D]">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="text-xl font-bold text-[#00E59B]">₹{opp.budget?.toLocaleString()}</p>
                      <p className="text-xs text-[#91A49A] flex items-center gap-1 justify-end">
                        <Calendar size={12} />{opp.deadline}
                      </p>
                      <p className="text-xs text-[#91A49A] flex items-center gap-1 justify-end">
                        <Users size={12} />{oppBids.length} bids
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-3 border-t border-[#24362D]">
                    <button onClick={() => openEdit(opp)} className="btn-secondary flex items-center gap-1 text-xs px-3 py-1.5">
                      <Edit3 size={12} /> Edit
                    </button>
                    <button onClick={() => deleteOpportunity(opp.id)} className="btn-danger flex items-center gap-1 text-xs px-3 py-1.5">
                      <Trash2 size={12} /> Delete
                    </button>
                    <button onClick={() => updateOpportunity(opp.id, { status: opp.status === 'active' ? 'closed' : 'active' })}
                      className="btn-secondary text-xs px-3 py-1.5">
                      {opp.status === 'active' ? 'Close' : 'Reopen'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <Modal isOpen={addModal} onClose={() => { setAddModal(false); resetForm() }} title="Create Opportunity" size="lg">
            <OpportunityForm form={form} setForm={setForm} error={error} onSubmit={handleAdd}
              submitLabel="Create Opportunity" onCancel={() => { setAddModal(false); resetForm() }} />
          </Modal>

          <Modal isOpen={!!editModal} onClose={() => { setEditModal(null); resetForm() }} title="Edit Opportunity" size="lg">
            <OpportunityForm form={form} setForm={setForm} error={error} onSubmit={handleEdit}
              submitLabel="Save Changes" onCancel={() => { setEditModal(null); resetForm() }} />
          </Modal>
        </main>
      </div>
    </div>
  )
}
