import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import Modal from '../../components/Modal'
import { Clock, Plus, AlertCircle, Shield, Trash2 } from 'lucide-react'

// Work-hour logbook that enforces weekly caps and blackout date restrictions.
export default function StudentWorkHours() {
  const { currentUser, workHours, addWorkHours, deleteWorkHours,
    getWeeklyHours, getCurrentWeek, safeguards, isBlackoutPeriod } = useAuth()

  // Derive this student's logs and current weekly usage from shared context.
  const myHours = workHours.filter(w => w.studentId === currentUser?.id)
  const currentWeek = getCurrentWeek()
  const weekHours = getWeeklyHours(currentUser?.id, currentWeek)
  const limit = safeguards.weeklyHourLimit
  const pct = Math.min((weekHours / limit) * 100, 100)

  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ date: new Date().toISOString().split('T')[0], hours: '', project: '', description: '' })
  const [error, setError] = useState('')

  // Convert the selected date into the same year-week key used by the dashboard.
  function getWeekId(date) {
    const d = new Date(date)
    const startOfYear = new Date(d.getFullYear(), 0, 1)
    const week = Math.ceil(((d - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7)
    return `${d.getFullYear()}-W${String(week).padStart(2, '0')}`
  }

  // Enforce hour, blackout, and weekly-limit rules before recording a work log.
  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.date || !form.hours || !form.project) {
      setError('Please fill all required fields.')
      return
    }
    const h = Number(form.hours)
    if (isNaN(h) || h <= 0 || h > 24) {
      setError('Enter valid hours (1–24).')
      return
    }
    if (isBlackoutPeriod(form.date)) {
      setError('This date falls within an Exam Blackout Period. Freelancing work is restricted.')
      return
    }
    if (weekHours + h > limit) {
      setError(`Adding ${h} hours will exceed your weekly ${limit}-hour limit (currently at ${weekHours} hrs).`)
      return
    }
    addWorkHours({
      studentId: currentUser.id,
      date: form.date,
      hours: h,
      project: form.project,
      description: form.description,
      week: getWeekId(form.date),
    })
    setModal(false)
    setForm({ date: new Date().toISOString().split('T')[0], hours: '', project: '', description: '' })
  }

  // Group saved entries by week so past hours can be reviewed together.
  const grouped = {}
  myHours.forEach(wh => {
    if (!grouped[wh.week]) grouped[wh.week] = []
    grouped[wh.week].push(wh)
  })
  const sortedWeeks = Object.keys(grouped).sort().reverse()

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Work Hours" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* This week card */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-[#F1F7F3]">This Week's Hours</h3>
                <p className="text-xs text-[#91A49A]">{currentWeek}</p>
              </div>
              <button onClick={() => setModal(true)} className="btn-primary flex items-center gap-2">
                <Plus size={15} />
                Log Hours
              </button>
            </div>

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-[#91A49A]">Hours Used</span>
              <span className={`text-lg font-bold ${
                weekHours >= limit ? 'text-red-400' : weekHours >= limit * 0.8 ? 'text-yellow-400' : 'text-[#00E59B]'
              }`}>
                {weekHours} / {limit} hrs
              </span>
            </div>

            <div className="h-4 rounded-full bg-[#24362D] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${pct}%`,
                  background: weekHours >= limit
                    ? '#EF4444'
                    : weekHours >= limit * 0.8
                    ? 'linear-gradient(to right, #EAB308, #EF4444)'
                    : 'linear-gradient(to right, #00E59B, #B8F36B)'
                }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-[#91A49A]">
              <span>0 hrs</span>
              <span className="text-[#EAB308]">Limit: {limit} hrs</span>
            </div>

            {weekHours >= limit && (
              <div className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                <AlertCircle size={16} />
                You have reached your weekly work-hour limit. No more hours can be added this week.
              </div>
            )}
            {weekHours >= limit * 0.8 && weekHours < limit && (
              <div className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-yellow-900/20 border border-yellow-800/40 text-yellow-400 text-sm">
                <Shield size={16} />
                You are approaching your weekly limit. Only {limit - weekHours} hours remaining.
              </div>
            )}
          </div>

          {/* Configured blackout windows remind students when work is restricted. */}
          {safeguards.blackoutPeriods?.length > 0 && (
            <div className="card border-yellow-800/30" style={{ background: '#EAB30805' }}>
              <div className="flex items-center gap-2 mb-3">
                <Shield size={18} className="text-yellow-400" />
                <h3 className="font-semibold text-yellow-400">Exam Blackout Periods</h3>
              </div>
              <div className="space-y-2">
                {safeguards.blackoutPeriods.map(bp => (
                  <div key={bp.id} className="card2 p-3">
                    <p className="text-sm font-medium text-[#F1F7F3]">{bp.name}</p>
                    <p className="text-xs text-[#91A49A]">{bp.startDate} to {bp.endDate}</p>
                    <p className="text-xs text-yellow-400 mt-1">{bp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Weekly log cards, or an invitation to add the first work entry. */}
          {sortedWeeks.length === 0 ? (
            <div className="card text-center py-10">
              <Clock size={40} className="text-[#24362D] mx-auto mb-3" />
              <p className="text-[#91A49A] mb-4">No work hours logged yet.</p>
              <button onClick={() => setModal(true)} className="btn-primary">Log Your First Hours</button>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedWeeks.map(week => {
                const logs = grouped[week]
                const total = logs.reduce((s, l) => s + l.hours, 0)
                return (
                  <div key={week}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-[#F1F7F3]">{week}</h3>
                      <span className={`text-sm font-bold ${
                        total >= limit ? 'text-red-400' : total >= limit * 0.8 ? 'text-yellow-400' : 'text-[#00E59B]'
                      }`}>
                        {total} hrs total
                      </span>
                    </div>
                    <div className="space-y-2">
                      {logs.map(log => (
                        <div key={log.id} className="card flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-[#17251F] flex flex-col items-center justify-center flex-shrink-0">
                            <span className="text-lg font-bold text-[#00E59B]">{log.hours}</span>
                            <span className="text-xs text-[#91A49A]">hrs</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#F1F7F3]">{log.project}</p>
                            <p className="text-xs text-[#91A49A]">{log.date}</p>
                            {log.description && (
                              <p className="text-xs text-[#91A49A] mt-0.5">{log.description}</p>
                            )}
                          </div>
                          <button
                            onClick={() => deleteWorkHours(log.id)}
                            className="p-1.5 text-[#91A49A] hover:text-red-400 transition-colors flex-shrink-0"
                            title="Delete log"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Modal form checks date, duration, weekly cap, and blackout eligibility. */}
          <Modal isOpen={modal} onClose={() => setModal(false)} title="Log Work Hours">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-900/20 border border-red-800/40 text-red-400 text-sm">
                  <AlertCircle size={15} /> {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Date *</label>
                  <input type="date" className="input-field"
                    value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#91A49A] block mb-2">Hours *</label>
                  <input type="number" min="0.5" max="24" step="0.5" className="input-field"
                    placeholder="e.g. 3"
                    value={form.hours} onChange={e => setForm(p => ({ ...p, hours: e.target.value }))} />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Project / Task *</label>
                <input className="input-field" placeholder="Project name or task description"
                  value={form.project} onChange={e => setForm(p => ({ ...p, project: e.target.value }))} />
              </div>

              <div>
                <label className="text-sm font-medium text-[#91A49A] block mb-2">Work Description</label>
                <textarea className="input-field" rows={2}
                  placeholder="Briefly describe what you worked on..."
                  value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
              </div>

              <div className="card2 p-3 text-sm text-[#91A49A]">
                Weekly limit: <span className="text-[#F1F7F3] font-medium">{limit} hrs</span> ·
                Used: <span className="text-[#00E59B] font-medium">{weekHours} hrs</span> ·
                Remaining: <span className="text-[#F1F7F3] font-medium">{limit - weekHours} hrs</span>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">Log Hours</button>
              </div>
            </form>
          </Modal>
        </main>
      </div>
    </div>
  )
}
