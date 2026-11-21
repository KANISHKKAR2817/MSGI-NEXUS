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
  ShieldCheck,
  Sparkles,
  ChevronRight,
  ArrowRight,
  TrendingUp,
  Award,
  CheckCircle2,
  Radar,
  Target,
  Check,
  MapPin,
  Building2,
  Layers,
  ArrowUpRight,
  BookOpen,
  Filter,
  CheckCircle,
  Radio
} from 'lucide-react';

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
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [careerTwin, setCareerTwin] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const role = (user?.role || 'student').toLowerCase() as 'student' | 'alumni' | 'faculty';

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

  // SVG Sparkline Helper
  const SparklineWave = ({ color = '#F5C542' }: { color?: string }) => (
    <svg className="w-20 h-6 shrink-0" viewBox="0 0 100 30" fill="none" stroke={color}>
      <path
        d="M0 24 Q 15 28 30 18 T 60 12 T 85 8 T 100 4"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="opacity-90"
      />
      <circle cx="100" cy="4" r="2.5" fill={color} />
    </svg>
  );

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
      desc: 'Central Agentic AI command center orchestrating Gemini 2.0, Claude 3.5, and GPT-4o for autonomous insights.',
      stat: '12 AI Agents',
      permissions: {
        student: 'Career Copilot',
        alumni: 'Alumni Copilot',
        faculty: 'Academic Copilot',
      },
    },
    {
      id: 'events-reunions',
      num: '06',
      name: 'Events & Reunions',
      path: '/events',
      icon: Calendar,
      category: 'Engage',
      desc: 'Campus technical symposia, global alumni reunions, cultural galas, and department workshops with live registration.',
      stat: '8 Upcoming',
      permissions: {
        student: 'RSVP & Attend',
        alumni: 'Host & Attend',
        faculty: 'Manage Symposia',
      },
    },
    {
      id: 'innovation-hub',
      num: '07',
      name: 'Innovation Hub',
      path: '/collaboration',
      icon: Lightbulb,
      category: 'Engage',
      desc: 'Cross-disciplinary R&D labs, student patent filings, IEEE/ACM publications, hackathons, and faculty grant oversight.',
      stat: '28 Patents Filed',
      permissions: {
        student: 'Submit Projects',
        alumni: 'Sponsor & Review',
        faculty: 'Patent Evaluation',
      },
    },
    {
      id: 'startup-ecosystem',
      num: '08',
      name: 'Startup Ecosystem',
      path: '/startups',
      icon: Rocket,
      category: 'Engage',
      desc: 'MSEC Incubation Center connecting student founders with alumni seed funds, angel networks, and government grants.',
      stat: '16 Ventures',
      permissions: {
        student: 'Incubate Ventures',
        alumni: 'Angel Syndicate',
        faculty: 'Spin-off Review',
      },
    },
    {
      id: 'learning-academy',
      num: '09',
      name: 'Learning Academy',
      path: '/learning',
      icon: GraduationCap,
      category: 'Learning',
      desc: 'Regulation-2023 autonomous syllabus, industry micro-credentials, alumni guest lectures, and AI certification tracks.',
      stat: '64 Courses',
      permissions: {
        student: 'Course Syllabi',
        alumni: 'Masterclasses',
        faculty: 'Curriculum Mgmt',
      },
    },
    {
      id: 'communities',
      num: '10',
      name: 'Communities',
      path: '/communities',
      icon: MessageSquare,
      category: 'Engage',
      desc: 'Specialized interest guilds: AI Research, Robotics, Higher Studies (GRE/TOEFL), Civil Services, and Regional Hubs.',
      stat: '24 Guilds',
      permissions: {
        student: 'Join Circles',
        alumni: 'Alumni Chapters',
        faculty: 'Moderate Forums',
      },
    },
    {
      id: 'social-impact',
      num: '11',
      name: 'Social Impact',
      path: '/social-impact',
      icon: Heart,
      category: 'Engage',
      desc: 'NSS rural STEM outreach, student scholarship endowment funds, sustainability programs, and alumni giving campaigns.',
      stat: '₹1.85 Cr Fund',
      permissions: {
        student: 'Volunteer NSS',
        alumni: 'Endowment Funds',
        faculty: 'Outreach Lead',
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
          label: 'Senior Alumni Mentors',
          val: '142 Open',
          delta: '38 TOKYO',
          sub: 'Sony AI Tokyo, Rakuten & DeepMind',
          bar: 88,
          icon: GraduationCap,
          color: '#F5C542',
          path: '/network',
          skills: [
            { name: 'Tokyo Corridor', pct: 92, val: '38 Seniors', color: 'from-emerald-500 to-teal-400' },
            { name: 'Bengaluru Product Hubs', pct: 85, val: '64 Seniors', color: 'from-[#F5C542] to-amber-400' },
            { name: 'US & European Research Labs', pct: 75, val: '40 Seniors', color: 'from-[#F5C542] to-amber-400' }
          ]
        },
        {
          label: 'Corporate Job Referrals',
          val: '89 Roles',
          delta: '85+ ROLES',
          sub: 'Direct senior referral gateway (SWE & AI)',
          bar: 92,
          icon: Briefcase,
          color: '#10B981',
          path: '/career',
          telemetryHeader: 'Direct Referral',
          telemetryStatus: '94.6%',
          skills: [
            { name: 'Software & Cloud Engineering', pct: 92, val: '42 Openings', color: 'from-emerald-500 to-teal-400' },
            { name: 'AI, ML & Robotics Tracks', pct: 70, val: '28 Openings', color: 'from-[#F5C542] to-amber-400' },
            { name: 'Full-Stack & Systems Core', pct: 45, val: '19 Openings', color: 'from-emerald-500 to-teal-400' }
          ]
        },
        {
          label: 'Academic Standing & CGPA',
          val: '8.94',
          delta: 'TOP 5%',
          sub: 'B.E. Computer Science · Class of 2025',
          bar: 89,
          icon: Award,
          color: '#F5C542',
          path: '/learning',
          telemetryHeader: '164 / 180 Credits (91%)',
          telemetryStatus: 'Distinction',
          skills: [
            { name: 'Semester 6 SGPA', pct: 91, val: '9.12 SGPA', color: 'from-emerald-500 to-teal-400' },
            { name: 'Core CS & Systems Electives', pct: 88, val: '8.85 GPA', color: 'from-[#F5C542] to-amber-400' },
            { name: 'Lab Practical & Capstone', pct: 95, val: '9.50 GPA', color: 'from-emerald-500 to-teal-400' }
          ]
        },
        {
          label: 'MSGI Intelligence',
          val: 'AI Copilot',
          delta: 'GEMINI 2.5',
          sub: 'Agentic Student Career & Reasoning Fleet',
          bar: 98,
          icon: Cpu,
          color: '#F5C542',
          path: '/intelligence',
          telemetryHeader: 'Multi-Agent Fleet Active',
          telemetryStatus: 'Grounding Live',
          skills: [
            { name: 'Tokyo Career Diagnostics', pct: 96, val: '96% Match', color: 'from-emerald-500 to-teal-400' },
            { name: 'Mock Technical Screens', pct: 65, val: '4 Sessions', color: 'from-[#F5C542] to-amber-400' },
            { name: 'MSEC Syllabus Grounding', pct: 100, val: '100% Verified', color: 'from-emerald-500 to-teal-400' }
          ]
        },
      ];
    }

    if (role === 'alumni') {
      return [
        {
          label: 'Students Mentored',
          val: '14',
          delta: '+3',
          sub: '4 Final-Year Capstone Mentees',
          bar: 85,
          icon: UserCheck,
          color: '#F5C542',
          path: '/mentorship',
        },
        {
          label: 'Referrals Shared',
          val: '5',
          delta: 'ACTIVE',
          sub: 'CareerBridge Active Pipeline',
          bar: 78,
          icon: Briefcase,
          color: '#10B981',
          path: '/career',
        },
        {
          label: 'Global Chapter Network',
          val: '32 Nations',
          delta: 'GLOBAL',
          sub: 'Tokyo & Bay Area Chapters',
          bar: 92,
          icon: Globe,
          color: '#38BDF8',
          path: '/global-connect',
        },
        {
          label: 'Institutional Impact',
          val: '960 pts',
          delta: 'TOP 5%',
          sub: 'Gold Alumni Fellow Award',
          bar: 96,
          icon: Award,
          color: '#F5C542',
          path: '/institutional',
        },
      ];
    }

    // Faculty
    return [
      {
        label: 'Department Cohort',
        val: '420',
        delta: 'AY 26-27',
        sub: user?.department || 'Computer Science & Engineering',
        bar: 90,
        icon: Users,
        color: '#F5C542',
        path: '/institutional',
      },
      {
        label: 'Curriculum & NBA Audit',
        val: '94.2%',
        delta: 'NBA TIER-1',
        sub: '782 / 1000 SAR Compliant',
        bar: 94,
        icon: Award,
        color: '#10B981',
        path: '/learning',
      },
      {
        label: 'CareerBridge Drives',
        val: '18',
        delta: 'VERIFIED',
        sub: 'Placement & Referral Drives',
        bar: 84,
        icon: Briefcase,
        color: '#38BDF8',
        path: '/career',
      },
      {
        label: 'Research & Grants',
        val: '₹3.4 Cr',
        delta: '+5 Grants',
        sub: '28 Active Patent Filings',
        bar: 88,
        icon: Lightbulb,
        color: '#F5C542',
        path: '/collaboration',
      },
    ];
  };

  const kpis = getRoleKPIs();

  // Filter categories
  const categories = ['All', 'Discover', 'Engage', 'Intelligence', 'Learning', 'Governance'];
  const filteredModules = selectedCategory === 'All'
    ? ECOSYSTEM_MODULES
    : ECOSYSTEM_MODULES.filter(m => m.category === selectedCategory);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-[1600px] mx-auto pb-10"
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
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Institutional Executive Identity Hero Banner (Redesigned) */}
      <motion.div
        variants={itemVariants}
        className="rounded-3xl p-6 sm:p-8 relative overflow-hidden bg-gradient-to-br from-[#231C12]/95 via-[#1D170E]/95 to-[#151009]/95 border border-[#F5C542]/35 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-2xl space-y-6"
      >
        {/* Ambient Gold Radial Flare & Grid Accent */}
        <div className="absolute right-0 top-0 bottom-0 w-[420px] gold-grid-bg opacity-15 pointer-events-none" />
        <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-[#F5C542]/12 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#E8B838]/5 blur-3xl pointer-events-none" />

        {/* Top Institutional Header Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#F5C542]/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F5C542] via-[#E5B232] to-[#B88720] p-[1.5px] shadow-[0_0_15px_rgba(245,197,66,0.3)] shrink-0">
              <div className="w-full h-full bg-[#18120B] rounded-[10px] flex items-center justify-center">
                <Building2 className="w-4 h-4 text-[#F5C542]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold tracking-wider text-[#F4E9CF] font-serif uppercase">
                  Meenakshi Sundararajan Engineering College
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono text-[#A69A7D] pt-0.5">
                <span className="text-[#F5C542] font-semibold">TNEA Code: 1309</span>
                <span className="text-[#594522]">•</span>
                <span className="text-emerald-400 font-medium">Autonomous</span>
                <span className="text-[#594522]">•</span>
                <span>NBA Tier-1 Accredited</span>
              </div>
            </div>
          </div>

          {/* Active Session Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#F5C542]/30 shadow-inner text-[10.5px] font-mono text-[#E5D7B5]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-emerald-400 uppercase tracking-wider">
              {role === 'student' ? 'Student Portal Active' : role === 'faculty' ? 'Faculty Portal Active' : 'Alumni Hub Active'}
            </span>
            <span className="text-[#594522]">|</span>
            <span className="text-[#C8BDA6]">Autumn 2026</span>
          </div>
        </div>

        {/* Main Hero Body: Greeting + Telemetry HUD */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left Column: Title, Academic Subtitles, Digest & Action CTAs */}
          <div className="space-y-4 max-w-3xl flex-1">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-serif font-bold text-[#F4E9CF] tracking-tight leading-tight">
                Welcome back,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] drop-shadow-[0_2px_15px_rgba(245,197,66,0.3)]">
                  {user?.full_name || 'Aryan Sen'}
                </span>
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#241B10] border border-[#F5C542]/30 text-[#F5C542] font-mono font-medium">
                  <GraduationCap className="w-3.5 h-3.5 text-[#F5C542]" />
                  {user?.department || (role === 'student' ? 'Computer Science & Engineering' : 'Autonomous Governance')}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-black/40 border border-[#594522]/40 text-[#C8BDA6] font-mono">
                  {role === 'student' ? 'Class of 2025 · Sem 7' : 'Executive Member'}
                </span>
                {role === 'student' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-semibold shadow-[0_0_10px_rgba(16,185,129,0.15)]">
                    <Target className="w-3.5 h-3.5 text-emerald-400" />
                    Tokyo AI Research Trajectory
                  </span>
                )}
              </div>
            </div>

            {/* Context Prose per Role */}
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed max-w-2xl">
              {role === 'student' &&
                'Your student profile is synchronized for your target placement trajectory in AI Systems Engineering (Tokyo). 3 verified MSEC alumni mentors across Sony AI and Google DeepMind are ready for portfolio reviews, and your Semester 6 SGPA (9.12) qualifies for direct autonomous referral.'}
              {role === 'alumni' &&
                'Welcome to the Alumni Command Hub. Reconnect with peers, mentor current MSEC engineers, contribute to institutional initiatives, and expand your professional network across 32 nations.'}
              {role === 'faculty' &&
                'Department Academic Governance and autonomous syllabus alignment are tracking at 94.2%. 42 active student capstone projects are currently undergoing autonomous accreditation audit.'}
            </p>

            {/* Primary Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/intelligence"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs shadow-[0_0_25px_rgba(245,197,66,0.35)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-[#141009]" />
                <span>Launch Agentic AI Command Centre</span>
              </Link>

              {role === 'student' && (
                <Link
                  to="/twin"
                  className="px-4 py-2.5 rounded-xl bg-[#1C160E]/90 hover:bg-[#251D12] border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer hover:border-[#F5C542]/60"
                >
                  <Target className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Career Twin Studio</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F5C542]" />
                </Link>
              )}
            </div>
          </div>

          {/* Right Campus & Student Telemetry Glass Flight Deck */}
          <div className="shrink-0 w-full lg:w-[380px] p-5 rounded-2xl bg-gradient-to-b from-[#1C160E]/95 via-[#161009]/95 to-[#100C07]/95 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl space-y-4">
            {/* Telemetry Header */}
            <div className="flex items-center justify-between border-b border-[#F5C542]/20 pb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#F5C542] flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#F5C542] animate-pulse" />
                {role === 'student' ? 'Student Telemetry Flight Deck' : 'Campus Telemetry HUD'}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9.5px] font-mono text-emerald-400 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ONLINE
              </span>
            </div>

            {/* 2x2 Telemetry Metric Grid */}
            {role === 'student' ? (
              <>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-black/50 border border-[#F5C542]/20 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#A69A7D] uppercase">
                      <span className="flex items-center gap-1">
                        <Award className="w-3 h-3 text-[#F5C542]" />
                        CGPA
                      </span>
                      <span className="text-emerald-400 font-bold bg-emerald-500/15 px-1 rounded">TOP 5%</span>
                    </div>
                    <div className="text-xl font-serif font-bold text-[#F4E9CF]">8.94</div>
                    <div className="text-[9.5px] font-mono text-[#A69A7D]">Sem 6: 9.12 SGPA</div>
                  </div>

                  <div className="p-3 rounded-xl bg-black/50 border border-[#F5C542]/20 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#A69A7D] uppercase">
                      <span className="flex items-center gap-1">
                        <Target className="w-3 h-3 text-emerald-400" />
                        Pathway
                      </span>
                      <span className="text-[#F5C542] font-bold">TOKYO</span>
                    </div>
                    <div className="text-xl font-serif font-bold text-emerald-400">82% Sync</div>
                    <div className="text-[9.5px] font-mono text-[#A69A7D] truncate">AI Systems Track</div>
                  </div>

                  <div className="p-3 rounded-xl bg-black/50 border border-[#F5C542]/20 space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-mono text-[#A69A7D] uppercase">
                      <Users className="w-3 h-3 text-[#F5C542]" />
                      Mentors
                    </div>
                    <div className="text-xl font-serif font-bold text-[#F5C542]">3 Active</div>
                    <div className="text-[9.5px] font-mono text-[#A69A7D] truncate">Sony AI &amp; DeepMind</div>
                  </div>

                  <div className="p-3 rounded-xl bg-black/50 border border-[#F5C542]/20 space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-mono text-[#A69A7D] uppercase">
                      <Cpu className="w-3 h-3 text-emerald-400" />
                      Agent Core
                    </div>
                    <div className="text-xl font-serif font-bold text-[#F4E9CF] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Gemini 2.5
                    </div>
                    <div className="text-[9.5px] font-mono text-emerald-400">MSEC Grounded</div>
                  </div>
                </div>

                {/* Target Progress Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-[#A69A7D]">Target: AI Systems Engineer (Tokyo)</span>
                    <span className="text-emerald-400 font-bold">82% Match</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-[#F5C542] w-[82%]" />
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                  <span className="text-[#A69A7D] text-[11px]">Academic Term</span>
                  <span className="font-semibold text-[#F4E9CF] font-mono text-[11.5px]">Autumn 2026</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                  <span className="text-[#A69A7D] text-[11px]">Logged Persona</span>
                  <span className="font-bold text-[#F5C542] capitalize flex items-center gap-1 text-[11.5px]">
                    <GraduationCap className="w-3.5 h-3.5 text-[#F5C542]" />
                    {role}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                  <span className="text-[#A69A7D] text-[11px]">Verified Nodes</span>
                  <span className="font-mono text-emerald-400 font-bold text-[11px]">14,250+ Alumni</span>
                </div>
                <div className="flex items-center justify-between pt-0.5">
                  <span className="text-[#A69A7D] text-[11px]">AI Agent Core</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#F5C542] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse" />
                    Gemini 2.5 Live
                  </span>
                </div>
              </div>
            )}

            {/* Bottom Security / RBAC Pill */}
            <div className="pt-1 border-t border-[#F5C542]/15">
              <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/15 flex items-center justify-between text-[10px] font-mono text-[#A69A7D]">
                <span>RBAC 12 Modules</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Primary Institutional Metric Pillars (Tailored by Role) */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              onClick={() => kpi.path && navigate(kpi.path)}
              className={`rounded-2xl p-5 bg-gradient-to-b from-[#21180D]/95 via-[#1A130A]/95 to-[#140F08]/95 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/65 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(245,197,66,0.15)] transition-all duration-300 group ${kpi.path ? 'cursor-pointer' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
                  <span className="font-semibold text-[#F4E9CF] text-xs tracking-wide">{kpi.label}</span>
                  <div className="p-2 rounded-xl bg-black/50 border border-[#F5C542]/25 text-[#F5C542] group-hover:scale-110 group-hover:bg-[#F5C542] group-hover:text-[#141009] transition-all shadow-sm">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <div className="text-2xl sm:text-3xl font-serif font-bold text-[#F4E9CF] tracking-tight group-hover:text-[#F5C542] transition-colors">
                      {kpi.val}
                    </div>
                    <div className="text-[11px] text-[#A69A7D] mt-1 font-medium truncate">
                      {kpi.sub}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-black/60 border border-[#F5C542]/35 text-[10px] font-mono text-[#F5C542] font-bold shadow-inner shrink-0">
                    {kpi.delta}
                  </span>
                </div>
              </div>

              {/* Progress Bar & Interactive Action Footnote */}
              {(kpi as any).skills ? (
                <div className="mt-3 pt-2 border-t border-[#F5C542]/15 space-y-1.5">
                  {(kpi as any).telemetryHeader && (
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-[#A69A7D] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {(kpi as any).telemetryHeader}
                      </span>
                      <span className="text-emerald-400 font-semibold text-[9.5px]">
                        {(kpi as any).telemetryStatus}
                      </span>
                    </div>
                  )}
                  {/* Micro-breakdown bars */}
                  <div className="space-y-1">
                    {(kpi as any).skills.map((sk: any, sIdx: number) => (
                      <div key={sIdx} className="space-y-0.5">
                        <div className="flex justify-between text-[9px] font-mono text-[#C8BDA6]">
                          <span className="truncate flex items-center gap-1">
                            {!((kpi as any).telemetryHeader) && sIdx === 0 && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            )}
                            {sk.name}
                          </span>
                          <span className="text-[#F5C542] font-semibold">{sk.val || `${sk.pct}%`}</span>
                        </div>
                        <div className="w-full h-1 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/10">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${sk.color}`}
                            style={{ width: `${sk.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-4 pt-2.5 border-t border-[#F5C542]/10 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#A69A7D]">
                    <span className="capitalize">{role === 'student' ? 'Cohort Progress' : 'Readiness'}</span>
                    <span className="text-[#F5C542] font-semibold">{kpi.bar}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#D9AA35] via-[#E8B838] to-[#F5C542] transition-all duration-700 shadow-[0_0_8px_rgba(245,197,66,0.3)]"
                      style={{ width: `${kpi.bar}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </motion.div>

      {/* 3. Role-Tailored Interactive Deep-Dive Suite */}
      {role === 'student' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Recommended Alumni Mentors */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-[#F5C542]/15 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#F5C542]" />
                    Recommended Alumni Mentors
                  </h3>
                  <p className="text-[11px] text-[#A69A7D] mt-0.5">Verified MSEC seniors open for student guidance &amp; mock screens</p>
                </div>
                <Link to="/network" className="text-xs text-[#F5C542] hover:underline font-semibold transition-colors shrink-0">
                  Explore All →
                </Link>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: 'Kenji Sato',
                    role: 'Senior AI Research Engineer',
                    company: 'Sony AI · Tokyo Corridor',
                    dept: 'Class of 2021',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120',
                    match: '96% Match',
                  },
                  {
                    name: 'Dr. Maya Lin',
                    role: 'Staff Research Scientist',
                    company: 'Google DeepMind · London Lab',
                    dept: 'Class of 2018',
                    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120',
                    match: '92% Match',
                  },
                  {
                    name: 'Akira Tanaka',
                    role: 'Founder & Chief Executive Officer',
                    company: 'DroneFlow Inc. · San Francisco',
                    dept: 'Class of 2019',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120',
                    match: '88% Match',
                  },
                ].map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#F4E9CF] truncate flex items-center gap-1.5">
                          <span>{m.name}</span>
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[9px] font-bold">
                            {m.match}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#A69A7D] truncate">{m.role}</div>
                        <div className="text-[10px] text-[#F5C542] font-medium truncate">{m.company} · {m.dept}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast(`Mentorship request initiated for ${m.name}. Check your Connections.`)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 cursor-pointer shrink-0 transition-all shadow-sm"
                    >
                      Connect
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#F5C542]/10 flex items-center justify-between text-xs text-[#A69A7D]">
              <span>Tokyo Corridor Active: <strong className="text-[#F4E9CF]">38 Seniors</strong></span>
              <Link to="/network" className="text-[#F5C542] hover:underline font-medium">View Senior Directory →</Link>
            </div>
          </div>

          {/* Right: Opportunity Radar & Placement Desk */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-[#F5C542]/15 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                    <Radar className="w-4 h-4 text-[#F5C542]" />
                    Opportunity Radar &amp; Referral Drives
                  </h3>
                  <p className="text-[11px] text-[#A69A7D] mt-0.5">Curated placement drives matching your CSE profile</p>
                </div>
                <Link to="/career" className="text-xs text-[#F5C542] hover:underline font-semibold transition-colors shrink-0">
                  CareerBridge →
                </Link>
              </div>

              <div className="space-y-3">
                {[
                  {
                    company: 'Sony AI Tokyo',
                    role: 'AI Systems Engineering Intern',
                    pkg: '¥4.2M JPY / ₹38 LPA Equiv.',
                    loc: 'Tokyo, Japan (Relocation)',
                    match: '96% Match',
                    badge: 'REFERRAL READY',
                  },
                  {
                    company: 'Google DeepMind',
                    role: 'Undergraduate Research Fellow',
                    pkg: 'GBP £42K / ₹44 LPA Equiv.',
                    loc: 'London / Hybrid',
                    match: '91% Match',
                    badge: 'ALUMNI SPONSORED',
                  },
                  {
                    company: 'Rakuten Symphony',
                    role: 'Autonomous Cloud Perception Engineer',
                    pkg: '₹24.0 LPA CTC',
                    loc: 'Bengaluru Corridor',
                    match: '87% Match',
                    badge: 'VERIFIED DRIVE',
                  },
                ].map((opp, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#F4E9CF] truncate">{opp.role}</span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                          {opp.badge}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#A69A7D] mt-0.5 truncate">{opp.company} · {opp.loc}</div>
                      <div className="text-[10px] font-mono text-emerald-400 font-semibold mt-0.5">{opp.pkg} · {opp.match}</div>
                    </div>
                    <Link
                      to="/career"
                      className="px-3 py-1.5 rounded-xl bg-black/60 hover:bg-[#F5C542] text-[#F5C542] hover:text-[#141009] border border-[#F5C542]/35 text-xs font-bold shrink-0 transition-all"
                    >
                      Apply
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-gradient-to-r from-[#2A2317] to-black/60 border border-[#F5C542]/25 flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#C8BDA6]">Need referral guidance for these drives?</span>
              <Link
                to="/network"
                className="text-xs font-bold text-[#F5C542] hover:underline shrink-0"
              >
                Ask AI Career Agent →
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      {role === 'alumni' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Global Chapter Hub */}
          <div className="lg:col-span-7 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#F5C542]" />
                  Alumni Chapter Hub: Global Innovation Network
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">Global alumni syndication and institutional initiatives</p>
              </div>
              <Link to="/global-connect" className="text-xs text-[#F5C542] hover:underline font-semibold flex items-center gap-1 transition-colors">
                View Global Map →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#A69A7D]">Tokyo Chapter</span>
                <div className="text-xl font-bold text-[#F4E9CF]">342 Members</div>
                <div className="text-[11px] text-[#F5C542]">Lead: Priya Sharma</div>
              </div>
              <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#A69A7D]">SF Bay Chapter</span>
                <div className="text-xl font-bold text-[#F4E9CF]">418 Members</div>
                <div className="text-[11px] text-[#F5C542]">Lead: Akira Tanaka</div>
              </div>
              <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#A69A7D]">London Chapter</span>
                <div className="text-xl font-bold text-[#F4E9CF]">210 Members</div>
                <div className="text-[11px] text-[#F5C542]">Lead: Dr. Maya Lin</div>
              </div>
            </div>

            {/* Endowment Card */}
            <div className="rounded-2xl p-4 bg-gradient-to-r from-[#2A2317] to-black/50 border border-[#F5C542]/25 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-mono text-emerald-400 font-bold">Alumni Endowment Impact</span>
                <div className="text-lg font-bold text-[#F4E9CF] mt-0.5">₹1.85 Cr Innovation Fund</div>
                <p className="text-xs text-[#A69A7D]">Supporting 12 undergraduate hardware &amp; AI research grants</p>
              </div>
              <Link to="/social-impact" className="px-3.5 py-1.5 rounded-xl bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/35 text-xs font-semibold hover:bg-[#F5C542]/25 transition-all shrink-0">
                Endowment Details
              </Link>
            </div>
          </div>

          {/* Right: Active Mentee Requests */}
          <div className="lg:col-span-5 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#F5C542]" />
                Student Mentee Inquiries
              </h3>
              <Link to="/mentorship" className="text-xs text-[#F5C542] hover:underline font-semibold transition-colors">
                Manage All →
              </Link>
            </div>

            <div className="space-y-3 pt-1">
              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Aryan Sen</div>
                  <div className="text-[11px] text-[#A69A7D]">Final Year CSE • Tokyo AI Career Roadmap</div>
                  <span className="text-[10px] font-mono text-amber-400">Awaiting Portfolio Feedback</span>
                </div>
                <button
                  type="button"
                  onClick={() => showToast('Opening portfolio review workspace for Aryan Sen.')}
                  className="px-3 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  Review
                </button>
              </div>

              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Meera Rao</div>
                  <div className="text-[11px] text-[#A69A7D]">Pre-final ECE • Edge Computing in Robotics</div>
                  <span className="text-[10px] font-mono text-emerald-400">Mock Interview Scheduled</span>
                </div>
                <button
                  type="button"
                  onClick={() => showToast('Viewing session details for Meera Rao.')}
                  className="px-3 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-[#F5C542]/10 cursor-pointer"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {role === 'faculty' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Department Academic Governance */}
          <div className="lg:col-span-7 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#F5C542]" />
                  Department Governance &amp; NBA Tier-1 Readiness
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">Autonomous credit audit and industry syllabus alignment</p>
              </div>
              <Link to="/institution" className="text-xs text-[#F5C542] hover:underline font-semibold flex items-center gap-1 transition-colors">
                Full Analytics →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#A69A7D]">Curriculum Alignment</span>
                <div className="text-2xl font-bold text-emerald-400">94.2%</div>
                <div className="text-[10.5px] text-[#A69A7D]">Industry 4.0 Benchmark</div>
              </div>
              <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#A69A7D]">NBA SAR Audit</span>
                <div className="text-2xl font-bold text-[#F5C542]">782 / 1000</div>
                <div className="text-[10.5px] text-[#A69A7D]">Tier-1 Compliant</div>
              </div>
              <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10px] uppercase font-mono text-[#A69A7D]">Sponsored Grants</span>
                <div className="text-2xl font-bold text-[#F4E9CF]">₹3.4 Cr</div>
                <div className="text-[10.5px] text-[#A69A7D]">DST &amp; Industry Partners</div>
              </div>
            </div>

            {/* Capstone Oversight */}
            <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#F4E9CF]">42 Active Student Capstone Projects</span>
                <div className="text-[11px] text-[#A69A7D] mt-0.5">18 Patent filings under examination • 100% Industry Mentor Assigned</div>
              </div>
              <Link to="/collaboration" className="text-xs text-[#F5C542] hover:underline font-semibold">
                Manage Projects →
              </Link>
            </div>
          </div>

          {/* Right: Department Actions */}
          <div className="lg:col-span-5 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#F5C542]" />
                Faculty Action Queue
              </h3>
              <span className="text-xs text-[#A69A7D]">CSE &amp; AI Robotics</span>
            </div>

            <div className="space-y-3 pt-1">
              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F4E9CF]">Board of Studies Meeting</span>
                  <span className="text-[10px] font-mono text-[#F5C542]">Nov 28, 2026</span>
                </div>
                <p className="text-[11px] text-[#A69A7D]">Review Reg-2023 Autonomous elective revisions with industry advisors from Sony AI.</p>
              </div>

              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F4E9CF]">NAAC Criterion 2 Verification</span>
                  <span className="text-[10px] font-mono text-emerald-400">Completed 98%</span>
                </div>
                <p className="text-[11px] text-[#A69A7D]">Teaching-Learning Process metric upload verified for autonomous credits.</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 4. Complete 12 Integrated Ecosystem Modules Matrix */}
      <motion.div variants={itemVariants} className="space-y-4">
        {/* Section Header & Category Filter */}
        <div className="rounded-3xl p-6 bg-gradient-to-r from-[#211A10]/95 via-[#1A130A]/95 to-[#130E07]/95 border border-[#F5C542]/30 shadow-2xl backdrop-blur-2xl space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-32 bg-[#F5C542]/5 blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-[#F5C542]/15 border border-[#F5C542]/30 text-[#F5C542]">
                  <Sparkles className="w-4 h-4 text-[#F5C542]" />
                </span>
                <h2 className="text-lg sm:text-xl font-serif font-bold text-[#F4E9CF]">
                  All Twelve Integrated Modules
                </h2>
              </div>
              <p className="text-xs text-[#A69A7D] mt-1">
                Role-based access permissions (RBAC) enforced automatically for{' '}
                <span className="text-[#F5C542] font-semibold capitalize font-mono">{role} Portal</span>.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-full bg-black/60 border border-[#F5C542]/30 text-[11px] font-mono text-[#F5C542] flex items-center gap-2 shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <Layers className="w-3.5 h-3.5 text-[#F5C542]" />
                Shared Institutional Database
              </span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F5C542]/15 relative z-10">
            <span className="text-xs font-mono text-[#A69A7D] mr-1 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#F5C542]" /> Filter:
            </span>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = cat === 'All' ? ECOSYSTEM_MODULES.length : ECOSYSTEM_MODULES.filter(m => m.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold shadow-[0_0_15px_rgba(245,197,66,0.35)] scale-[1.02]'
                      : 'bg-black/50 text-[#C8BDA6] border border-[#F5C542]/20 hover:text-[#F4E9CF] hover:border-[#F5C542]/50 hover:bg-black/70'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-black/25 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12 Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredModules.map((mod) => {
            const Icon = mod.icon;
            const userPermission = mod.permissions[role] || 'Full Access';

            return (
              <Link
                key={mod.id}
                to={mod.path}
                className="group relative rounded-2xl p-5 bg-gradient-to-b from-[#211A10]/95 via-[#1A130A]/95 to-[#130E07]/95 border border-[#F5C542]/20 hover:border-[#F5C542]/70 shadow-xl hover:shadow-[0_12px_36px_rgba(245,197,66,0.2)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                {/* Ambient Hover Flare */}
                <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#F5C542]/0 group-hover:bg-[#F5C542]/10 blur-xl transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Card Header: Module Number & Role Permission Chip */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded-md bg-black/60 border border-[#F5C542]/30 text-[10px] font-mono font-bold text-[#F5C542] tracking-wider">
                      MOD {mod.num}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-[#2C2112] border border-[#F5C542]/20 text-[#D6AD55] group-hover:border-[#F5C542]/50 group-hover:text-[#F4E9CF] transition-colors truncate max-w-[140px]">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" />
                      {userPermission}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3 my-2.5">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2D2214] to-black/80 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] group-hover:scale-105 group-hover:bg-[#F5C542] group-hover:text-[#141009] group-hover:border-[#F5C542] group-hover:shadow-[0_0_16px_rgba(245,197,66,0.35)] transition-all shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[14.5px] font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors leading-snug font-serif">
                        {mod.name}
                      </h4>
                      <div className="inline-flex items-center gap-1 mt-1 text-[10.5px] font-mono text-emerald-400 font-semibold">
                        {mod.stat}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[11.5px] text-[#A69A7D] group-hover:text-[#C8BDA6] mt-2 leading-relaxed line-clamp-2 transition-colors">
                    {mod.desc}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="mt-4 pt-3 border-t border-[#F5C542]/15 flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#A69A7D] group-hover:text-[#F5C542] transition-colors text-[11px] font-mono">
                    Launch Module
                  </span>
                  <div className="w-6 h-6 rounded-lg bg-black/60 border border-[#F5C542]/25 flex items-center justify-center text-[#F5C542] group-hover:bg-[#F5C542] group-hover:text-[#141009] group-hover:border-[#F5C542] transition-all transform group-hover:translate-x-1">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};
