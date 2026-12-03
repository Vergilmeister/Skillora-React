import React from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import StatCard from '../../components/StatCard'
import { EarningsAreaChart } from '../../components/Chart'
import {
  DollarSign, FolderOpen, Gavel, Clock, TrendingUp,
  Briefcase, Star, Shield, ChevronRight, AlertCircle
} from 'lucide-react'
import { STUDENT_EARNINGS_DATA, RECENT_ACTIVITIES, CAPABILITY_DATA } from '../../data/dummyData'
import { Link } from 'react-router-dom'

// Ring visualization translates a capability tier into a progress percentage.
function CapabilityRing({ tier }) {
  const tiers = { Bronze: 33, Silver: 66, Gold: 90, Platinum: 100 }
  const pct = tiers[tier] || 33
  const r = 44
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  const colors = { Bronze: '#CD7F32', Silver: '#C0C0C0', Gold: '#FFD700', Platinum: '#00E59B' }
  const color = colors[tier] || '#00E59B'

  return (
    <div className="flex flex-col items-center">
      <svg width="120" height="120" className="rotate-[-90deg]">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#24362D" strokeWidth="8" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <div className="mt-[-70px] mb-6 text-center">
        <p className="text-2xl font-bold" style={{ color }}>{tier}</p>
        <p className="text-xs text-[#91A49A]">{pct}%</p>
      </div>
    </div>
  )
}

// Student home page consolidating earnings, workload, projects, and suggestions.
export default function StudentDashboard() {
  const { currentUser, students, bids, projects, earnings, workHours, opportunities,
    getStudentVerifiedEarnings, getWeeklyHours, getCurrentWeek, safeguards } = useAuth()

  // Keep the dashboard metrics scoped to the currently signed-in student.
  const myBids = bids.filter(b => b.studentId === currentUser?.id)
  const myProjects = projects.filter(p => p.studentId === currentUser?.id)
  const myEarnings = earnings.filter(e => e.studentId === currentUser?.id)
  const verifiedTotal = getStudentVerifiedEarnings(currentUser?.id)
  const pendingBids = myBids.filter(b => b.status === 'pending').length
  const activeProjects = myProjects.filter(p => p.status === 'in-progress').length

  // Compare logged hours against this week's institutional work-hour cap.
  const currentWeek = getCurrentWeek()
  const weekHours = getWeeklyHours(currentUser?.id, currentWeek)
  const limit = safeguards.weeklyHourLimit
  const isNearLimit = weekHours >= limit * 0.8
  const isOverLimit = weekHours >= limit

  // Merge profile details with session identity and safe defaults for missing data.
  const studentRecord = students.find(s => s.id === currentUser?.id)
  const student = {
    capabilityTier: 'Bronze',
    skills: [],
    ...currentUser,
    ...studentRecord,
  }

  // Show a small preview of active listings rather than the whole marketplace.
  const recommended = opportunities.filter(o => o.status === 'active').slice(0, 3)

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Student Dashboard" />

        {/* Toast handled globally */}
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Welcome */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#F1F7F3]">
                Welcome back, <span className="text-[#00E59B]">{currentUser?.name?.split(' ')[0]}</span> 👋
              </h2>
              <p className="text-sm text-[#91A49A] mt-1">Here's what's happening with your freelancing today.</p>
            </div>
            <Link to="/student/opportunities" className="btn-primary flex items-center gap-2 self-start">
              <Briefcase size={16} />
              Browse Opportunities
            </Link>
          </div>

          {/* Academic warning */}
          {(isNearLimit || isOverLimit) && (
            <div className={`flex items-center gap-3 p-4 rounded-xl border ${
              isOverLimit
                ? 'bg-red-900/20 border-red-800/40 text-red-400'
                : 'bg-yellow-900/20 border-yellow-800/40 text-yellow-400'
            }`}>
              <AlertCircle size={18} />
              <span className="text-sm font-medium">
                {isOverLimit
                  ? `⛔ You have exceeded your weekly ${limit}-hour work limit!`
                  : `⚠️ You are approaching your weekly ${limit}-hour limit (${weekHours} hrs used).`}
              </span>
            </div>
          )}

          {/* Key workload and earnings indicators for a quick daily overview. */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Verified Earnings" value={`₹${verifiedTotal.toLocaleString()}`}
              icon={DollarSign} color="green" trend={28} />
            <StatCard title="Active Projects" value={activeProjects}
              icon={FolderOpen} color="lime" subtitle="In progress" />
            <StatCard title="Pending Bids" value={pendingBids}
              icon={Gavel} color="blue" subtitle="Awaiting review" />
            <StatCard title="Weekly Hours" value={`${weekHours}/${limit}`}
              icon={Clock} color={isNearLimit ? 'yellow' : 'purple'} subtitle="hrs this week" />
          </div>

          {/* Earnings history and capability/skills summary. */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Earnings chart */}
            <div className="lg:col-span-2 card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-[#F1F7F3]">Earnings Overview</h3>
                  <p className="text-xs text-[#91A49A]">Monthly earnings trend</p>
                </div>
                <span className="badge-green">2026</span>
              </div>
              <EarningsAreaChart data={STUDENT_EARNINGS_DATA} dataKey="amount" color="#00E59B" />
            </div>

            {/* Capability ring */}
            <div className="card flex flex-col items-center justify-center">
              <h3 className="font-semibold text-[#F1F7F3] mb-4 self-start">Capability Tier</h3>
              <CapabilityRing tier={student.capabilityTier || 'Silver'} />
              <div className="w-full space-y-2">
                <p className="text-xs text-[#91A49A] font-semibold uppercase">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {(student.skills || []).map(skill => (
                    <span key={skill} className="badge-green">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recommended listings and recent platform events. */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recommended Opportunities */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#F1F7F3]">Recommended Opportunities</h3>
                <Link to="/student/opportunities" className="text-xs text-[#00E59B] hover:underline flex items-center gap-1">
                  View all <ChevronRight size={14} />
                </Link>
              </div>
              <div className="space-y-3">
                {recommended.length === 0 && (
                  <p className="text-sm text-[#91A49A] text-center py-4">No opportunities at the moment.</p>
                )}
                {recommended.map(opp => (
                  <div key={opp.id} className="card2 flex items-center justify-between hover:border-[#00E59B30] transition-all">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#F1F7F3] truncate">{opp.title}</p>
                      <p className="text-xs text-[#91A49A]">{opp.category} · {opp.duration}</p>
                    </div>
                    <div className="text-right ml-3">
                      <p className="text-sm font-bold text-[#00E59B]">₹{opp.budget?.toLocaleString()}</p>
                      <Link to="/student/opportunities" className="text-xs text-[#00E59B] hover:underline">Bid →</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 className="font-semibold text-[#F1F7F3] mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {RECENT_ACTIVITIES.slice(0, 5).map(act => (
                  <div key={act.id} className="flex items-start gap-3">
                    <span className="text-lg flex-shrink-0">{act.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F1F7F3] leading-relaxed">{act.message}</p>
                      <p className="text-xs text-[#91A49A] mt-0.5">{act.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Exam Dates */}
          {safeguards.examDates?.length > 0 && (
            <div className="card border-yellow-800/30" style={{ background: '#EAB30805' }}>
              <div className="flex items-center gap-2 mb-4">
                <Shield size={18} className="text-[#EAB308]" />
                <h3 className="font-semibold text-yellow-400">Upcoming Exam Dates</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {safeguards.examDates.map(ex => (
                  <div key={ex.id} className="card2 p-3">
                    <p className="text-sm font-medium text-[#F1F7F3]">{ex.subject}</p>
                    <p className="text-xs text-[#91A49A] mt-1">{ex.date} · {ex.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
