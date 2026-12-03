import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { Shield, Plus, Trash2, Calendar, Clock, AlertCircle, Save } from 'lucide-react'

// Admin controls for academic work limits, blackout windows, and exam dates.
export default function AdminSafeguards() {
  const {
    safeguards, updateSafeguards, addBlackout, deleteBlackout,
    addExamDate, deleteExamDate, students, getWeeklyHours, getCurrentWeek
  } = useAuth()

  // Draft form values stay local until the admin saves a safeguard change.
  const [hourLimit, setHourLimit] = useState(safeguards.weeklyHourLimit)
  const [blackoutModal, setBlackoutModal] = useState(false)
  const [examModal, setExamModal] = useState(false)
  const [bpForm, setBpForm] = useState({ name: '', startDate: '', endDate: '', description: '' })
  const [exForm, setExForm] = useState({ subject: '', date: '', time: '' })
  const [error, setError] = useState('')

  // Use one week identifier for every student's monitored hours below.
  const currentWeek = getCurrentWeek()

  // Persist the validated weekly cap in the shared safeguard settings.
  function handleSaveLimit(e) {
    e.preventDefault()
    const val = Number(hourLimit)
    if (isNaN(val) || val < 1 || val > 60) return
    updateSafeguards({ weeklyHourLimit: val })
  }

  // Check the required date range before adding a no-work period.
  function handleAddBlackout(e) {
    e.preventDefault()
    setError('')
    if (!bpForm.name || !bpForm.startDate || !bpForm.endDate) {
      setError('Please fill all required fields.')
      return
    }
    addBlackout(bpForm)
    setBlackoutModal(false)
    setBpForm({ name: '', startDate: '', endDate: '', description: '' })
  }

  // Save a new exam schedule entry only after all exam details are provided.
  function handleAddExam(e) {
    e.preventDefault()
    setError('')
    if (!exForm.subject || !exForm.date || !exForm.time) {
      setError('Please fill all required fields.')
      return
    }
    addExamDate(exForm)
    setExamModal(false)
    setExForm({ subject: '', date: '', time: '' })
  }

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Academic Safeguards" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Weekly Hour Limit */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={18} className="text-[#00E59B]" />
              <h3 className="font-semibold text-[#F1F7F3]">Weekly Work-Hour Limit</h3>
            </div>
            <form onSubmit={handleSaveLimit} className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
              <div className="w-full sm:w-64">
                <label className="text-sm text-[#91A49A] block mb-2">Maximum Permitted Hours / Week</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  className="input-field"
                  value={hourLimit}
                  onChange={e => setHourLimit(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-primary flex items-center gap-2">
                <Save size={15} /> Update Limit
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Blackout Periods */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Shield size={18} className="text-yellow-400" />
                  <h3 className="font-semibold text-[#F1F7F3]">Blackout Periods</h3>
                </div>
                <button
                  onClick={() => { setBlackoutModal(true); setError('') }}
                  className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1"
                >
                  <Plus size={14} /> Add Period
                </button>
              </div>

              <div className="space-y-3">
                {safeguards.blackoutPeriods.length === 0 && (
                  <p className="text-sm text-[#91A49A] text-center py-6">No blackout periods configured.</p>
                )}
                {safeguards.blackoutPeriods.map(bp => (
                  <div key={bp.id} className="card2 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#F1F7F3] text-sm">{bp.name}</p>
                      <p className="text-xs text-yellow-400 mt-0.5">{bp.startDate} → {bp.endDate}</p>
                      {bp.description && <p className="text-xs text-[#91A49A] mt-1">{bp.description}</p>}
                    </div>
                    <button
                      onClick={() => deleteBlackout(bp.id)}
                      className="p-1.5 text-[#91A49A] hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Dates */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[#3B82F6]" />
                  <h3 className="font-semibold text-[#F1F7F3]">Examination Dates</h3>
                </div>
                <button
                  onClick={() => { setExamModal(true); setError('') }}
                  className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1"
                >
                  <Plus size={14} /> Add Exam
                </button>
              </div>

              <div className="space-y-3">
                {safeguards.examDates.length === 0 && (
                  <p className="text-sm text-[#91A49A] text-center py-6">No exam dates scheduled.</p>
                )}
                {safeguards.examDates.map(ex => (
                  <div key={ex.id} className="card2 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#F1F7F3] text-sm">{ex.subject}</p>
                      <p className="text-xs text-[#91A49A] mt-0.5">{ex.date} · {ex.time}</p>
                    </div>
                    <button
                      onClick={() => deleteExamDate(ex.id)}
                      className="p-1.5 text-[#91A49A] hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compare each student's current-week total with the configured limit. */}
          <div className="card">
            <h3 className="font-semibold text-[#F1F7F3] mb-4">Student Weekly Work Hours ({currentWeek})</h3>
            <div className="space-y-3">
              {students.map(student => {
                const hrs = getWeeklyHours(student.id, currentWeek)
                const pct = Math.min((hrs / safeguards.weeklyHourLimit) * 100, 100)
                return (
                  <div key={student.id} className="card2 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-sm font-medium text-[#F1F7F3]">{student.name}</span>
                        <span className="text-xs text-[#91A49A] ml-2">({student.studentId})</span>
                      </div>
                      <span className={`text-sm font-bold ${
                        hrs >= safeguards.weeklyHourLimit ? 'text-red-400' :
                        hrs >= safeguards.weeklyHourLimit * 0.8 ? 'text-yellow-400' : 'text-[#00E59B]'
                      }`}>
                        {hrs} / {safeguards.weeklyHourLimit} hrs
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#24362D]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${pct}%`,
                          background: hrs >= safeguards.weeklyHourLimit ? '#EF4444' : '#00E59B'
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Add Blackout Modal */}
          <Modal isOpen={blackoutModal} onClose={() => setBlackoutModal(false)} title="Add Blackout Period">
            <form onSubmit={handleAddBlackout} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                  <AlertCircle size={15} /> {error}
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Period Name *</label>
                <input className="input-field" placeholder="e.g. Mid-Semester Exams"
                  value={bpForm.name} onChange={e => setBpForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Start Date *</label>
                  <input type="date" className="input-field"
                    value={bpForm.startDate} onChange={e => setBpForm(p => ({ ...p, startDate: e.target.value }))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">End Date *</label>
                  <input type="date" className="input-field"
                    value={bpForm.endDate} onChange={e => setBpForm(p => ({ ...p, endDate: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Description</label>
                <textarea className="input-field" rows={2} placeholder="Details about restriction..."
                  value={bpForm.description} onChange={e => setBpForm(p => ({ ...p, description: e.target.value }))} />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setBlackoutModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">Add Period</button>
              </div>
            </form>
          </Modal>

          {/* Add Exam Modal */}
          <Modal isOpen={examModal} onClose={() => setExamModal(false)} title="Add Examination Date">
            <form onSubmit={handleAddExam} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                  <AlertCircle size={15} /> {error}
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Subject *</label>
                <input className="input-field" placeholder="e.g. Operating Systems"
                  value={exForm.subject} onChange={e => setExForm(p => ({ ...p, subject: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Date *</label>
                  <input type="date" className="input-field"
                    value={exForm.date} onChange={e => setExForm(p => ({ ...p, date: e.target.value }))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Time *</label>
                  <input className="input-field" placeholder="e.g. 10:00 AM"
                    value={exForm.time} onChange={e => setExForm(p => ({ ...p, time: e.target.value }))} />
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setExamModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">Add Exam</button>
              </div>
            </form>
          </Modal>
        </main>
      </div>
    </div>
  )
}
