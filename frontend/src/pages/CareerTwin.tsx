import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CareerTwinData } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  Compass,
  CheckCircle2,
  Clock,
  Target,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Download,
  ShieldCheck,
  Cpu
} from 'lucide-react';

export const CareerTwin: React.FC = () => {
  const { user } = useAuth();
  const [twin, setTwin] = useState<CareerTwinData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTwin = () => {
    setIsLoading(true);
    api.getCareerTwin().then(res => {
      setTwin(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchTwin();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
              Signature Innovation C
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              Career Twin Studio: User-Controlled Career Intelligence
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Opt-in lifelong career intelligence simulation. Evaluates skill gaps, aligns verified alumni mentors, and builds actionable roadmaps.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchTwin}
            className="px-3.5 py-2 rounded-xl glass-inner text-slate-200 hover:text-white font-semibold text-xs border border-white/[0.08] hover:border-amber-400/30 transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Synchronize Profile
          </button>
          <button
            onClick={() => alert("Exporting Career Twin Dossier (PDF/JSON)...")}
            className="px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-400/20 transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export Dossier
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading Career Twin...</div>
      ) : twin ? (
        <div className="space-y-6">
          {/* Overview Hero */}
          <div className="glass-card-elevated rounded-2xl p-6 text-white space-y-4 md:space-y-0 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                Autonomous Simulator Active
              </span>
              <h2 className="text-xl font-display font-bold text-white">
                Target Role: <span className="gold-gradient-text">{twin.target_role}</span>
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Target Geography: <strong className="text-white">{twin.target_country}</strong> • Primary Focus: Physical Intelligence & Multi-Agent Robotics.
                Your institutional Career Twin simulates candidate competitiveness against verified alumni hired at Sony AI and Rakuten.
              </p>
            </div>

            {/* Dial Score */}
            <div className="glass-panel border-amber-400/30 rounded-2xl p-5 text-center min-w-[200px] shadow-lg shadow-amber-400/5">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Candidate Readiness</div>
              <div className="text-4xl font-extrabold text-amber-300 my-1">{twin.readiness_score}%</div>
              <div className="text-[11px] text-emerald-400 font-semibold flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Tokyo Tier-1 Ready
              </div>
            </div>
          </div>

          {/* Skill Gap Analysis Radar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Demonstrated Core Competencies ({twin.skills_possessed.length})
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">Verified via Projects</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {twin.skills_possessed.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-amber-400" />
                  Identified Skill Gaps for Tokyo AI Roles ({twin.skills_missing.length})
                </h3>
                <span className="text-[10px] text-amber-300 font-semibold">Priority Action</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {twin.skills_missing.map((gap, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-400/10 text-amber-300 border border-amber-400/25">
                    {gap}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Personalized Milestones Roadmap */}
          <div className="glass-panel p-6 rounded-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  Personalized Tokyo Career Roadmap
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Autonomous multi-phase progression tracked with verified alumni mentors</p>
              </div>
            </div>

            <div className="space-y-4">
              {twin.roadmap.map((step, idx) => (
                <div key={idx} className="glass-inner p-4.5 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-amber-300">{step.phase}: </span>
                      <span className="font-medium text-slate-200">{step.title}</span>
                    </div>
                    <span className="font-bold text-amber-400 font-mono">{step.progress}% Completed</span>
                  </div>
                  <div className="w-full bg-white/[0.08] rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-amber-400 via-amber-300 to-sky-400 h-full rounded-full transition-all duration-500 shadow-sm shadow-amber-400/30"
                      style={{ width: `${step.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
