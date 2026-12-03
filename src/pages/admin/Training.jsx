import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { Plus, Edit3, Trash2, Users, BookOpen, AlertCircle } from 'lucide-react'

const CATEGORIES = ['Web Development', 'Programming', 'Design', 'Data Science', 'Marketing', 'Business', 'Other']
const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

// Top-level form component remains mounted, preserving focus and cursor position.
function TrainingForm({ form, setForm, error, onSubmit, submitLabel, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
          <AlertCircle size={15} /> {error}
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Title *</label>
          <input className="input-field" placeholder="Training module title"
            value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Category *</label>
          <select className="input-field" value={form.category}
            onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
            <option value="">Select category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Level *</label>
          <select className="input-field" value={form.level}
            onChange={e => setForm(p => ({ ...p, level: e.target.value }))}>
            {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Duration *</label>
          <input className="input-field" placeholder="e.g. 8 hours"
            value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">No. of Modules</label>
          <input type="number" className="input-field" placeholder="e.g. 10"
            value={form.modules} onChange={e => setForm(p => ({ ...p, modules: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Instructor *</label>
          <input className="input-field" placeholder="Instructor name"
            value={form.instructor} onChange={e => setForm(p => ({ ...p, instructor: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Thumbnail Emoji</label>
          <input className="input-field" placeholder="e.g. 📘"
            value={form.thumbnail} onChange={e => setForm(p => ({ ...p, thumbnail: e.target.value }))} />
        </div>
        <div className="col-span-2">
          <label className="text-sm font-medium text-[#91A49A] block mb-2">Description *</label>
          <textarea className="input-field" rows={3} placeholder="Module description..."
            value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
        </div>
      </div>
      <div className="flex gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" className="btn-primary flex-1">{submitLabel}</button>
      </div>
    </form>
  )
}

// Admin catalog manager for creating, editing, and deleting training modules.
export default function AdminTraining() {
  const { training, addTraining, updateTraining, deleteTraining, students } = useAuth()
  // The same draft form is reused by both the add and edit dialogs.
  const [addModal, setAddModal] = useState(false)
  const [editModal, setEditModal] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', category: '', duration: '', level: 'Beginner', instructor: '', modules: '', thumbnail: '📘' })
  const [error, setError] = useState('')

  // Restore the default module draft and remove any previous validation message.
  function resetForm() {
    setForm({ title: '', description: '', category: '', duration: '', level: 'Beginner', instructor: '', modules: '', thumbnail: '📘' })
    setError('')
  }

  // Validate and normalize the new module before adding it to shared state.
  function handleAdd(e) {
    e.preventDefault()
    if (!form.title || !form.description || !form.category || !form.duration || !form.instructor) {
      setError('Please fill all required fields.'); return
    }
    addTraining({ ...form, modules: Number(form.modules) || 1 })
    setAddModal(false)
    resetForm()
  }

  // Save edits to the selected module after checking its required details.
  function handleEdit(e) {
    e.preventDefault()
    if (!form.title || !form.description || !form.category) {
      setError('Please fill required fields.'); return
    }
    updateTraining(editModal.id, { ...form, modules: Number(form.modules) || 1 })
    setEditModal(null)
    resetForm()
  }

  // Preload the selected module's current values for editing.
  function openEdit(t) {
    setEditModal(t)
    setForm({ title: t.title, description: t.description, category: t.category,
      duration: t.duration, level: t.level, instructor: t.instructor,
      modules: t.modules, thumbnail: t.thumbnail })
    setError('')
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Training Management" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#F1F7F3]">{training.length} Training Modules</h2>
              <p className="text-sm text-[#91A49A]">Create and manage training content for students.</p>
            </div>
            <button onClick={() => { setAddModal(true); resetForm() }} className="btn-primary flex items-center gap-2">
              <Plus size={16} /> Add Module
            </button>
          </div>

          {/* Module cards expose module details, completion counts, and edit actions. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {training.map(module => (
              <div key={module.id} className="card hover:border-[#00E59B30] transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{module.thumbnail}</span>
                  <div className="flex gap-1.5">
                    <button onClick={() => openEdit(module)} className="p-1.5 text-[#91A49A] hover:text-[#00E59B] transition-colors">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => deleteTraining(module.id)} className="p-1.5 text-[#91A49A] hover:text-red-400 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-[#F1F7F3] mb-1">{module.title}</h3>
                <p className="text-xs text-[#91A49A] mb-3 line-clamp-2">{module.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="badge-green">{module.category}</span>
                  <span className="badge-blue">{module.level}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#24362D] text-xs text-[#91A49A]">
                  <span className="flex items-center gap-1"><BookOpen size={12} />{module.modules} modules · {module.duration}</span>
                  <span className="flex items-center gap-1 text-[#00E59B]">
                    <Users size={12} />{module.completedBy.length} completed
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Modal isOpen={addModal} onClose={() => { setAddModal(false); resetForm() }} title="Add Training Module" size="lg">
            <TrainingForm form={form} setForm={setForm} error={error} onSubmit={handleAdd}
              submitLabel="Add Module" onCancel={() => { setAddModal(false); resetForm() }} />
          </Modal>

          <Modal isOpen={!!editModal} onClose={() => { setEditModal(null); resetForm() }} title="Edit Training Module" size="lg">
            <TrainingForm form={form} setForm={setForm} error={error} onSubmit={handleEdit}
              submitLabel="Save Changes" onCancel={() => { setEditModal(null); resetForm() }} />
          </Modal>
        </main>
      </div>
    </div>
  )
}
