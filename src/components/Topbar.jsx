import React from 'react'
import { Bell, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// Shared workspace header showing the current page, date, and user identity.
export default function Topbar({ title }) {
  const { currentUser, bids, earnings } = useAuth()

  // Admins see pending reviews; students see decisions on their own bids.
  const pendingBids = bids.filter(b => b.status === 'pending').length
  const pendingEarnings = earnings.filter(e => e.status === 'pending').length
  const notifCount = currentUser?.role === 'admin'
    ? pendingBids + pendingEarnings
    : bids.filter(b => b.studentId === currentUser?.id && b.status !== 'pending').length

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-[#080E0C]/95 border-b border-[#24362D] backdrop-blur-sm">
      <div className="flex items-center gap-4 pl-10 lg:pl-0">
        <div>
          <h1 className="text-xl font-bold text-[#F1F7F3]">{title}</h1>
          <p className="text-xs text-[#91A49A]">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <div className="relative">
          <button className="p-2 rounded-xl bg-[#111D18] border border-[#24362D] text-[#91A49A] hover:text-[#F1F7F3] hover:border-[#00E59B] transition-all">
            <Bell size={18} />
          </button>
          {notifCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#00E59B] text-[#080E0C] text-[10px] font-bold flex items-center justify-center">
              {notifCount}
            </span>
          )}
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#111D18] border border-[#24362D]">
          <div className="w-7 h-7 rounded-full bg-[#00E59B25] border border-[#00E59B40] flex items-center justify-center text-xs font-bold text-[#00E59B]">
            {currentUser?.avatar}
          </div>
          <span className="text-sm font-medium text-[#F1F7F3] hidden sm:block">{currentUser?.name}</span>
        </div>
      </div>
    </header>
  )
}
