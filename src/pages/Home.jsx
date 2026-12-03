import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import {
  Zap, ArrowRight, TrendingUp, Users, Briefcase, DollarSign,
  CheckCircle, Star, Shield, BookOpen, Gavel, BarChart3,
  ChevronRight, Code2, Palette, PenTool, Database, Globe
} from 'lucide-react'

// Small presentational building blocks keep the landing-page sections readable.
function StatBadge({ value, label }) {
  return (
    <div className="text-center px-6">
      <p className="text-3xl font-bold text-[#00E59B]">{value}</p>
      <p className="text-sm text-[#91A49A] mt-1">{label}</p>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, desc, color }) {
  return (
    <div className="card hover:border-[#00E59B40] transition-all duration-300 hover:translate-y-[-2px]">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4`} style={{ background: color + '20' }}>
        <Icon size={20} style={{ color }} />
      </div>
      <h3 className="font-semibold text-[#F1F7F3] mb-2">{title}</h3>
      <p className="text-sm text-[#91A49A] leading-relaxed">{desc}</p>
    </div>
  )
}

function StepCard({ num, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#00E59B] flex items-center justify-center text-[#080E0C] font-bold text-sm">
        {num}
      </div>
      <div>
        <h3 className="font-semibold text-[#F1F7F3] mb-1">{title}</h3>
        <p className="text-sm text-[#91A49A] leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

const SAMPLE_OPPORTUNITIES = [
  { title: 'React Dashboard Dev', category: 'Web Dev', budget: '₹15,000', icon: Code2, color: '#00E59B' },
  { title: 'Mobile App UI Design', category: 'UI/UX', budget: '₹12,000', icon: Palette, color: '#B8F36B' },
  { title: 'Python Data Analysis', category: 'Data Science', budget: '₹8,000', icon: Database, color: '#A855F7' },
  { title: 'Content Writing – Tech', category: 'Writing', budget: '₹5,000', icon: PenTool, color: '#3B82F6' },
  { title: 'WordPress Setup', category: 'Web Dev', budget: '₹7,500', icon: Globe, color: '#EAB308' },
  { title: 'Social Media Marketing', category: 'Marketing', budget: '₹6,000', icon: TrendingUp, color: '#00E59B' },
]

// Marketing landing page with product previews and role-aware entry points.
export default function Home() {
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  // Route signed-in visitors to their workspace; new visitors can register.
  function handleGetStarted() {
    if (currentUser?.role === 'admin') navigate('/admin/dashboard')
    else if (currentUser?.role === 'student') navigate('/student/dashboard')
    else navigate('/register')
  }

  return (
    <div className="min-h-screen bg-[#080E0C]">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, #00E59B10 0%, transparent 70%)' }} />

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#24362D] bg-[#111D18] text-sm text-[#00E59B] mb-8">
            <Zap size={14} />
            <span>Learn. Earn. Grow. — The Student Opportunity Platform</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#F1F7F3] leading-tight mb-6">
            Your Skills Deserve{' '}
            <span className="text-[#00E59B]">Real</span>{' '}
            Opportunities.
          </h1>

          <p className="text-lg text-[#91A49A] max-w-2xl mx-auto mb-10 leading-relaxed">
            SKILLORA bridges the gap between student talent and real-world freelance projects.
            Bid on opportunities, track your earnings, and grow your capabilities — all within your institution's academic safeguards.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={handleGetStarted}
              className="btn-primary flex items-center justify-center gap-2 text-base px-8 py-4"
            >
              Get Started Free <ArrowRight size={18} />
            </button>
            <a
              href="#marketplace"
              className="btn-secondary flex items-center justify-center gap-2 text-base px-8 py-4"
            >
              Explore Opportunities <ChevronRight size={18} />
            </a>
          </div>

          {/* Stats */}
          <div className="card max-w-3xl mx-auto">
            <div className="flex flex-wrap justify-center divide-x divide-[#24362D]">
              <StatBadge value="500+" label="Student Members" />
              <StatBadge value="₹18L+" label="Earnings Facilitated" />
              <StatBadge value="200+" label="Active Opportunities" />
              <StatBadge value="95%" label="Satisfaction Rate" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Dashboard Preview: a static preview of the student workspace ── */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="card border-[#00E59B25] p-6" style={{ boxShadow: '0 0 60px #00E59B10' }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-[#00E59B]" />
              <span className="ml-3 text-xs text-[#91A49A]">SKILLORA Student Dashboard</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Verified Earnings', value: '₹9,000', color: '#00E59B' },
                { label: 'Active Projects', value: '1', color: '#B8F36B' },
                { label: 'Pending Bids', value: '1', color: '#3B82F6' },
                { label: 'Weekly Hours', value: '14 / 20', color: '#A855F7' },
              ].map(stat => (
                <div key={stat.label} className="card2 p-3 text-center">
                  <p className="text-xs text-[#91A49A] mb-1">{stat.label}</p>
                  <p className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 card2 p-4">
                <p className="text-xs text-[#91A49A] mb-3">Earnings Trend</p>
                <div className="flex items-end gap-2 h-16">
                  {[0, 2, 3.5, 5].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-[#00E59B]" style={{ height: `${h === 0 ? 4 : h * 20}px`, opacity: 0.3 + i * 0.2 }} />
                  ))}
                </div>
              </div>
              <div className="card2 p-4">
                <p className="text-xs text-[#91A49A] mb-2">Capability</p>
                <p className="text-2xl font-bold text-[#00E59B]">Silver</p>
                <div className="mt-2 h-1.5 rounded-full bg-[#24362D]">
                  <div className="h-full w-2/3 rounded-full bg-[#00E59B]" />
                </div>
                <p className="text-xs text-[#91A49A] mt-1">67% to Gold</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works: the four stages from training through payment ─── */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="badge-green mb-4 inline-block">How Skillora Works</span>
            <h2 className="text-4xl font-bold text-[#F1F7F3] mt-3">
              From Skill to Earning in <span className="text-[#00E59B]">4 Steps</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <StepCard num="1" title="Complete Training Modules"
              desc="Build your skills through curated training modules designed for real-world freelancing requirements." />
            <StepCard num="2" title="Browse & Bid on Opportunities"
              desc="Explore opportunities posted by administrators and submit competitive bids with your proposal." />
            <StepCard num="3" title="Deliver Projects"
              desc="Work on allocated projects, track your progress, and submit your completed work for review." />
            <StepCard num="4" title="Earn & Grow"
              desc="Get your earnings verified, build your capability tier, and unlock more premium opportunities." />
          </div>
        </div>
      </section>

      {/* ── Benefits: feature cards summarizing what the platform provides ─ */}
      <section id="benefits" className="py-20 px-4 bg-[#0B1411]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="badge-green mb-4 inline-block">Student Benefits</span>
            <h2 className="text-4xl font-bold text-[#F1F7F3] mt-3">
              Everything You Need to <span className="text-[#00E59B]">Succeed</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard icon={Briefcase} color="#00E59B" title="Opportunity Marketplace"
              desc="Browse curated freelancing opportunities tailored for students across multiple domains and skill levels." />
            <FeatureCard icon={Gavel} color="#B8F36B" title="Transparent Bid Desk"
              desc="Submit bids with your proposal and pricing, compare with peers, and get fair selection decisions." />
            <FeatureCard icon={DollarSign} color="#A855F7" title="Verified Earnings"
              desc="Every earning is verified by administrators before counting — ensuring trust and accuracy." />
            <FeatureCard icon={BookOpen} color="#3B82F6" title="Structured Training"
              desc="Learn from curated modules and earn capability tier upgrades based on your performance." />
            <FeatureCard icon={Shield} color="#EAB308" title="Academic Safeguards"
              desc="Work-hour limits and exam blackout periods ensure freelancing never conflicts with academics." />
            <FeatureCard icon={BarChart3} color="#00E59B" title="Analytics Dashboard"
              desc="Visual earnings charts, capability progress rings, and project analytics all in one place." />
          </div>
        </div>
      </section>

      {/* ── Marketplace Preview: example listings illustrate available work */}
      <section id="marketplace" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="badge-green mb-4 inline-block">Opportunity Marketplace</span>
            <h2 className="text-4xl font-bold text-[#F1F7F3] mt-3">
              Real Projects. <span className="text-[#00E59B]">Real Earnings.</span>
            </h2>
            <p className="text-[#91A49A] mt-3">Browse opportunities across web development, design, marketing, and more.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SAMPLE_OPPORTUNITIES.map(opp => (
              <div key={opp.title} className="card hover:border-[#00E59B40] transition-all duration-300 hover:translate-y-[-2px] cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-lg" style={{ background: opp.color + '20' }}>
                    <opp.icon size={18} style={{ color: opp.color }} />
                  </div>
                  <span className="badge-green text-xs">{opp.category}</span>
                </div>
                <h3 className="font-semibold text-[#F1F7F3] mb-2">{opp.title}</h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold text-[#00E59B]">{opp.budget}</span>
                  <button className="text-xs text-[#00E59B] border border-[#00E59B30] px-3 py-1 rounded-lg hover:bg-[#00E59B15] transition-all">
                    Bid Now →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 px-8 py-3 text-base">
              View All Opportunities <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Earnings Preview: sample payout records and tracking overview ── */}
      <section className="py-20 px-4 bg-[#0B1411]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="badge-green mb-4 inline-block">Earnings Tracking</span>
            <h2 className="text-4xl font-bold text-[#F1F7F3] mt-3 mb-4">
              Track Every Rupee You <span className="text-[#00E59B]">Earn</span>
            </h2>
            <p className="text-[#91A49A] leading-relaxed mb-6">
              Submit your earnings after every milestone. Administrators verify them and they instantly reflect in your dashboard. Full transparency, always.
            </p>
            <ul className="space-y-3">
              {['Submit milestone earnings instantly', 'Admin verification for trust', 'Monthly charts and analytics', 'Export earning history'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#91A49A]">
                  <CheckCircle size={16} className="text-[#00E59B] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-[#F1F7F3]">Earnings Overview</p>
              <span className="badge-green">Nov 2026</span>
            </div>
            <div className="text-center py-6 border border-[#24362D] rounded-xl mb-4">
              <p className="text-xs text-[#91A49A]">Total Verified</p>
              <p className="text-4xl font-bold text-[#00E59B] mt-1">₹9,000</p>
              <p className="text-xs text-[#91A49A] mt-1">↑ 28% from last month</p>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Dashboard Layout', amount: '₹5,000', status: 'Verified', color: '#00E59B' },
                { label: 'Charts & Components', amount: '₹4,000', status: 'Pending', color: '#EAB308' },
              ].map(e => (
                <div key={e.label} className="card2 flex items-center justify-between p-3">
                  <div>
                    <p className="text-sm font-medium text-[#F1F7F3]">{e.label}</p>
                    <p className="text-xs text-[#91A49A]">{e.status}</p>
                  </div>
                  <span className="font-bold text-sm" style={{ color: e.color }}>{e.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Safeguards Preview: work-hour limits and exam blackout examples */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="card order-2 lg:order-1">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-[#F1F7F3]">Academic Safeguards</p>
              <Shield size={18} className="text-[#EAB308]" />
            </div>
            <div className="space-y-3">
              <div className="card2 p-3">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-[#F1F7F3]">Weekly Hours Used</p>
                  <span className="text-sm font-bold text-[#EAB308]">14 / 20 hrs</span>
                </div>
                <div className="h-2 rounded-full bg-[#24362D]">
                  <div className="h-full rounded-full" style={{ width: '70%', background: 'linear-gradient(to right, #00E59B, #EAB308)' }} />
                </div>
                <p className="text-xs text-[#91A49A] mt-1">6 hours remaining this week</p>
              </div>
              <div className="card2 p-3 border-yellow-800/30" style={{ background: '#EAB30808' }}>
                <div className="flex items-center gap-2 mb-2">
                  <Shield size={14} className="text-[#EAB308]" />
                  <p className="text-sm font-medium text-yellow-400">Exam Blackout Period</p>
                </div>
                <p className="text-xs text-[#91A49A]">Dec 10 – Dec 25: No freelancing work</p>
                <p className="text-xs text-[#91A49A]">End Semester Examinations</p>
              </div>
              <div className="card2 p-3">
                <p className="text-xs text-[#91A49A] mb-2">Upcoming Exams</p>
                {['Software Engineering – Dec 12', 'Database Mgmt – Dec 15', 'Computer Networks – Dec 18'].map(e => (
                  <p key={e} className="text-xs text-[#F1F7F3] flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00E59B] inline-block" />
                    {e}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="badge-green mb-4 inline-block">Academic Safeguards</span>
            <h2 className="text-4xl font-bold text-[#F1F7F3] mt-3 mb-4">
              Academics Come <span className="text-[#00E59B]">First. Always.</span>
            </h2>
            <p className="text-[#91A49A] leading-relaxed mb-6">
              SKILLORA's built-in safeguard system ensures your freelancing never compromises your studies. Weekly work-hour limits and exam blackouts keep you on track.
            </p>
            <ul className="space-y-3">
              {['Weekly 20-hour work limit', 'Exam period blackout blocks', 'Automatic warnings at 80% limit', 'Admin-controlled academic calendar'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#91A49A]">
                  <CheckCircle size={16} className="text-[#00E59B] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Call to Action: guide visitors to register or use demo login ─── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="card border-[#00E59B25]" style={{ boxShadow: '0 0 40px #00E59B15' }}>
            <div className="w-16 h-16 rounded-2xl bg-[#00E59B] flex items-center justify-center mx-auto mb-6">
              <Zap size={28} className="text-[#080E0C]" />
            </div>
            <h2 className="text-4xl font-bold text-[#F1F7F3] mb-4">
              Ready to Start Earning?
            </h2>
            <p className="text-[#91A49A] mb-8 text-lg">
              Join hundreds of students already earning through SKILLORA. Your skills have real value — let's monetize them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={handleGetStarted} className="btn-primary flex items-center justify-center gap-2 px-8 py-4 text-base">
                Create Free Account <ArrowRight size={18} />
              </button>
              <Link to="/login" className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 text-base">
                Demo Login
              </Link>
            </div>
            <p className="text-xs text-[#91A49A] mt-6">
              🔒 Demo only. No real data is stored or transmitted. For academic purposes only.
            </p>
          </div>
        </div>
      </section>

      {/* ── Footer: brand attribution and shortcuts to account pages ─────── */}
      <footer className="border-t border-[#24362D] py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#00E59B] flex items-center justify-center">
              <Zap size={13} className="text-[#080E0C]" />
            </div>
            <span className="font-bold text-[#F1F7F3]">SKILLORA</span>
            <span className="text-[#91A49A] text-sm">— Learn. Earn. Grow.</span>
          </div>
          <p className="text-sm text-[#91A49A]">
            © 2026 SKILLORA. Built with React.js for academic demonstration.
          </p>
          <div className="flex gap-4 text-sm text-[#91A49A]">
            <Link to="/login" className="hover:text-[#00E59B] transition-colors">Login</Link>
            <Link to="/register" className="hover:text-[#00E59B] transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
