import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Link } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import {
  Compass,
  Radar,
  Users,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Cpu,
  MapPin,
  Check,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Sparkles,
  Briefcase,
  GraduationCap,
  Globe,
  Lightbulb,
  Rocket,
  MessageSquare,
  Heart,
  BarChart3,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Target
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [careerTwin, setCareerTwin] = useState<any>(null);
  const [alumniRecs, setAlumniRecs] = useState<any[]>([]);

  const role = (user?.role || 'student').toLowerCase();

  useEffect(() => {
    api.getInstitutionalAnalytics().then(setStats).catch(() => {});
    api.getCareerTwin().then(setCareerTwin).catch(() => {});
    api.getAlumniRecommendations().then(setAlumniRecs).catch(() => {});
  }, [user]);

  // Framer Motion Animation Variants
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
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Sparkline Wave SVG Helper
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

  // 12 Core Institutional Modules Quick Launcher Items
  const modulesList = [
    { id: '1', name: 'Alumni Network', path: '/alumni', icon: Users, desc: 'Verified 14.2k graph' },
    { id: '2', name: 'Global Connect', path: '/global-map', icon: Globe, desc: 'Tokyo, SF & London chapters' },
    { id: '3', name: 'CareerBridge', path: '/radar', icon: Briefcase, desc: 'High-impact career corridor' },
    { id: '4', name: 'MentorMatch', path: '/mentorship', icon: Compass, desc: 'Direct 1-on-1 alumni pairing' },
    { id: '5', name: 'MSGI Intelligence', path: '/intelligence', icon: Cpu, desc: 'Gemini / Claude / GPT Copilot' },
    { id: '6', name: 'Events & Reunions', path: '/events', icon: Calendar, desc: 'Annual MSEC global summit' },
    { id: '7', name: 'Innovation Hub', path: '/hackathons', icon: Lightbulb, desc: 'Patents & student prototypes' },
    { id: '8', name: 'Startup Ecosystem', path: '/startups', icon: Rocket, desc: 'Incubation & angel syndicates' },
    { id: '9', name: 'Learning Academy', path: '/learning', icon: BookOpen, desc: 'Curriculum & certifications' },
    { id: '10', name: 'Communities', path: '/communities', icon: MessageSquare, desc: 'Tech & regional circles' },
    { id: '11', name: 'Social Impact', path: '/giving', icon: Heart, desc: 'Endowments & student grants' },
    { id: '12', name: 'Institutional Intelligence', path: '/institutional-intelligence', icon: BarChart3, desc: 'Executive academic metrics' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-[1600px] mx-auto pb-8"
    >
      {/* 1. Institutional Identity & Executive Banner */}
      <motion.div
        variants={itemVariants}
        className="rounded-3xl p-6 sm:p-8 relative overflow-hidden bg-gradient-to-r from-[#211C12] via-[#2A2317] to-[#1E1910] border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl"
      >
        {/* Golden Mesh Background Overlay */}
        <div className="absolute right-0 top-0 bottom-0 w-96 gold-grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F5C542]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            {/* Accreditation & Institutional Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/35 shadow-[0_0_12px_rgba(245,197,66,0.15)] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#F5C542]" />
                MEENAKSHI SUNDARARAJAN ENGINEERING COLLEGE
              </span>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-black/40 text-[#C8BDA6] border border-[#594522]/60">
                TNEA CODE: 1309
              </span>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                AUTONOMOUS • NBA TIER-1
              </span>
            </div>

            {/* Greeting */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#F4E9CF] tracking-tight">
              Welcome back, <span className="text-[#F5C542]">{user?.full_name || 'Aryan Sen'}</span>
            </h1>

            {/* Role Context Prose */}
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              {role === 'student' &&
                "Your Career Twin is actively synced for the Tokyo AI Engineering Corridor. 3 verified alumni mentors at Sony AI & Google DeepMind are ready for technical review."}
              {role === 'alumni' &&
                "Welcome to the Alumni Command Hub. You are connected with 342 members of the Tokyo Chapter. 2 student mentees are awaiting your portfolio feedback."}
              {role === 'faculty' &&
                "Welcome, Professor. Department Academic Governance and autonomous syllabus alignment are tracking at 94.2%. 42 active student capstone projects are undergoing accreditation audit."}
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/intelligence"
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#F5C542] via-[#e6b633] to-[#d4a017] text-[#141009] font-bold text-xs shadow-[0_0_24px_rgba(245,197,66,0.35)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-[#141009]" />
                Launch MSGI High-LLM Intelligence
              </Link>
              <Link
                to="/radar"
                className="px-5 py-2.5 rounded-2xl bg-black/50 border border-[#F5C542]/40 text-[#F5C542] hover:bg-[#F5C542]/10 hover:border-[#F5C542]/70 active:scale-[0.98] text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer"
              >
                <Radar className="w-4 h-4 text-[#F5C542]" />
                Explore Career Opportunities
              </Link>
            </div>
          </div>

          {/* Right Institutional Telemetry Badge */}
          <div className="shrink-0 p-4.5 rounded-2xl bg-black/45 border border-[#F5C542]/25 backdrop-blur-xl space-y-2.5 min-w-[240px]">
            <div className="text-[10px] font-mono uppercase text-[#A69A7D] tracking-wider flex items-center justify-between">
              <span>Campus Telemetry</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="space-y-1.5 text-xs text-[#F4E9CF]">
              <div className="flex justify-between border-b border-[#594522]/30 pb-1">
                <span className="text-[#A69A7D]">Academic Term</span>
                <span className="font-bold text-[#F5C542]">Autumn 2026</span>
              </div>
              <div className="flex justify-between border-b border-[#594522]/30 pb-1">
                <span className="text-[#A69A7D]">Logged Persona</span>
                <span className="font-bold capitalize">{role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A69A7D]">Security Protocol</span>
                <span className="text-emerald-400 font-mono text-[11px]">RBAC Active</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. 4 Primary Institutional Metric Pillars */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Verified Alumni Network */}
        <div className="rounded-2xl p-5 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/55 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">Verified Alumni Network</span>
            <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/25 text-[#F5C542]">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
                {stats?.metrics?.verified_alumni_network?.toLocaleString() || '14,250'}
              </div>
              <div className="text-[11px] text-[#F5C542] font-medium mt-1.5 flex items-center gap-1">
                <Globe className="w-3 h-3 text-[#F5C542]" /> Across 32 global countries
              </div>
            </div>
            <SparklineWave color="#F5C542" />
          </div>
        </div>

        {/* Metric 2: Placement & Career Conversion */}
        <div className="rounded-2xl p-5 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/55 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">Placement Conversion</span>
            <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/25 text-[#F5C542]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
                {stats?.metrics?.placement_rate_percent || 94.6}%
              </div>
              <div className="text-[11px] text-[#A69A7D] mt-1.5 flex items-center gap-1">
                <Target className="w-3 h-3 text-emerald-400" /> ₹42.5 LPA Highest CTC (Tokyo)
              </div>
            </div>
            <SparklineWave color="#10B981" />
          </div>
        </div>

        {/* Metric 3: Academic Excellence & Autonomous Credits */}
        <div className="rounded-2xl p-5 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/55 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">Academic GPA & Credits</span>
            <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/25 text-[#F5C542]">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
                3.85 <span className="text-xs text-[#A69A7D] font-mono">/ 4.00</span>
              </div>
              <div className="text-[11px] text-[#F5C542] font-medium mt-1.5 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-[#F5C542]" /> 180 Autonomous Credits
              </div>
            </div>
            <SparklineWave color="#F5C542" />
          </div>
        </div>

        {/* Metric 4: Multi-Model AI Orchestrator */}
        <div className="rounded-2xl p-5 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/55 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">AI Copilot Fleet</span>
            <div className="p-2 rounded-xl bg-black/40 border border-emerald-500/30 text-emerald-400">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
              12 Agents Active
            </div>
            <div className="text-[11px] text-emerald-400 font-medium mt-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Gemini • Claude • GPT-4o
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. Role-Tailored Central Command Suites */}
      {role === 'student' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Career Twin Pathway */}
          <div className="lg:col-span-7 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F5C542]" />
                  Career Twin: Tokyo AI Engineering Pathway
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">Autonomous Roadmap & Skill Gap Progress</p>
              </div>
              <Link to="/career-twin" className="text-xs text-[#F5C542] hover:underline font-semibold flex items-center gap-1 transition-colors">
                Open Twin Studio →
              </Link>
            </div>

            <div className="space-y-3 pt-1">
              <div className="rounded-2xl p-4 bg-black/35 border border-[#F5C542]/15 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#F4E9CF]">Embedded CUDA & TensorRT Model Acceleration</span>
                  <span className="text-[11px] font-mono font-bold text-teal-400">60%</span>
                </div>
                <div className="w-full bg-[#1B160E] rounded-full h-2 overflow-hidden border border-[#F5C542]/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 shadow-[0_0_10px_rgba(45,212,191,0.5)] transition-all duration-700"
                    style={{ width: '60%' }}
                  />
                </div>
              </div>

              <div className="rounded-2xl p-4 bg-black/35 border border-[#F5C542]/15 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#F4E9CF]">ROS2 Navigation & Physical Sensor Pipeline</span>
                  <span className="text-[11px] font-mono font-bold text-teal-400">20%</span>
                </div>
                <div className="w-full bg-[#1B160E] rounded-full h-2 overflow-hidden border border-[#F5C542]/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 shadow-[0_0_10px_rgba(45,212,191,0.5)] transition-all duration-700"
                    style={{ width: '20%' }}
                  />
                </div>
              </div>

              <div className="rounded-2xl p-4 bg-black/35 border border-[#F5C542]/15 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#F4E9CF]">Business Japanese JLPT N2 Technical Vocabulary</span>
                  <span className="text-[11px] font-mono font-bold text-[#F5C542]">75%</span>
                </div>
                <div className="w-full bg-[#1B160E] rounded-full h-2 overflow-hidden border border-[#F5C542]/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#F5C542] to-amber-500 shadow-[0_0_10px_rgba(245,197,66,0.5)] transition-all duration-700"
                    style={{ width: '75%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Verified Alumni Mentors */}
          <div className="lg:col-span-5 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#F5C542]" />
                Recommended Mentors (Japan Corridor)
              </h3>
              <Link to="/mentorship" className="text-xs text-[#F5C542] hover:underline font-semibold transition-colors">
                Explore All
              </Link>
            </div>

            <div className="space-y-3 pt-1">
              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center gap-3.5 hover:border-[#F5C542]/40 transition-all">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                  alt="Priya Sharma"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F5C542]/60"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#F4E9CF] truncate">Priya Sharma</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F5C542] text-[#16120B] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </div>
                  <div className="text-[11px] text-[#C8BDA6] truncate">Lead AI Systems Engineer at Sony AI</div>
                  <div className="text-[10px] text-[#A69A7D] font-mono mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#F5C542]" /> Tokyo, Japan • Alumni 2021
                  </div>
                </div>
              </div>

              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center gap-3.5 hover:border-[#F5C542]/40 transition-all">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100"
                  alt="Dr. Maya Lin"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F5C542]/60"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#F4E9CF] truncate">Dr. Maya Lin</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F5C542] text-[#16120B] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </div>
                  <div className="text-[11px] text-[#C8BDA6] truncate">Staff Research Scientist at Google DeepMind</div>
                  <div className="text-[10px] text-[#A69A7D] font-mono mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#F5C542]" /> London, UK • Alumni 2018
                  </div>
                </div>
              </div>

              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center gap-3.5 hover:border-[#F5C542]/40 transition-all">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                  alt="Akira Tanaka"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F5C542]/60"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#F4E9CF] truncate">Akira Tanaka</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F5C542] text-[#16120B] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </div>
                  <div className="text-[11px] text-[#C8BDA6] truncate">Founder & Chief Scientist at Genesis AI</div>
                  <div className="text-[10px] text-[#A69A7D] font-mono mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#F5C542]" /> San Francisco, US • Alumni 2017
                  </div>
                </div>
              </div>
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
                  Alumni Chapter Hub: Tokyo Innovation Circle
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">Global alumni syndication and institutional initiatives</p>
              </div>
              <Link to="/global-map" className="text-xs text-[#F5C542] hover:underline font-semibold flex items-center gap-1 transition-colors">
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
                <p className="text-xs text-[#A69A7D]">Supporting 12 undergraduate hardware & AI research grants</p>
              </div>
              <Link to="/giving" className="px-3.5 py-1.5 rounded-xl bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/35 text-xs font-semibold hover:bg-[#F5C542]/25 transition-all shrink-0">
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
                Manage All
              </Link>
            </div>

            <div className="space-y-3 pt-1">
              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Aryan Sen</div>
                  <div className="text-[11px] text-[#A69A7D]">Final Year CSE • Tokyo AI Career Roadmap</div>
                  <span className="text-[10px] font-mono text-amber-400">Awaiting Portfolio Feedback</span>
                </div>
                <button className="px-3 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110">
                  Review
                </button>
              </div>

              <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Meera Rao</div>
                  <div className="text-[11px] text-[#A69A7D]">Pre-final ECE • Edge Computing in Robotics</div>
                  <span className="text-[10px] font-mono text-emerald-400">Mock Interview Scheduled</span>
                </div>
                <button className="px-3 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-[#F5C542]/10">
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
                  Department Governance & NBA Tier-1 Readiness
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">Autonomous credit audit and industry syllabus alignment</p>
              </div>
              <Link to="/institutional-intelligence" className="text-xs text-[#F5C542] hover:underline font-semibold flex items-center gap-1 transition-colors">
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
                <div className="text-[10.5px] text-[#A69A7D]">DST & Industry Partners</div>
              </div>
            </div>

            {/* Capstone Oversight */}
            <div className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#F4E9CF]">42 Active Student Capstone Projects</span>
                <div className="text-[11px] text-[#A69A7D] mt-0.5">18 Patent filings under examination • 100% Industry Mentor Assigned</div>
              </div>
              <Link to="/hackathons" className="text-xs text-[#F5C542] hover:underline font-semibold">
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
              <span className="text-xs text-[#A69A7D]">CSE & AI Robotics</span>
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

      {/* 4. Executive 12-Module Quick Access Matrix */}
      <motion.div variants={itemVariants} className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F5C542]" />
              MSGI NEXUS Unified Ecosystem Modules
            </h3>
            <p className="text-xs text-[#A69A7D] mt-0.5">
              12 integrated autonomous institutional modules with role-aware privileges
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {modulesList.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.id}
                to={mod.path}
                className="group p-4 rounded-2xl bg-[#211C12]/80 hover:bg-[#2A2317] border border-[#F5C542]/20 hover:border-[#F5C542]/60 shadow-lg hover:shadow-[0_4px_20px_rgba(245,197,66,0.15)] transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="w-8 h-8 rounded-xl bg-black/40 border border-[#F5C542]/25 flex items-center justify-center text-[#F5C542] mb-2.5 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors truncate">
                    {mod.name}
                  </div>
                  <div className="text-[10px] text-[#A69A7D] truncate mt-0.5 leading-snug">
                    {mod.desc}
                  </div>
                </div>
                <div className="mt-3 text-[10px] font-mono text-[#F5C542] flex items-center gap-1 opacity-80 group-hover:opacity-100">
                  <span>Enter</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};
