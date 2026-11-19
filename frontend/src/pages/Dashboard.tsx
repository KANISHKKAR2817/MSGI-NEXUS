import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Compass,
  Radar,
  Users,
  Briefcase,
  GraduationCap,
  Calendar,
  Building2,
  TrendingUp,
  Award,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  HeartHandshake,
  Lightbulb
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

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-navy-950 border border-gold-500/30 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 w-96 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold-500/15 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/40">
              {user?.role.toUpperCase()} WORKSPACE
            </span>
            <span className="text-xs text-slate-400">Institutional ID: {user?.id.slice(0, 8)}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold">
            Welcome back, <span className="gold-gradient-text">{user?.full_name}</span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {user?.role === 'student' &&
              "Your Career Twin is synchronized for your goal of becoming an AI Research Engineer in Tokyo. 3 alumni mentors are available."}
            {user?.role === 'alumni' &&
              "You are leading the Tokyo Innovation Chapter. 2 student mentees are awaiting feedback on their technical portfolios."}
            {user?.role === 'faculty' &&
              "Neural Systems Lab has 2 active research projects and 48 verified alumni collaborators across Sony AI and Google DeepMind."}
            {user?.role === 'recruiter' &&
              "Rakuten Symphony talent portal active. 18 verified MSGI engineering candidates match your AI cloud job requisition."}
            {user?.role === 'admin' &&
              "MSGI Institutional Ecosystem is operating at 94.6% placement rate with all 12 autonomous AI agents active."}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/intelligence"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-bold text-xs hover:brightness-110 transition-all flex items-center gap-2 shadow-md"
            >
              <Cpu className="w-4 h-4" />
              Launch Agentic AI Command Centre
            </Link>
            <Link
              to="/radar"
              className="px-4 py-2 rounded-xl bg-navy-900/90 border border-gold-500/30 text-gold-300 font-semibold text-xs hover:border-gold-500 hover:text-white transition-all flex items-center gap-2"
            >
              <Radar className="w-4 h-4" />
              View Opportunity Radar
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>Verified Alumni</span>
            <Users className="w-4 h-4 text-navy-700" />
          </div>
          <div className="text-2xl font-bold text-navy-950">{stats?.metrics?.verified_alumni_network?.toLocaleString() || '14,250'}</div>
          <div className="text-[11px] text-emerald-600 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Across 32 countries
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>Career Placement</span>
            <TrendingUp className="w-4 h-4 text-gold-600" />
          </div>
          <div className="text-2xl font-bold text-navy-950">{stats?.metrics?.placement_rate_percent || 94.6}%</div>
          <div className="text-[11px] text-slate-500 mt-1">Verified institutional cohort</div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>Career Twin Readiness</span>
            <Compass className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-navy-950">{careerTwin?.readiness_score || 82}%</div>
          <div className="text-[11px] text-blue-600 font-medium mt-1">Target: AI Engineer (Tokyo)</div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>AI Orchestrator</span>
            <Cpu className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-navy-950">12 Agents Active</div>
          <div className="text-[11px] text-emerald-600 font-medium mt-1">Stateful & Permission Gated</div>
        </div>
      </div>

      {/* Role-Specific Content Grids */}
      {user?.role === 'student' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Career Twin Milestone Widget */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-gold-600" />
                  Career Twin: Tokyo AI Engineering Pathway
                </h3>
                <p className="text-xs text-slate-500">Autonomous Roadmap & Skill Gap Progress</p>
              </div>
              <Link to="/career-twin" className="text-xs text-gold-600 hover:text-gold-700 font-semibold flex items-center gap-1">
                Open Twin Studio <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {careerTwin?.roadmap?.map((step: any, idx: number) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-100 bg-slate-50/70 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-navy-900">{step.title}</span>
                    <span className="text-[11px] font-bold text-gold-700">{step.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-gold-500 to-navy-800 h-full rounded-full transition-all duration-500"
                      style={{ width: `${step.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Alumni Mentors */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
                <Users className="w-4 h-4 text-navy-800" />
                Recommended Mentors
              </h3>
              <Link to="/mentorship" className="text-xs text-gold-600 font-semibold">
                Explore All
              </Link>
            </div>

            <div className="space-y-3">
              {alumniRecs.slice(0, 3).map((a: any, idx: number) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-100 bg-slate-50 flex items-start gap-3">
                  <img
                    src={a.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                    alt={a.full_name}
                    className="w-10 h-10 rounded-full object-cover border border-gold-500/30 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-navy-950 truncate">{a.full_name}</div>
                    <div className="text-[11px] text-slate-500 truncate">{a.designation} at {a.company}</div>
                    <div className="text-[10px] text-gold-600 font-medium mt-0.5">{a.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Featured Career Opportunities */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-navy-800" />
              Verified Institutional Opportunities
            </h3>
            <p className="text-xs text-slate-500">Curated from institutional corporate partners and alumni employers</p>
          </div>
          <Link to="/career" className="text-xs text-gold-600 font-semibold flex items-center gap-1">
            Browse All ({jobs.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.slice(0, 2).map((job) => (
            <div key={job.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:border-gold-500/40 transition-all space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-navy-950">{job.title}</h4>
                  <p className="text-[11px] text-slate-600 font-medium">{job.company} • {job.location}</p>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-navy-100 text-navy-800">
                  {job.work_type}
                </span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2">{job.description}</p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="font-semibold text-gold-700">{job.salary_range}</span>
                <Link to="/career" className="text-xs text-navy-800 hover:text-gold-600 font-bold">
                  View & Apply →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
