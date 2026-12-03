import React from 'react'

// Compact dashboard metric card with an optional icon, subtitle, and trend.
export default function StatCard({ title, value, subtitle, icon: Icon, color = 'green', trend }) {
  // Map the selected accent name to the card's background and text colors.
  const colorMap = {
    green: { bg: '#00E59B15', border: '#00E59B30', icon: '#00E59B', value: '#00E59B' },
    lime: { bg: '#B8F36B15', border: '#B8F36B30', icon: '#B8F36B', value: '#B8F36B' },
    blue: { bg: '#3B82F615', border: '#3B82F630', icon: '#3B82F6', value: '#3B82F6' },
    purple: { bg: '#A855F715', border: '#A855F730', icon: '#A855F7', value: '#A855F7' },
    yellow: { bg: '#EAB30815', border: '#EAB30830', icon: '#EAB308', value: '#EAB308' },
    red: { bg: '#EF444415', border: '#EF444430', icon: '#EF4444', value: '#EF4444' },
  }
  // Unknown color names fall back to the standard green treatment.
  const c = colorMap[color] || colorMap.green

  return (
    <div
      className="card hover:scale-[1.02] transition-transform duration-200 cursor-default"
      style={{ borderColor: c.border }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="p-2.5 rounded-xl"
          style={{ background: c.bg }}
        >
          {Icon && <Icon size={20} style={{ color: c.icon }} />}
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-medium ${trend >= 0 ? 'text-[#00E59B]' : 'text-red-400'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div>
        <p className="text-xs text-[#91A49A] font-medium uppercase tracking-wide mb-1">{title}</p>
        <p className="text-2xl font-bold" style={{ color: c.value }}>{value}</p>
        {subtitle && <p className="text-xs text-[#91A49A] mt-1">{subtitle}</p>}
      </div>
    </div>
  )
}
