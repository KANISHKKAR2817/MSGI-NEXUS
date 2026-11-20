import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Link } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import {
  Sparkles,
  Compass,
  Radar,
  Users,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  MapPin,
  ChevronRight
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [careerTwin, setCareerTwin] = useState<any>(null);
  const [alumniRecs, setAlumniRecs] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    api.getInstitutionalAnalytics().then(setStats).catch(() => {});
    api.getCareerTwin().then(setCareerTwin).catch(() => {});
    api.getAlumniRecommendations().then(setAlumniRecs).catch(() => {});
    api.getJobs().then(setJobs).catch(() => {});
  }, [user]);

  // Framer Motion Animation Variants (Fast & Subtle)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Hero Banner ("Welcome back, Aryan Sen") */}
      <motion.div
        variants={itemVariants}
        className="glass-card-elevated rounded-3xl p-6 sm:p-8 relative overflow-hidden specular-highlight"
      >
        <div className="absolute right-0 top-0 bottom-0 w-96 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400/[0.12] via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 shadow-[0_0_12px_rgba(212,175,55,0.18)]">
              {user?.role.toUpperCase()} WORKSPACE
            </span>
            <span className="text-xs text-slate-400 font-mono">Institutional ID: {user?.id.slice(0, 8)}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Welcome back, <span className="gold-gradient-text">{user?.full_name}</span>
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            {user?.role === 'student' &&
              "Your Career Twin is synchronized for your goal of becoming an AI Research Engineer in Tokyo. 3 verified alumni mentors are currently active."}
            {user?.role === 'alumni' &&
              "You are leading the Tokyo Innovation Chapter. 2 student mentees are awaiting review on their technical portfolios."}
            {user?.role === 'faculty' &&
              "Neural Systems Lab has 2 active research projects and 48 verified alumni collaborators across Sony AI and Google DeepMind."}
            {user?.role === 'recruiter' &&
              "Rakuten Symphony talent portal active. 18 verified MSGI engineering candidates match your AI cloud job requisition."}
            {user?.role === 'admin' &&
              "MSGI Institutional Ecosystem is operating at 94.6% placement rate with all 12 autonomous AI agents active."}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {/* Primary CTA */}
            <Link
              to="/intelligence"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] font-bold text-xs shadow-[0_0_24px_rgba(212,175,55,0.28)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
            >
              <Cpu className="w-4 h-4 text-[#060B18]" />
              Launch Agentic AI Command Centre
            </Link>

            {/* Secondary CTA */}
            <Link
              to="/radar"
              className="px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.14] text-slate-100 hover:bg-white/[0.12] hover:border-white/[0.24] active:scale-[0.98] text-xs font-semibold transition-all flex items-center gap-2"
            >
              <Radar className="w-4 h-4 text-amber-300" />
              View Opportunity Radar
            </Link>
          </div>
        </div>
      </motion.div>

      {/* KPI Metric Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="glass-panel rounded-2xl p-5 hover:-translate-y-0.5 hover:border-white/[0.18] transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-medium">Verified Alumni</span>
            <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/[0.08] text-amber-300 shadow-sm">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-semibold text-white tracking-tight">
              {stats?.metrics?.verified_alumni_network?.toLocaleString() || '14,250'}
            </div>
            <div className="text-[11px] text-emerald-400 font-medium mt-1.5 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Across 32 countries
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel rounded-2xl p-5 hover:-translate-y-0.5 hover:border-white/[0.18] transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-medium">Career Placement</span>
            <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/[0.08] text-amber-300 shadow-sm">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-semibold text-white tracking-tight">
              {stats?.metrics?.placement_rate_percent || 94.6}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1.5">
              Verified institutional cohort
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel rounded-2xl p-5 hover:-translate-y-0.5 hover:border-white/[0.18] transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-medium">Career Twin Readiness</span>
            <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/[0.08] text-sky-400 shadow-sm">
              <Compass className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-semibold text-white tracking-tight">
              {careerTwin?.readiness_score || 82}%
            </div>
            <div className="text-[11px] text-sky-400 font-medium mt-1.5 truncate">
              Target: AI Engineer (Tokyo)
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel rounded-2xl p-5 hover:-translate-y-0.5 hover:border-white/[0.18] transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
            <span className="font-medium">AI Orchestrator</span>
            <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/[0.08] text-emerald-400 shadow-sm">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-semibold text-white tracking-tight">
              12 Agents Active
            </div>
            <div className="text-[11px] text-emerald-400 font-medium mt-1.5 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Stateful & Gated
            </div>
          </div>
        </div>
      </motion.div>

      {/* Role-Specific Content Grids */}
      {user?.role === 'student' && (
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Career Twin Milestone Widget */}
          <div className="lg:col-span-2 glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  Career Twin: Tokyo AI Engineering Pathway
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Autonomous Roadmap & Skill Gap Progress</p>
              </div>
              <Link to="/career-twin" className="text-xs text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1 transition-colors">
                Open Twin Studio <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {careerTwin?.roadmap?.map((step: any, idx: number) => {
                const isHigh = step.progress >= 70;
                return (
                  <div key={idx} className="glass-inner rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-100">{step.title}</span>
                      <span className={`text-[11px] font-bold ${isHigh ? 'text-amber-300' : 'text-sky-300'}`}>
                        {step.progress}%
                      </span>
                    </div>
                    {/* Progress Bar Track */}
                    <div className="w-full bg-white/[0.07] rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isHigh
                            ? 'bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                            : 'bg-gradient-to-r from-sky-400 to-teal-400 shadow-[0_0_10px_rgba(56,189,248,0.4)]'
                        }`}
                        style={{ width: `${step.progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommended Alumni Mentors */}
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400" />
                Recommended Mentors
              </h3>
              <Link to="/mentorship" className="text-xs text-amber-300 hover:text-amber-200 font-semibold transition-colors">
                Explore All
              </Link>
            </div>

            <div className="space-y-2.5">
              {alumniRecs.slice(0, 3).map((a: any, idx: number) => (
                <div key={idx} className="glass-inner rounded-xl p-3.5 flex items-start gap-3 hover:border-amber-400/30 transition-all">
                  <div className="p-0.5 rounded-full ring-1 ring-amber-400/40 shadow-sm shrink-0">
                    <img
                      src={a.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                      alt={a.full_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-white truncate">{a.full_name}</div>
                    <div className="text-[11px] text-slate-300 truncate">{a.designation} at {a.company}</div>
                    <div className="text-[10px] text-amber-300/90 font-medium mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" /> {a.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Verified Institutional Opportunities */}
      <motion.div variants={itemVariants} className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-amber-400" />
              Verified Institutional Opportunities
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Curated from institutional corporate partners and alumni employers
            </p>
          </div>
          <Link to="/career" className="text-xs text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1 transition-colors">
            Browse All ({jobs.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.slice(0, 2).map((job) => (
            <div
              key={job.id}
              className="glass-inner rounded-xl p-5 hover:border-amber-400/30 transition-all space-y-3 group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-amber-200 transition-colors">
                    {job.title}
                  </h4>
                  <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                    {job.company} • {job.location}
                  </p>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-sky-400/10 text-sky-300 border border-sky-400/20">
                  {job.work_type}
                </span>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                {job.description}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
                <span className="text-amber-300 font-medium">
                  {job.salary_range}
                </span>
                <Link
                  to="/career"
                  className="text-xs text-slate-200 hover:text-amber-300 font-semibold flex items-center gap-1 transition-colors"
                >
                  View & Apply <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
