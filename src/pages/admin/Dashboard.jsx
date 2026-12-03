import React from 'react'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'
import Topbar from '../../components/Topbar'
import StatCard from '../../components/StatCard'
import { MonthlyBarChart, CapabilityPieChart, StudentBarChart } from '../../components/Chart'
import {
  Users, TrendingUp, Briefcase, Gavel, FolderOpen, DollarSign,
  Shield, AlertCircle, ChevronRight
} from 'lucide-react'
import { MONTHLY_EARNINGS_DATA, CAPABILITY_DATA, RECENT_ACTIVITIES } from '../../data/dummyData'
import { Link } from 'react-router-dom'

// Admin landing page combining platform KPIs, activity, and safeguard alerts.
export default function AdminDashboard() {
  const { students, opportunities, bids, projects, earnings, getTotalVerifiedEarnings, safeguards } = useAuth()

  // Calculate the summary figures used by KPI cards and attention links.
  const totalStudents = students.length
  const activeStudents = students.filter(s => s.status === 'active').length
  const pendingApprovals = students.filter(s => s.status === 'pending').length
  const verifiedTotal = getTotalVerifiedEarnings()
  const activeOpps = opportunities.filter(o => o.status === 'active').length
  const pendingBids = bids.filter(b => b.status === 'pending').length
  const allocatedProjects = projects.filter(p => p.status === 'in-progress' || p.status === 'submitted').length
  const pendingEarnings = earnings.filter(e => e.status === 'pending').length

  return (
    <div className="flex min-h-screen bg-[#080E0C]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Admin Command Centre" />
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-hidden">

          {/* Welcome */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#F1F7F3]">
                Institutional Overview <span className="text-[#00E59B]">🏛️</span>
              </h2>
              <p className="text-sm text-[#91A49A] mt-1">Monitor all student activities and platform performance.</p>
            </div>
            <div className="flex gap-3">
              {pendingApprovals > 0 && (
                <Link to="/admin/students" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-900/20 border border-yellow-800/40 text-yellow-400 text-sm">
                  <AlertCircle size={16} />
                  {pendingApprovals} Pending Approval{pendingApprovals > 1 ? 's' : ''}
                </Link>
              )}
              {pendingBids > 0 && (
                <Link to="/admin/biddesk" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-900/20 border border-blue-800/40 text-blue-400 text-sm">
                  <Gavel size={16} />
                  {pendingBids} Pending Bid{pendingBids > 1 ? 's' : ''}
                </Link>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Students" value={totalStudents} icon={Users} color="green" trend={12} />
            <StatCard title="Active Students" value={activeStudents} icon={TrendingUp} color="lime"
              subtitle={`${pendingApprovals} pending`} />
            <StatCard title="Verified Earnings" value={`₹${verifiedTotal.toLocaleString()}`}
              icon={DollarSign} color="purple" trend={28} />
            <StatCard title="Active Opportunities" value={activeOpps} icon={Briefcase} color="blue" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Pending Bids" value={pendingBids} icon={Gavel} color="yellow"
              subtitle="Awaiting review" />
            <StatCard title="Allocated Projects" value={allocatedProjects} icon={FolderOpen} color="green"
              subtitle="In progress" />
            <StatCard title="Pending Earnings" value={pendingEarnings} icon={DollarSign} color="yellow"
              subtitle="For verification" />
            <StatCard title="Blackout Periods" value={safeguards.blackoutPeriods?.length || 0}
              icon={Shield} color="red" subtitle="Active restrictions" />
          </div>

          {/* Earnings and capability charts provide a high-level platform view. */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-[#F1F7F3]">Monthly Earnings</h3>
                  <p className="text-xs text-[#91A49A]">Platform-wide verified earnings trend</p>
                </div>
                <span className="badge-green">2026</span>
              </div>
              <MonthlyBarChart data={MONTHLY_EARNINGS_DATA} />
            </div>

            <div className="card">
              <h3 className="font-semibold text-[#F1F7F3] mb-4">Capability Distribution</h3>
              <CapabilityPieChart data={CAPABILITY_DATA} />
            </div>
          </div>

          {/* Participation chart and recent event feed add operational context. */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Training completion */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#F1F7F3]">Student Participation (Monthly)</h3>
                <Link to="/admin/analytics" className="text-xs text-[#00E59B] hover:underline flex items-center gap-1">
                  Full Analytics <ChevronRight size={14} />
                </Link>
              </div>
              <StudentBarChart data={MONTHLY_EARNINGS_DATA} />
            </div>

            {/* Recent activity */}
            <div className="card">
              <h3 className="font-semibold text-[#F1F7F3] mb-4">Recent Platform Activity</h3>
              <div className="space-y-3">
                {RECENT_ACTIVITIES.map(act => (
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

          {/* Safeguard alerts */}
          {safeguards.blackoutPeriods?.length > 0 && (
            <div className="card border-yellow-800/30" style={{ background: '#EAB30805' }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Shield size={18} className="text-yellow-400" />
                  <h3 className="font-semibold text-yellow-400">Active Academic Safeguards</h3>
                </div>
                <Link to="/admin/safeguards" className="text-xs text-[#00E59B] hover:underline">Manage →</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {safeguards.blackoutPeriods.map(bp => (
                  <div key={bp.id} className="card2 p-3">
                    <p className="text-sm font-medium text-[#F1F7F3]">{bp.name}</p>
                    <p className="text-xs text-[#91A49A]">{bp.startDate} to {bp.endDate}</p>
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
