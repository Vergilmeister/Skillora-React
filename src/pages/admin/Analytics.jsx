import React from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import StatCard from '../../components/StatCard'
import { MonthlyBarChart, CapabilityPieChart, StudentBarChart } from '../../components/Chart'
import { Users, DollarSign, BookOpen, Gavel } from 'lucide-react'
import { MONTHLY_EARNINGS_DATA, CAPABILITY_DATA } from '../../data/dummyData'

// Admin reporting page that summarizes participation, payouts, and learning.
export default function AdminAnalytics() {
  const { students, bids, training, getTotalVerifiedEarnings } = useAuth()

  // Derive headline KPIs from the current shared student and activity records.
  const verifiedTotal = getTotalVerifiedEarnings()
  const acceptedBids = bids.filter(b => b.status === 'accepted').length
  const bidSuccessRate = bids.length > 0 ? Math.round((acceptedBids / bids.length) * 100) : 0

  const totalCompletions = training.reduce((sum, t) => sum + t.completedBy.length, 0)
  const maxPossible = training.length * Math.max(students.length, 1)
  const trainingRate = Math.round((totalCompletions / maxPossible) * 100)

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Institutional Analytics" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Active Participation" value={`${students.filter(s => s.status === 'active').length}/${students.length}`}
              icon={Users} color="green" subtitle="Active students" />
            <StatCard title="Verified Earnings" value={`₹${verifiedTotal.toLocaleString()}`}
              icon={DollarSign} color="lime" trend={28} />
            <StatCard title="Training Completion" value={`${trainingRate}%`}
              icon={BookOpen} color="blue" subtitle={`${totalCompletions} completions`} />
            <StatCard title="Bid Success Rate" value={`${bidSuccessRate}%`}
              icon={Gavel} color="purple" subtitle={`${acceptedBids} of ${bids.length} bids`} />
          </div>

          {/* Earnings and participation trends shown as side-by-side charts. */}
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-semibold text-[#F1F7F3] mb-1">Verified Monthly Earnings</h3>
              <p className="text-xs text-[#91A49A] mb-4">Institutional payout growth across 2026</p>
              <MonthlyBarChart data={MONTHLY_EARNINGS_DATA} />
            </div>

            <div className="card">
              <h3 className="font-semibold text-[#F1F7F3] mb-1">Student Participation Trend</h3>
              <p className="text-xs text-[#91A49A] mb-4">Active student freelancers per month</p>
              <StudentBarChart data={MONTHLY_EARNINGS_DATA} />
            </div>
          </div>

          {/* Tier distribution and per-module training completion percentages. */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="card">
              <h3 className="font-semibold text-[#F1F7F3] mb-1">Capability Tier Distribution</h3>
              <p className="text-xs text-[#91A49A] mb-4">Breakdown of student skill tiers</p>
              <CapabilityPieChart data={CAPABILITY_DATA} />
            </div>

            <div className="lg:col-span-2 card">
              <h3 className="font-semibold text-[#F1F7F3] mb-4">Training Module Engagement</h3>
              <div className="space-y-3">
                {training.map(mod => {
                  const pct = students.length > 0 ? Math.round((mod.completedBy.length / students.length) * 100) : 0
                  return (
                    <div key={mod.id} className="card2 p-3">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-[#F1F7F3]">{mod.thumbnail} {mod.title}</span>
                        <span className="text-xs font-bold text-[#00E59B]">{mod.completedBy.length} students ({pct}%)</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#24362D]">
                        <div className="h-full rounded-full bg-[#00E59B]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
