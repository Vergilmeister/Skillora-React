import React, { createContext, useContext, useState, useEffect } from 'react'
// Default records seed a new browser session before the user creates data.
import {
  DEMO_USERS,
  INITIAL_OPPORTUNITIES,
  INITIAL_BIDS,
  INITIAL_PROJECTS,
  INITIAL_EARNINGS,
  INITIAL_WORK_HOURS,
  INITIAL_TRAINING,
  INITIAL_SAFEGUARDS,
  INITIAL_STUDENTS,
} from '../data/dummyData'

// ─── Create Context ───────────────────────────────────────────────────────────
const AuthContext = createContext(null)

// ─── Helper: load from localStorage with fallback ────────────────────────────
// Parse a saved value safely; malformed or missing storage uses the seed value.
function load(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// ─── Provider ────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  // Session identity is persisted separately from the platform's shared records.
  const [currentUser, setCurrentUser] = useState(() => load('skillora_user', null))

  // Application data – loaded from localStorage, seeded with defaults if empty
  const [students, setStudents] = useState(() => load('skillora_students', INITIAL_STUDENTS))
  const [opportunities, setOpportunities] = useState(() => load('skillora_opportunities', INITIAL_OPPORTUNITIES))
  const [bids, setBids] = useState(() => load('skillora_bids', INITIAL_BIDS))
  const [projects, setProjects] = useState(() => load('skillora_projects', INITIAL_PROJECTS))
  const [earnings, setEarnings] = useState(() => load('skillora_earnings', INITIAL_EARNINGS))
  const [workHours, setWorkHours] = useState(() => load('skillora_workHours', INITIAL_WORK_HOURS))
  const [training, setTraining] = useState(() => load('skillora_training', INITIAL_TRAINING))
  const [safeguards, setSafeguards] = useState(() => load('skillora_safeguards', INITIAL_SAFEGUARDS))

  // Short-lived UI feedback is local to this provider and is not persisted.
  const [toast, setToast] = useState(null)

  // Keep the latest session and records available after a page refresh.
  useEffect(() => { save('skillora_user', currentUser) }, [currentUser])
  useEffect(() => { save('skillora_students', students) }, [students])
  useEffect(() => { save('skillora_opportunities', opportunities) }, [opportunities])
  useEffect(() => { save('skillora_bids', bids) }, [bids])
  useEffect(() => { save('skillora_projects', projects) }, [projects])
  useEffect(() => { save('skillora_earnings', earnings) }, [earnings])
  useEffect(() => { save('skillora_workHours', workHours) }, [workHours])
  useEffect(() => { save('skillora_training', training) }, [training])
  useEffect(() => { save('skillora_safeguards', safeguards) }, [safeguards])

  // Publish a success/error message, then clear it after a brief display period.
  function showToast(message, type = 'success') {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  // ── AUTH ACTIONS: verify demo or registered credentials and manage sessions ─
  function login(email, password) {
    const demoUser = DEMO_USERS.find(u => u.email === email && u.password === password)
    if (demoUser) {
      const { password: _, ...safeUser } = demoUser
      setCurrentUser(safeUser)
      return { success: true, user: safeUser }
    }
    const registeredStudent = students.find(s => s.email === email && s.password === password)
    if (registeredStudent) {
      const { password: _, ...safeUser } = registeredStudent
      const sessionUser = { ...safeUser, role: 'student' }
      setCurrentUser(sessionUser)
      return { success: true, user: sessionUser }
    }
    return { success: false, error: 'Invalid email or password.' }
  }

  function register(formData) {
    const exists = students.find(s => s.email === formData.email || s.studentId === formData.studentId)
    if (exists) return { success: false, error: 'Email or Student ID already registered.' }

    const newStudent = {
      id: `student-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      password: formData.password,
      studentId: formData.studentId,
      department: formData.department,
      year: formData.year,
      status: 'pending',
      joinDate: new Date().toISOString().split('T')[0],
      capabilityTier: 'Bronze',
      skills: [],
      avatar: formData.name.slice(0, 2).toUpperCase(),
      bio: '',
      phone: '',
      linkedin: '',
    }
    setStudents(prev => [...prev, newStudent])

    const sessionUser = {
      id: newStudent.id,
      name: newStudent.name,
      email: newStudent.email,
      role: 'student',
      avatar: newStudent.avatar,
    }
    setCurrentUser(sessionUser)
    return { success: true, user: sessionUser }
  }

  function logout() {
    setCurrentUser(null)
  }

  // ── STUDENT PROFILE: update the saved record and the active session copy ────
  function updateStudentProfile(studentId, updates) {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, ...updates } : s))
    if (currentUser?.id === studentId) {
      setCurrentUser(prev => ({ ...prev, ...updates }))
    }
    showToast('Profile updated successfully!')
  }

  // ── OPPORTUNITIES: create, edit, and remove administrator-posted work ───────
  function addOpportunity(data) {
    const opp = {
      id: `opp-${Date.now()}`,
      ...data,
      postedBy: 'admin-001',
      postedDate: new Date().toISOString().split('T')[0],
      applicants: 0,
      status: 'active',
    }
    setOpportunities(prev => [...prev, opp])
    showToast('Opportunity created successfully!')
    return opp
  }

  function updateOpportunity(id, updates) {
    setOpportunities(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o))
    showToast('Opportunity updated!')
  }

  function deleteOpportunity(id) {
    setOpportunities(prev => prev.filter(o => o.id !== id))
    showToast('Opportunity deleted.')
  }

  // ── BIDS: submit proposals and let admins progress them through review ──────
  function submitBid(data) {
    const existing = bids.find(b => b.opportunityId === data.opportunityId && b.studentId === data.studentId)
    if (existing) return { success: false, error: 'You have already submitted a bid for this opportunity.' }

    const bid = {
      id: `bid-${Date.now()}`,
      ...data,
      status: 'pending',
      submittedDate: new Date().toISOString().split('T')[0],
    }
    setBids(prev => [...prev, bid])
    setOpportunities(prev => prev.map(o =>
      o.id === data.opportunityId ? { ...o, applicants: (o.applicants || 0) + 1 } : o
    ))
    showToast('Bid submitted successfully!')
    return { success: true }
  }

  function updateBidStatus(bidId, status, adminNote = '') {
    setBids(prev => prev.map(b => b.id === bidId ? { ...b, status, adminNote } : b))

    // Acceptance allocates a project once, using the bid and opportunity details.
    if (status === 'accepted') {
      const bid = bids.find(b => b.id === bidId)
      if (bid) {
        const existingProject = projects.find(p => p.opportunityId === bid.opportunityId && p.studentId === bid.studentId)
        if (!existingProject) {
          const opp = opportunities.find(o => o.id === bid.opportunityId)
          const project = {
            id: `proj-${Date.now()}`,
            title: bid.opportunityTitle,
            opportunityId: bid.opportunityId,
            studentId: bid.studentId,
            studentName: bid.studentName,
            budget: bid.proposedAmount,
            deadline: opp?.deadline || '',
            status: 'in-progress',
            progress: 0,
            description: opp?.description || '',
            startDate: new Date().toISOString().split('T')[0],
            submissions: [],
            adminNotes: '',
          }
          setProjects(prev => [...prev, project])
          setOpportunities(prev => prev.map(o => o.id === bid.opportunityId ? { ...o, status: 'allocated' } : o))
        }
      }
    }
    showToast(`Bid ${status}!`)
  }

  // ── PROJECTS: track student progress and administrator review decisions ─────
  function updateProjectProgress(projectId, progress, submission = null) {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p
      const updated = { ...p, progress }
      if (submission) updated.submissions = [...(p.submissions || []), submission]
      if (progress >= 100) updated.status = 'submitted'
      return updated
    }))
    showToast('Project updated!')
  }

  function completeProject(projectId) {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, status: 'completed' } : p))
    showToast('Project marked as completed!')
  }

  function reviewProject(projectId, decision, notes) {
    const status = decision === 'approve' ? 'completed' : 'in-progress'
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, status, adminNotes: notes } : p))
    showToast(decision === 'approve' ? 'Project approved!' : 'Project returned for revision.')
  }

  // ── EARNINGS: record student claims and administrator verification outcomes ─
  function submitEarning(data) {
    const earning = {
      id: `earn-${Date.now()}`,
      ...data,
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      verifiedDate: null,
      adminNote: '',
    }
    setEarnings(prev => [...prev, earning])
    showToast('Earning submitted for verification!')
    return earning
  }

  function verifyEarning(earningId, decision, adminNote = '') {
    setEarnings(prev => prev.map(e => {
      if (e.id !== earningId) return e
      return {
        ...e,
        status: decision === 'verify' ? 'verified' : 'rejected',
        verifiedDate: new Date().toISOString().split('T')[0],
        adminNote,
      }
    }))
    showToast(decision === 'verify' ? 'Earning verified!' : 'Earning rejected.')
  }

  // ── WORK HOURS: add or remove a student's dated time-log entries ────────────
  function addWorkHours(data) {
    const entry = {
      id: `wh-${Date.now()}`,
      ...data,
    }
    setWorkHours(prev => [...prev, entry])
    showToast('Work hours logged!')
    return entry
  }

  function deleteWorkHours(id) {
    setWorkHours(prev => prev.filter(w => w.id !== id))
    showToast('Work log deleted.')
  }

  // ── TRAINING: maintain modules and each student's completion marker ─────────
  function markTrainingComplete(trainingId, studentId) {
    setTraining(prev => prev.map(t => {
      if (t.id !== trainingId) return t
      if (t.completedBy.includes(studentId)) return t
      return { ...t, completedBy: [...t.completedBy, studentId] }
    }))
    showToast('Training marked as completed! 🎉')
  }

  function addTraining(data) {
    const t = {
      id: `train-${Date.now()}`,
      ...data,
      completedBy: [],
      createdDate: new Date().toISOString().split('T')[0],
    }
    setTraining(prev => [...prev, t])
    showToast('Training module added!')
  }

  function updateTraining(id, updates) {
    setTraining(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
    showToast('Training updated!')
  }

  function deleteTraining(id) {
    setTraining(prev => prev.filter(t => t.id !== id))
    showToast('Training deleted.')
  }

  // ── SAFEGUARDS: configure work limits, blackout windows, and exam dates ──────
  function updateSafeguards(updates) {
    setSafeguards(prev => ({ ...prev, ...updates }))
    showToast('Safeguards updated!')
  }

  function addBlackout(data) {
    setSafeguards(prev => ({
      ...prev,
      blackoutPeriods: [...prev.blackoutPeriods, { id: `bp-${Date.now()}`, ...data }],
    }))
    showToast('Blackout period added!')
  }

  function deleteBlackout(id) {
    setSafeguards(prev => ({
      ...prev,
      blackoutPeriods: prev.blackoutPeriods.filter(b => b.id !== id),
    }))
    showToast('Blackout period removed.')
  }

  function addExamDate(data) {
    setSafeguards(prev => ({
      ...prev,
      examDates: [...prev.examDates, { id: `ex-${Date.now()}`, ...data }],
    }))
    showToast('Exam date added!')
  }

  function deleteExamDate(id) {
    setSafeguards(prev => ({
      ...prev,
      examDates: prev.examDates.filter(e => e.id !== id),
    }))
    showToast('Exam date removed.')
  }

  // ── ADMIN: approve pending students and edit their institutional details ────
  function approveStudent(studentId) {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, status: 'active' } : s))
    showToast('Student approved!')
  }

  function updateStudent(studentId, updates) {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, ...updates } : s))
    showToast('Student information updated!')
  }

  // ── COMPUTED HELPERS: derive totals and calendar checks from saved records ──
  function getStudentVerifiedEarnings(studentId) {
    return earnings
      .filter(e => e.studentId === studentId && e.status === 'verified')
      .reduce((sum, e) => sum + e.amount, 0)
  }

  function getTotalVerifiedEarnings() {
    return earnings
      .filter(e => e.status === 'verified')
      .reduce((sum, e) => sum + e.amount, 0)
  }

  function getWeeklyHours(studentId, week) {
    return workHours
      .filter(w => w.studentId === studentId && w.week === week)
      .reduce((sum, w) => sum + w.hours, 0)
  }

  function getCurrentWeek() {
    const now = new Date()
    const startOfYear = new Date(now.getFullYear(), 0, 1)
    const week = Math.ceil(((now - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7)
    return `${now.getFullYear()}-W${String(week).padStart(2, '0')}`
  }

  function isBlackoutPeriod(date = new Date()) {
    const d = typeof date === 'string' ? new Date(date) : date
    return safeguards.blackoutPeriods.some(bp => {
      const start = new Date(bp.startDate)
      const end = new Date(bp.endDate)
      return d >= start && d <= end
    })
  }

  // Collect the state and actions exposed to pages through useAuth().
  const value = {
    // State
    currentUser, students, opportunities, bids, projects,
    earnings, workHours, training, safeguards, toast,

    // Auth
    login, register, logout,

    // Student Profile
    updateStudentProfile,

    // Opportunities
    addOpportunity, updateOpportunity, deleteOpportunity,

    // Bids
    submitBid, updateBidStatus,

    // Projects
    updateProjectProgress, completeProject, reviewProject,

    // Earnings
    submitEarning, verifyEarning,

    // Work Hours
    addWorkHours, deleteWorkHours,

    // Training
    markTrainingComplete, addTraining, updateTraining, deleteTraining,

    // Safeguards
    updateSafeguards, addBlackout, deleteBlackout, addExamDate, deleteExamDate,

    // Admin
    approveStudent, updateStudent,

    // Helpers
    getStudentVerifiedEarnings, getTotalVerifiedEarnings,
    getWeeklyHours, getCurrentWeek, isBlackoutPeriod,

    showToast,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// ─── Custom Hook ──────────────────────────────────────────────────────────────
export function useAuth() {
  // Fail early with a clear message if a component is outside the provider.
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
