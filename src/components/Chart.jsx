import React from 'react'
// Recharts provides responsive charts and the visual primitives used below.
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const TOOLTIP_STYLE = {
  backgroundColor: '#111D18',
  border: '1px solid #24362D',
  borderRadius: '12px',
  color: '#F1F7F3',
  fontSize: '13px',
}

// Shared chart components keep the dashboard's earnings visuals consistent.
export function EarningsAreaChart({ data, dataKey = 'amount', color = '#00E59B' }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#24362D" />
        <XAxis dataKey="month" stroke="#91A49A" tick={{ fontSize: 12 }} />
        <YAxis stroke="#91A49A" tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => [`₹${v.toLocaleString()}`, 'Earnings']} />
        <Area type="monotone" dataKey={dataKey} stroke={color} fill="url(#areaGrad)" strokeWidth={2} dot={{ fill: color, r: 4 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function MonthlyBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#24362D" />
        <XAxis dataKey="month" stroke="#91A49A" tick={{ fontSize: 12 }} />
        <YAxis stroke="#91A49A" tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => [`₹${v.toLocaleString()}`, 'Earnings']} />
        <Bar dataKey="earnings" fill="#00E59B" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function CapabilityPieChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={85}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => [`${v}%`, 'Students']} />
        <Legend
          formatter={(value) => <span style={{ color: '#91A49A', fontSize: '12px' }}>{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function StudentBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#24362D" />
        <XAxis dataKey="month" stroke="#91A49A" tick={{ fontSize: 12 }} />
        <YAxis stroke="#91A49A" tick={{ fontSize: 12 }} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Bar dataKey="students" fill="#B8F36B" radius={[6, 6, 0, 0]} name="Students" />
      </BarChart>
    </ResponsiveContainer>
  )
}
