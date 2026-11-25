import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Link, useNavigate } from 'react-router-dom';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import {
  Users,
  Globe,
  Briefcase,
  UserCheck,
  Cpu,
  Calendar,
  Lightbulb,
  Rocket,
  GraduationCap,
  MessageSquare,
  Heart,
  BarChart3,
  ArrowRight,
  Award,
  Radar,
  CheckCircle,
  Building,
  ShieldCheck,
  Code2,
  FileCheck,
  Sparkles,
  ChevronRight,
  Clock,
  CheckCircle2,
  Bookmark,
  Layers,
  MapPin,
  ExternalLink,
  Gift,
  Compass
} from 'lucide-react';
import { UserRole } from '../types';

interface ModuleDef {
  id: string;
  num: string;
  name: string;
  path: string;
  icon: React.ElementType;
  category: 'Discover' | 'Engage' | 'Intelligence' | 'Learning' | 'Governance';
  desc: string;
  stat: string;
  permissions: {
    student: string;
    alumni: string;
    faculty: string;
  };
}

export const Dashboard: React.FC = () => {
  const { user, quickSwitchRole } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState<any>(null);
  const [careerTwin, setCareerTwin] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const role = (user?.role || 'student').toLowerCase() as UserRole;

  useEffect(() => {
    api.getInstitutionalAnalytics().then(setStats).catch(() => {});
    api.getCareerTwin().then(setCareerTwin).catch(() => {});
  }, [user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // The 12 Canonical Ecosystem Modules (RBAC Matrix Architecture)
  const ECOSYSTEM_MODULES: ModuleDef[] = [
    {
      id: 'alumni-network',
      num: '01',
      name: 'Alumni Network',
      path: '/network',
      icon: Users,
      category: 'Discover',
      desc: 'Verified directory of 14,250+ MSEC graduates with consent-gated contact, batch directories & department filters.',
      stat: '14,250+ Alumni',
      permissions: {
        student: 'Full Directory Access',
        alumni: 'Full Directory Access',
        faculty: 'Institutional Access',
      },
    },
    {
      id: 'global-connect',
      num: '02',
      name: 'Global Connect',
      path: '/global-connect',
      icon: Globe,
      category: 'Discover',
      desc: 'Worldwide chapter network across 32 nations with geospatial Chennai epicenter beacon & relocation support.',
      stat: '32 Nations',
      permissions: {
        student: 'Global Directory',
        alumni: 'Chapter Network',
        faculty: 'Global Relations',
      },
    },
    {
      id: 'career-bridge',
      num: '03',
      name: 'CareerBridge',
      path: '/career',
      icon: Briefcase,
      category: 'Discover',
      desc: 'Unified recruitment corridor: students apply via Career Twin, alumni post referrals, faculty approve institutional drives.',
      stat: '42+ Active Drives',
      permissions: {
        student: 'Apply & Track',
        alumni: 'Post Referrals',
        faculty: 'Approve Drives',
      },
    },
    {
      id: 'mentor-match',
      num: '04',
      name: 'MentorMatch',
      path: '/mentorship',
      icon: UserCheck,
      category: 'Discover',
      desc: 'Direct 1-on-1 alumni pairing for mock technical interviews, portfolio critiques, and capstone guidance.',
      stat: '380+ Mentors',
      permissions: {
        student: 'Book Mentors',
        alumni: 'Guide Students',
        faculty: 'Coordinate Program',
      },
    },
    {
      id: 'msgi-intelligence',
      num: '05',
      name: 'MSGI Intelligence',
      path: '/intelligence',
      icon: Cpu,
      category: 'Intelligence',
      desc: 'Institutional AI Copilot powered by Gemini: career advice, syllabus inquiries, and multi-agent student intelligence.',
      stat: 'Gemini Copilot',
      permissions: {
        student: 'Career Advice & Queries',
        alumni: 'Chapter Queries',
        faculty: 'Curriculum Insights',
      },
    },
    {
      id: 'events-gatherings',
      num: '06',
      name: 'Events & Reunions',
      path: '/events',
      icon: Calendar,
      category: 'Engage',
      desc: 'Alumni reunions, decennial celebrations, international chapter dinners, technical webinars, and global summits.',
      stat: '18 Gatherings',
      permissions: {
        student: 'RSVP & Attend',
        alumni: 'RSVP & Host',
        faculty: 'Manage Events',
      },
    },
    {
      id: 'collaboration-labs',
      num: '07',
      name: 'Collaboration Labs',
      path: '/collaboration',
      icon: Lightbulb,
      category: 'Learning',
      desc: 'Interdisciplinary research projects, capstone repository review, faculty-alumni consulting, and patent co-filings.',
      stat: '42 Capstones',
      permissions: {
        student: 'Submit Projects',
        alumni: 'Advise & Co-develop',
        faculty: 'Review & Grade',
      },
    },
    {
      id: 'startups-ventures',
      num: '08',
      name: 'Startups & Ventures',
      path: '/startups',
      icon: Rocket,
      category: 'Engage',
      desc: 'Student and alumni venture showcase: pitch deck vault, incubation applications, alumni angel network, and seed capital.',
      stat: '18 Startups',
      permissions: {
        student: 'Pitch Venture',
        alumni: 'Angel Syndicate',
        faculty: 'Incubation Board',
      },
    },
    {
      id: 'learning-academy',
      num: '09',
      name: 'Learning Academy',
      path: '/learning',
      icon: GraduationCap,
      category: 'Learning',
      desc: 'Alumni-led executive engineering masterclasses, accredited industry certifications, and localized bilingual engineering curricula.',
      stat: '6 Masterclasses',
      permissions: {
        student: 'Enroll & Certify',
        alumni: 'Instruct Masterclass',
        faculty: 'Curriculum Board',
      },
    },
    {
      id: 'communities-circles',
      num: '10',
      name: 'Communities & Circles',
      path: '/communities',
      icon: MessageSquare,
      category: 'Engage',
      desc: 'Specialized peer circles: Tokyo Tech Pioneers, AI & Deep Learning Guild, Women in STEM, and Founders Circle.',
      stat: '5 Circles',
      permissions: {
        student: 'Participate & Post',
        alumni: 'Lead Circle',
        faculty: 'Moderate Circle',
      },
    },
    {
      id: 'social-impact',
      num: '11',
      name: 'Social Impact',
      path: '/social-impact',
      icon: Heart,
      category: 'Engage',
      desc: 'Alumni scholarship endowment funds, student hardship grants, makerspace endowments, and Section 80G tax deductions.',
      stat: '₹1.85 Cr Fund',
      permissions: {
        student: 'Scholarship Aid',
        alumni: 'Endow & Tax 80G',
        faculty: 'Grant Oversight',
      },
    },
    {
      id: 'institutional-intelligence',
      num: '12',
      name: 'Institutional Intelligence',
      path: '/institution',
      icon: BarChart3,
      category: 'Governance',
      desc: 'Executive institutional dashboard: NBA Tier-1 accreditation metrics, NAAC Criteria 1-7, and NIRF departmental rankings.',
      stat: 'NBA Tier-1',
      permissions: {
        student: 'View Metrics',
        alumni: 'Impact Reports',
        faculty: 'Governance Admin',
      },
    },
  ];

  // Role-Specific KPI Cards
  const getRoleKPIs = () => {
    if (role === 'student') {
      return [
        {
          label: 'Academic Standing',
          val: '8.94',
          delta: 'TOP 5% DISTINCTION',
          sub: 'B.E. Computer Science · Class of 2026',
          icon: Award,
          path: '/profile',
        },
        {
          label: 'Startups & Ventures',
          val: '18 Active',
          delta: 'INCUBATION & ANGEL SYNDICATE',
          sub: 'Student pitch vault & seed funding',
          icon: Rocket,
          path: '/startups',
        },
        {
          label: 'Matched Alumni Mentors',
          val: '142 Open',
          delta: '3 ACTIVE',
          sub: 'Direct 1-on-1 Tokyo & SF pairing',
          icon: UserCheck,
          path: '/mentorship',
        },
        {
          label: 'Corporate Job Referrals',
          val: '89 Roles',
          delta: '42+ ACTIVE DRIVES',
          sub: 'Exclusive alumni referral gateways',
          icon: Briefcase,
          path: '/career',
        },
      ];
    }

    if (role === 'alumni') {
      return [
        {
          label: 'Students Mentored',
          val: '14',
          delta: '2 REVIEWS PENDING',
          sub: 'Active Capstone & Career Advisory',
          icon: UserCheck,
          path: '/mentorship',
        },
        {
          label: 'Corporate Referrals Given',
          val: '5',
          delta: '2 HIRED AT SONY AI',
          sub: 'High-match candidates in pipeline',
          icon: Briefcase,
          path: '/career',
        },
        {
          label: 'Tokyo Chapter Reach',
          val: '342',
          delta: 'RANK #1 HUB',
          sub: '32 Global Nations Connected',
          icon: Globe,
          path: '/global-connect',
        },
        {
          label: 'Endowment Impact',
          val: '₹1.85 Cr',
          delta: 'SECTION 80G DEDUCTIBLE',
          sub: 'Kalam Makerspace Patron Fellow',
          icon: Heart,
          path: '/social-impact',
        },
      ];
    }

    // Faculty
    return [
      {
        label: 'Department Cohort',
        val: '420',
        delta: 'AY 2026-27',
        sub: 'CSE & AI Robotics Undergraduates',
        icon: GraduationCap,
        path: '/institution',
      },
      {
        label: 'NBA Tier-1 Health',
        val: '94.2%',
        delta: '782 / 1000 SAR',
        sub: 'Autonomous Curriculum Validated',
        icon: ShieldCheck,
        path: '/institution',
      },
      {
        label: 'Active Research Grants',
        val: '₹3.4 Cr',
        delta: 'DST & INDUSTRY',
        sub: 'Autonomous Neural Labs & Drone IP',
        icon: Lightbulb,
        path: '/collaboration',
      },
      {
        label: 'Capstones In Review',
        val: '42',
        delta: '18 PATENTS FILED',
        sub: 'Industry Mentors Assigned to 100%',
        icon: Rocket,
        path: '/collaboration',
      },
    ];
  };

  const kpis = getRoleKPIs();
  const categories = ['All', 'Discover', 'Engage', 'Learning', 'Intelligence', 'Governance'];

  const availableModules = role === 'student'
    ? ECOSYSTEM_MODULES.filter(m => m.id !== 'institutional-intelligence')
    : ECOSYSTEM_MODULES;

  const filteredModules = selectedCategory === 'All'
    ? availableModules
    : availableModules.filter(m => m.category === selectedCategory);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 pb-16"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 px-4 py-3 rounded-2xl bg-[#1C160E]/95 border border-[#F5C542]/60 text-[#F4E9CF] shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex items-center gap-3 text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 text-[#F5C542] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
       * HERO BANNER (TAILORED ACCORDING TO ROLE LOGIN)
       * ========================================================================= */}
      <motion.section
        variants={itemVariants}
        className="w-full"
      >
        <div className="relative overflow-hidden rounded-3xl border border-[#594522]/60 bg-gradient-to-r from-[#17120A] via-[#1C160E] to-[#251D12] p-6 sm:p-8 shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#F5C542]/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-10 -bottom-10 h-64 w-64 rounded-full bg-amber-500/5 blur-2xl" />

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#F5C542]">
                {role === 'student' && 'STUDENT ENGINEERING COMMAND CENTER'}
                {role === 'alumni' && 'GLOBAL ALUMNI LEADERSHIP & CHAPTER HUB'}
                {role === 'faculty' && 'ACADEMIC GOVERNANCE & RESEARCH SUITE'}
              </span>
              <span className="text-xs text-[#A89D88] font-mono">Autonomous Tier-1</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-[#F4E9CF] leading-tight">
              Welcome back,{' '}
              <span className="text-[#F5C542]">
                {user?.full_name || (role === 'student' ? 'Aryan Sen' : role === 'alumni' ? 'Priya Sharma' : 'Dr. Akira Tanaka')}
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#C8BDA6]">
              <span>{user?.department || 'Computer Science & Engineering'}</span>
              <span className="text-[#594522]">/</span>
              <span className="text-[#F5C542] font-medium">
                {role === 'student' && 'B.E. Class of 2026 · Semester 7'}
                {role === 'alumni' && 'Sony AI Tokyo · 2019 Batch Lead'}
                {role === 'faculty' && 'Dean of Robotics & AI Research · BoS Chair'}
              </span>
            </div>

            <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-[#C8BDA6]">
              {role === 'student' &&
                'Your Tokyo AI Systems path is 82% ready. Three Sony AI and DeepMind alumni are available to review your capstone repository, and your 8.94 CGPA unlocks direct referrals.'}
              {role === 'alumni' &&
                'Your Tokyo Chapter connects 342 active engineers. Two graduating mentees are awaiting portfolio feedback, and the ₹1.85 Cr Kalam Makerspace Lab is 80% funded.'}
              {role === 'faculty' &&
                'Department governance is aligned at 94.2% across NBA Tier-1 criteria. Forty-two final-year capstones have active industry mentors assigned with 18 patent disclosures.'}
            </p>

            {/* Quick Role Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {role === 'student' && (
                <>
                  <Link
                    to="/startups"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F5C542] px-4 py-2 text-xs font-bold text-[#120D05] hover:bg-[#e5b734] transition-all shadow-md shadow-[#F5C542]/20"
                  >
                    <Rocket className="w-4 h-4 text-[#120D05]" />
                    <span>Explore Startups &amp; Ventures</span>
                  </Link>
                  <Link
                    to="/career"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#594522] bg-[#140E08]/80 px-4 py-2 text-xs font-semibold text-[#F4E9CF] hover:border-[#F5C542]/60 hover:text-[#F5C542] transition-all"
                  >
                    <span>Browse 42+ Drives</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}

              {role === 'alumni' && (
                <>
                  <Link
                    to="/mentorship"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F5C542] px-4 py-2 text-xs font-bold text-[#120D05] hover:bg-[#e5b734] transition-all shadow-md shadow-[#F5C542]/20"
                  >
                    <UserCheck className="w-4 h-4 text-[#120D05]" />
                    <span>Review Mentees (2)</span>
                  </Link>
                  <Link
                    to="/global-connect"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#594522] bg-[#140E08]/80 px-4 py-2 text-xs font-semibold text-[#F4E9CF] hover:border-[#F5C542]/60 hover:text-[#F5C542] transition-all"
                  >
                    <span>Tokyo Chapter Map</span>
                    <Globe className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}

              {role === 'faculty' && (
                <>
                  <Link
                    to="/institution"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F5C542] px-4 py-2 text-xs font-bold text-[#120D05] hover:bg-[#e5b734] transition-all shadow-md shadow-[#F5C542]/20"
                  >
                    <BarChart3 className="w-4 h-4 text-[#120D05]" />
                    <span>NBA Tier-1 Analytics</span>
                  </Link>
                  <Link
                    to="/collaboration"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#594522] bg-[#140E08]/80 px-4 py-2 text-xs font-semibold text-[#F4E9CF] hover:border-[#F5C542]/60 hover:text-[#F5C542] transition-all"
                  >
                    <span>Review 42 Capstones</span>
                    <Lightbulb className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
       * FOUR ROLE-SPECIFIC KPI METRICS CARDS
       * ========================================================================= */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => kpi.path && navigate(kpi.path)}
              className="text-left rounded-2xl border border-[#594522]/50 bg-[#140E08]/60 backdrop-blur-xl p-5 hover:bg-[#1E170F] hover:border-[#F5C542]/50 transition-all group shadow-lg cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A89D88]">{kpi.label}</span>
                <div className="w-8 h-8 rounded-xl bg-[#1E170F] border border-[#594522]/60 flex items-center justify-center text-[#F5C542] group-hover:border-[#F5C542] transition-colors">
                  <Icon className="w-4 h-4 text-[#F5C542]" />
                </div>
              </div>
              <div className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                {kpi.val}
              </div>
              <p className="mt-1 text-xs text-[#A89D88] line-clamp-1">{kpi.sub}</p>
              <div className="mt-3 pt-2 border-t border-[#594522]/30 flex items-center justify-between text-[11px] font-mono text-[#F5C542] font-semibold">
                <span>{kpi.delta}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          );
        })}
      </motion.div>

      {/* =========================================================================
       * DEDICATED STUDENT PANELS
       * ========================================================================= */}
      {role === 'student' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Matched Alumni Mentors */}
          <div className="rounded-3xl border border-[#594522]/50 bg-[#140E08]/60 backdrop-blur-xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#F5C542]" />
                  <span>Seniors Matched to Tokyo AI Track</span>
                </h3>
                <p className="text-xs text-[#A89D88] mt-0.5">Direct 1-on-1 code reviews and mock technical interviews.</p>
              </div>
              <Link to="/mentorship" className="text-xs font-semibold text-[#F5C542] hover:underline shrink-0">
                All Mentors
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  name: 'Kenji Sato',
                  role: 'Senior AI Research Engineer',
                  company: 'Sony AI · Tokyo · 2021 Batch',
                  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120',
                  match: '96% Match',
                },
                {
                  name: 'Dr. Maya Lin',
                  role: 'Staff Research Scientist',
                  company: 'DeepMind · London · 2018 Batch',
                  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120',
                  match: '92% Match',
                },
                {
                  name: 'Akira Tanaka',
                  role: 'Founder & Chief Executive',
                  company: 'DroneFlow · San Francisco · 2019 Batch',
                  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120',
                  match: '88% Match',
                },
              ].map((m) => (
                <div key={m.name} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#1A120B] border border-[#594522]/30 hover:border-[#F5C542]/40 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-xl object-cover shrink-0 border border-[#594522]" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[#F4E9CF] truncate">{m.name}</span>
                        <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-500/30 shrink-0">
                          {m.match}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#C8BDA6] truncate">{m.role}</div>
                      <div className="text-[10px] text-[#A89D88] truncate">{m.company}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => showToast(`1-on-1 mentorship request dispatched to ${m.name}.`)}
                    className="px-3 py-1.5 rounded-xl bg-[#251D12] hover:bg-[#F5C542] hover:text-[#120D05] border border-[#594522] text-[#F5C542] text-xs font-semibold transition-all cursor-pointer shrink-0 ml-2"
                  >
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Curated Placement Drives */}
          <div className="rounded-3xl border border-[#594522]/50 bg-[#140E08]/60 backdrop-blur-xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#F5C542]" />
                  <span>High-Match Corporate Drives</span>
                </h3>
                <p className="text-xs text-[#A89D88] mt-0.5">Roles ranked against your CSE profile with direct alumni referral.</p>
              </div>
              <Link to="/career" className="text-xs font-semibold text-[#F5C542] hover:underline shrink-0">
                CareerBridge
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  company: 'Sony AI Tokyo',
                  role: 'AI Systems Engineering Intern',
                  compensation: '¥4.2M / annum',
                  badge: 'Direct Referral Ready',
                  match: '96%',
                },
                {
                  company: 'Google DeepMind',
                  role: 'Undergraduate Research Fellow',
                  compensation: '£42,000 / stipend',
                  badge: 'Alumni Sponsored',
                  match: '91%',
                },
                {
                  company: 'Rakuten Symphony',
                  role: 'Cloud Perception Engineer',
                  compensation: '₹24 LPA',
                  badge: 'Verified Drive',
                  match: '87%',
                },
              ].map((opp) => (
                <div key={opp.role} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#1A120B] border border-[#594522]/30 hover:border-[#F5C542]/40 transition-colors">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-[#F4E9CF] truncate">{opp.role}</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-500/30 shrink-0">
                        {opp.match}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#C8BDA6] mt-0.5 truncate">{opp.company} • <span className="text-[#F5C542] font-mono font-semibold">{opp.compensation}</span></div>
                    <div className="text-[10px] text-amber-300/80 font-mono">{opp.badge}</div>
                  </div>

                  <Link
                    to="/career"
                    className="px-3 py-1.5 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold transition-all cursor-pointer shrink-0 ml-2"
                  >
                    Apply
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* =========================================================================
       * DEDICATED ALUMNI PANELS
       * ========================================================================= */}
      {role === 'alumni' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mentees Waiting */}
          <div className="rounded-3xl border border-[#594522]/50 bg-[#140E08]/60 backdrop-blur-xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#F5C542]" />
                  <span>Student Mentees Awaiting Feedback</span>
                </h3>
                <p className="text-xs text-[#A89D88] mt-0.5">Undergraduates matched to your expertise at Sony AI &amp; Tokyo tech.</p>
              </div>
              <Link to="/mentorship" className="text-xs font-semibold text-[#F5C542] hover:underline shrink-0">
                Mentorship Workspace
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  name: 'Aryan Sen',
                  dept: 'Final Year CSE · 8.94 CGPA',
                  request: 'Tokyo AI Systems Capstone & GitHub Repo Review',
                  tag: 'Portfolio Review Pending',
                },
                {
                  name: 'Meera Rao',
                  dept: 'Pre-Final ECE · 9.10 CGPA',
                  request: 'Edge Robotics & Jetson Orin Mock Screen',
                  tag: 'Session Scheduled',
                },
              ].map((mentee) => (
                <div key={mentee.name} className="p-4 rounded-2xl bg-[#1A120B] border border-[#594522]/40 flex items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-[#F4E9CF]">{mentee.name}</span>
                      <span className="text-[10px] font-mono text-[#F5C542] bg-[#F5C542]/10 px-2 py-0.5 rounded-full border border-[#F5C542]/30">
                        {mentee.tag}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#A89D88]">{mentee.dept}</div>
                    <p className="text-xs text-[#C8BDA6] line-clamp-1 italic">{mentee.request}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => showToast(`Opening workspace review for ${mentee.name}.`)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#120D05] text-xs font-bold hover:bg-[#e5b734] transition-all cursor-pointer shrink-0"
                  >
                    Review
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Regional Alumni Chapters & Endowments */}
          <div className="rounded-3xl border border-[#594522]/50 bg-[#140E08]/60 backdrop-blur-xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#F5C542]" />
                  <span>Your Global Chapters &amp; Gatherings</span>
                </h3>
                <p className="text-xs text-[#A89D88] mt-0.5">Active regional hubs connecting 14,250+ alumni.</p>
              </div>
              <Link to="/global-connect" className="text-xs font-semibold text-[#F5C542] hover:underline shrink-0">
                Interactive Map
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { city: 'Tokyo', count: '342', lead: 'Priya Sharma (You)' },
                { city: 'Bay Area', count: '418', lead: 'Akira Tanaka' },
                { city: 'London', count: '210', lead: 'Dr. Maya Lin' },
              ].map((c) => (
                <div key={c.city} className="p-3.5 rounded-2xl bg-[#1A120B] border border-[#594522]/40 text-center space-y-1">
                  <div className="text-[10px] font-mono text-[#A89D88] uppercase">{c.city}</div>
                  <div className="font-serif text-xl font-bold text-[#F5C542]">{c.count}</div>
                  <div className="text-[10px] text-[#C8BDA6] truncate">{c.lead}</div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#1A120B] border border-[#594522]/40 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Endowment Patronage</div>
                <div className="font-serif text-sm font-bold text-[#F4E9CF]">₹1.85 Cr Innovation Fund Active</div>
                <div className="text-[11px] text-[#A89D88]">Eligible for 100% Tax Exemption under Section 80G</div>
              </div>

              <Link
                to="/social-impact"
                className="px-3.5 py-1.5 rounded-xl bg-[#251D12] hover:bg-[#F5C542] hover:text-[#120D05] border border-[#594522] text-[#F5C542] text-xs font-semibold transition-all shrink-0"
              >
                Endow Lab
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      {/* =========================================================================
       * DEDICATED FACULTY PANELS
       * ========================================================================= */}
      {role === 'faculty' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* NBA Tier-1 Readiness */}
          <div className="rounded-3xl border border-[#594522]/50 bg-[#140E08]/60 backdrop-blur-xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#F5C542]" />
                  <span>Department Accreditation &amp; NBA SAR</span>
                </h3>
                <p className="text-xs text-[#A89D88] mt-0.5">Tier-1 Autonomous Self Assessment criteria health.</p>
              </div>
              <Link to="/institution" className="text-xs font-semibold text-[#F5C542] hover:underline shrink-0">
                Institutional Intel
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'OBE Curriculum', val: '94.2%', note: 'Industry 4.0' },
                { label: 'NBA SAR Score', val: '782', note: 'Target: 750+' },
                { label: 'Research Grants', val: '₹3.4 Cr', note: 'DST & Corporate' },
              ].map((s) => (
                <div key={s.label} className="p-3.5 rounded-2xl bg-[#1A120B] border border-[#594522]/40 text-center space-y-1">
                  <div className="text-[10px] font-mono text-[#A89D88] uppercase">{s.label}</div>
                  <div className="font-serif text-xl font-bold text-[#F5C542]">{s.val}</div>
                  <div className="text-[10px] text-emerald-400 font-mono">{s.note}</div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#1A120B] border border-[#594522]/40 flex items-center justify-between gap-3">
              <div>
                <div className="font-bold text-xs text-[#F4E9CF]">42 Final-Year Capstones Under Review</div>
                <div className="text-[11px] text-[#A89D88]">Every student group has an industry alumnus assigned</div>
              </div>
              <Link
                to="/collaboration"
                className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#120D05] text-xs font-bold hover:bg-[#e5b734] transition-all"
              >
                Grade Capstones
              </Link>
            </div>
          </div>

          {/* Faculty Directives & On Your Desk */}
          <div className="rounded-3xl border border-[#594522]/50 bg-[#140E08]/60 backdrop-blur-xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#F5C542]" />
                  <span>Academic Board &amp; Directives</span>
                </h3>
                <p className="text-xs text-[#A89D88] mt-0.5">Scheduled Board of Studies meetings and accreditation tasks.</p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/30">
                Active Term
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#1A120B] border border-[#594522]/40 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-[#F4E9CF]">Board of Studies Elective Revision</div>
                  <div className="text-[11px] text-[#A89D88]">Reg-2023 syllabi alignment with Sony AI &amp; Google advisors</div>
                </div>
                <span className="text-xs font-mono font-bold text-[#F5C542] shrink-0">Nov 28</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#1A120B] border border-[#594522]/40 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-[#F4E9CF]">NAAC Criterion 2 Verification</div>
                  <div className="text-[11px] text-[#A89D88]">Teaching-learning documentation uploaded for autonomous credits</div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 shrink-0">98% Done</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* =========================================================================
       * CANONICAL 12-MODULE ECOSYSTEM (SCOPED & ORDERED BY LOGIN ACCESS)
       * ========================================================================= */}
      <motion.section variants={itemVariants} className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#594522]/50 pb-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F4E9CF]">
              MSGI Ecosystem Gateway
            </h2>
            <p className="text-xs text-[#A89D88] mt-0.5">
              Access permissions and tools automatically adapted to your <span className="text-[#F5C542] font-semibold capitalize">{role}</span> credential level.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                      : 'bg-[#140E08]/80 border border-[#594522]/50 text-[#C8BDA6] hover:text-[#F4E9CF]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredModules.map((mod) => {
            const Icon = mod.icon;
            const userPermission = mod.permissions[role];

            return (
              <Link
                key={mod.id}
                to={mod.path}
                className="group rounded-2xl border border-[#594522]/40 bg-[#140E08]/60 backdrop-blur-xl p-5 hover:bg-[#1E170F] hover:border-[#F5C542]/60 transition-all flex flex-col justify-between min-h-[200px] shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-[#A89D88]">{mod.num}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-base font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                    {mod.name}
                  </h3>

                  <div className="text-xs font-mono font-semibold text-[#F5C542] mt-0.5">
                    {mod.stat}
                  </div>

                  <p className="mt-2 text-xs text-[#A89D88] leading-relaxed line-clamp-2">
                    {mod.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#594522]/30 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-emerald-400 font-semibold truncate max-w-[140px]">
                    {userPermission}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#F5C542] group-hover:translate-x-1 transition-transform">
                    <span>Enter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Dashboard;
