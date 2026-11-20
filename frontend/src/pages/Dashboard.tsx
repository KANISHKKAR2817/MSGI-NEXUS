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
  Check
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [careerTwin, setCareerTwin] = useState<any>(null);
  const [alumniRecs, setAlumniRecs] = useState<any[]>([]);

  useEffect(() => {
    api.getInstitutionalAnalytics().then(setStats).catch(() => {});
    api.getCareerTwin().then(setCareerTwin).catch(() => {});
    api.getAlumniRecommendations().then(setAlumniRecs).catch(() => {});
  }, [user]);

  // Framer Motion Animation Variants (Fast & Subtle)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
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
  const SparklineWave = () => (
    <svg className="w-24 h-7 text-[#F5C542]" viewBox="0 0 100 30" fill="none" stroke="currentColor">
      <path
        d="M0 24 Q 15 28 30 18 T 60 12 T 85 8 T 100 4"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="opacity-90"
      />
      <circle cx="100" cy="4" r="2.5" fill="#F5C542" />
    </svg>
  );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* 1. Hero Welcome Card with Gold Grid Background */}
      <motion.div
        variants={itemVariants}
        className="rounded-3xl p-7 relative overflow-hidden bg-[#261E13]/90 border border-[#F5C542]/30 shadow-2xl backdrop-blur-2xl"
      >
        {/* Top-Right Golden Grid Mesh */}
        <div className="absolute right-0 top-0 bottom-0 w-80 gold-grid-bg opacity-35 pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/35 shadow-[0_0_12px_rgba(245,197,66,0.15)]">
              {(user?.role || 'student').toUpperCase()} WORKSPACE
            </span>
            <span className="text-xs text-[#A69A7D] font-mono">
              Institutional ID: {user?.id?.slice(0, 8) || '86d8340a'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
            Welcome back, <span className="text-[#F5C542]">{user?.full_name || 'Aryan Sen'}</span>
          </h1>

          <p className="text-sm text-[#C8BDA6] leading-relaxed font-normal">
            {user?.role === 'student' &&
              "Your Career Twin is synchronized for your goal of becoming an AI Research Engineer in Tokyo. 3 verified alumni mentors are currently active."}
            {user?.role === 'alumni' &&
              "You are leading the Tokyo Innovation Chapter. 2 student mentees are awaiting review on their technical portfolios."}
            {user?.role === 'faculty' &&
              "Neural Systems Lab has 2 active research projects and 48 verified alumni collaborators across Sony AI and Google DeepMind."}
          </p>

          <div className="flex flex-wrap gap-3.5 pt-2">
            {/* Primary CTA */}
            <Link
              to="/intelligence"
              className="px-5 py-2.5 rounded-2xl bg-[#F5C542] text-[#16120B] font-bold text-xs shadow-[0_0_24px_rgba(245,197,66,0.3)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-[#16120B]" />
              Launch Agentic AI Command Centre
            </Link>

            {/* Secondary CTA */}
            <Link
              to="/radar"
              className="px-5 py-2.5 rounded-2xl bg-black/40 border border-[#F5C542]/40 text-[#F5C542] hover:bg-[#F5C542]/10 hover:border-[#F5C542]/70 active:scale-[0.98] text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer"
            >
              <Radar className="w-4 h-4 text-[#F5C542]" />
              View Opportunity Radar
            </Link>
          </div>
        </div>
      </motion.div>

      {/* 2. 4 KPI Metric Cards in a row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Verified Alumni */}
        <div className="rounded-2xl p-5 bg-[#261E13]/85 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/50 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">Verified Alumni</span>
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
                <span>→ Across 32 countries</span>
              </div>
            </div>
            <SparklineWave />
          </div>
        </div>

        {/* Metric 2: Career Placement */}
        <div className="rounded-2xl p-5 bg-[#261E13]/85 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/50 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">Career Placement</span>
            <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/25 text-[#F5C542]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
                {stats?.metrics?.placement_rate_percent || 94.6}%
              </div>
              <div className="text-[11px] text-[#A69A7D] mt-1.5">
                Verified institutional cohort
              </div>
            </div>
            <SparklineWave />
          </div>
        </div>

        {/* Metric 3: Career Twin Readiness */}
        <div className="rounded-2xl p-5 bg-[#261E13]/85 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/50 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">Career Twin Readiness</span>
            <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/25 text-[#F5C542]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
                {careerTwin?.readiness_score || 82}%
              </div>
              <div className="text-[11px] text-[#F5C542] font-medium mt-1.5 truncate">
                Target: AI Engineer (Tokyo)
              </div>
            </div>
            <SparklineWave />
          </div>
        </div>

        {/* Metric 4: AI Orchestrator */}
        <div className="rounded-2xl p-5 bg-[#261E13]/85 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/50 transition-all">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-3">
            <span className="font-semibold text-[#F4E9CF]">AI Orchestrator</span>
            <div className="p-2 rounded-xl bg-black/40 border border-emerald-500/30 text-emerald-400">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-[#F4E9CF] tracking-tight">
              12 Agents Active
            </div>
            <div className="text-[11px] text-emerald-400 font-medium mt-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Stateful & Gated
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. Bottom Row: 2-Column Layout */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols, ~60%): Career Twin Pathway */}
        <div className="lg:col-span-7 rounded-3xl p-6 bg-[#261E13]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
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
            {/* Milestone 1 */}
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

            {/* Milestone 2 */}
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

            {/* Milestone 3 */}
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

        {/* Right Column (5 cols, ~40%): Recommended Mentors */}
        <div className="lg:col-span-5 rounded-3xl p-6 bg-[#261E13]/90 border border-[#F5C542]/30 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Users className="w-4 h-4 text-[#F5C542]" />
              Recommended Mentors
            </h3>
            <Link to="/mentorship" className="text-xs text-[#F5C542] hover:underline font-semibold transition-colors">
              Explore All
            </Link>
          </div>

          <div className="space-y-3 pt-1">
            {/* Mentor 1 */}
            <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center gap-3.5 hover:border-[#F5C542]/40 transition-all">
              <div className="relative shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
                  alt="Kenji Sato"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F5C542]/60"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#F4E9CF] truncate">Kenji Sato</span>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#F5C542] text-[#16120B] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>
                <div className="text-[11px] text-[#C8BDA6] truncate">Senior AI Research Engineer a...</div>
                <div className="text-[10px] text-[#A69A7D] font-mono mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#F5C542]" /> Tokyo, Japan
                </div>
              </div>
            </div>

            {/* Mentor 2 */}
            <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center gap-3.5 hover:border-[#F5C542]/40 transition-all">
              <div className="relative shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100"
                  alt="Dr. Maya Lin"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F5C542]/60"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#F4E9CF] truncate">Dr. Maya Lin</span>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#F5C542] text-[#16120B] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>
                <div className="text-[11px] text-[#C8BDA6] truncate">Staff Research Scientist at Go...</div>
                <div className="text-[10px] text-[#A69A7D] font-mono mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#F5C542]" /> London, Kingdom
                </div>
              </div>
            </div>

            {/* Mentor 3 */}
            <div className="rounded-2xl p-3.5 bg-black/35 border border-[#F5C542]/15 flex items-center gap-3.5 hover:border-[#F5C542]/40 transition-all">
              <div className="relative shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
                  alt="Akira Tanaka"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F5C542]/60"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#F4E9CF] truncate">Akira Tanaka</span>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#F5C542] text-[#16120B] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>
                <div className="text-[11px] text-[#C8BDA6] truncate">Founder & Chief Scientist at G...</div>
                <div className="text-[10px] text-[#A69A7D] font-mono mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#F5C542]" /> St Francisco, US
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
