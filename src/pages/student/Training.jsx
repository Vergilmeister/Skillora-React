import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import { BookOpen, CheckCircle, Clock, Users, ChevronDown, ChevronUp } from 'lucide-react'

const LEVEL_COLORS = { Beginner: '#00E59B', Intermediate: '#3B82F6', Advanced: '#A855F7' }

// Expandable training card with completion action and module information.
function TrainingCard({ module, completed, onComplete }) {
  // Expand to reveal a longer description and the completion control.
  const [expanded, setExpanded] = useState(false)
  const color = LEVEL_COLORS[module.level] || '#00E59B'

  return (
    <div className={`card transition-all duration-200 ${completed ? 'border-[#00E59B30]' : 'hover:border-[#24362D]'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <div className="text-3xl flex-shrink-0">{module.thumbnail}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="font-semibold text-[#F1F7F3]">{module.title}</h3>
              {completed && <span className="badge-green">✓ Completed</span>}
            </div>
            <div className="flex items-center gap-3 text-xs text-[#91A49A] mb-2 flex-wrap">
              <span style={{ color }} className="font-medium">{module.level}</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Clock size={12} />{module.duration}</span>
              <span>·</span>
              <span>{module.modules} modules</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Users size={12} />{module.completedBy.length} completed</span>
            </div>
            <span className="badge-blue text-xs">{module.category}</span>
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-1.5 text-[#91A49A] hover:text-[#F1F7F3] flex-shrink-0"
        >
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-[#24362D]">
          <p className="text-sm text-[#91A49A] leading-relaxed mb-4">{module.description}</p>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#91A49A]">Instructor: <span className="text-[#F1F7F3]">{module.instructor}</span></p>
            {!completed ? (
              <button onClick={() => onComplete(module.id)} className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
                <CheckCircle size={15} />
                Mark Complete
              </button>
            ) : (
              <span className="text-sm text-[#00E59B] flex items-center gap-1 font-medium">
                <CheckCircle size={15} /> Completed
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Student learning catalog with category/completion filters and progress summary.
export default function StudentTraining() {
  const { currentUser, training, markTrainingComplete } = useAuth()
  // Filter state supports all modules, completed modules, or one category.
  const [filter, setFilter] = useState('all')

  const categories = ['all', ...new Set(training.map(t => t.category))]

  // Derive matching modules and the current user's completed-module count.
  // Select all training, only completed modules, or modules in one category.
  const filtered = training.filter(t =>
    filter === 'all' ? true :
    filter === 'completed' ? t.completedBy.includes(currentUser?.id) :
    t.category === filter
  )

  const completedCount = training.filter(t => t.completedBy.includes(currentUser?.id)).length

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Training Modules" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#00E59B]">{training.length}</p>
              <p className="text-xs text-[#91A49A] mt-1">Total Modules</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#B8F36B]">{completedCount}</p>
              <p className="text-xs text-[#91A49A] mt-1">Completed</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-[#3B82F6]">{training.length - completedCount}</p>
              <p className="text-xs text-[#91A49A] mt-1">Remaining</p>
            </div>
          </div>

          {/* Overall completion percentage across the available training catalog. */}
          <div className="card">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-[#F1F7F3]">Overall Progress</span>
              <span className="text-sm font-bold text-[#00E59B]">
                {Math.round((completedCount / training.length) * 100)}%
              </span>
            </div>
            <div className="h-3 rounded-full bg-[#24362D]">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(completedCount / training.length) * 100}%`,
                  background: 'linear-gradient(to right, #00E59B, #B8F36B)'
                }}
              />
            </div>
          </div>

          {/* Tabs select all, completed, or category-specific module lists. */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`text-sm px-4 py-2 rounded-xl font-medium transition-all ${
                filter === 'all' ? 'bg-[#00E59B] text-[#080E0C]' : 'btn-secondary'}`}
            >All</button>
            <button
              onClick={() => setFilter('completed')}
              className={`text-sm px-4 py-2 rounded-xl font-medium transition-all ${
                filter === 'completed' ? 'bg-[#00E59B] text-[#080E0C]' : 'btn-secondary'}`}
            >✓ Completed</button>
            {categories.filter(c => c !== 'all').map(cat => (
              <button key={cat}
                onClick={() => setFilter(cat)}
                className={`text-sm px-4 py-2 rounded-xl font-medium transition-all ${
                  filter === cat ? 'bg-[#00E59B] text-[#080E0C]' : 'btn-secondary'}`}
              >{cat}</button>
            ))}
          </div>

          {/* Training list */}
          <div className="space-y-4">
            {filtered.length === 0 && (
              <div className="card text-center py-10">
                <BookOpen size={40} className="text-[#24362D] mx-auto mb-3" />
                <p className="text-[#91A49A]">No modules found for this filter.</p>
              </div>
            )}
            {filtered.map(module => (
              <TrainingCard
                key={module.id}
                module={module}
                completed={module.completedBy.includes(currentUser?.id)}
                onComplete={id => markTrainingComplete(id, currentUser.id)}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
