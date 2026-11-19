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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
              Signature Innovation C
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
              Career Twin Studio: User-Controlled Career Intelligence
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Opt-in lifelong career intelligence simulation. Evaluates skill gaps, aligns verified alumni mentors, and builds actionable roadmaps.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchTwin}
            className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs hover:bg-slate-200 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Synchronize Profile
          </button>
          <button
            onClick={() => alert("Exporting Career Twin Dossier (PDF/JSON)...")}
            className="px-3.5 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export Dossier
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading Career Twin...</div>
      ) : twin ? (
        <div className="space-y-6">
          {/* Overview Hero */}
          <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 rounded-2xl border border-gold-500/30 p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-gold-500/20 text-gold-400 border border-gold-500/40">
                Autonomous Simulator Active
              </span>
              <h2 className="text-xl font-display font-bold">
                Target Role: <span className="gold-gradient-text">{twin.target_role}</span>
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Target Geography: <strong>{twin.target_country}</strong> • Primary Focus: Physical Intelligence & Multi-Agent Robotics.
                Your institutional Career Twin simulates candidate competitiveness against verified alumni hired at Sony AI and Rakuten.
              </p>
            </div>

            {/* Dial Score */}
            <div className="bg-navy-900/90 border border-gold-500/40 rounded-2xl p-5 text-center min-w-[180px] shadow-lg">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Candidate Readiness</div>
              <div className="text-4xl font-extrabold text-gold-400 my-1">{twin.readiness_score}%</div>
              <div className="text-[11px] text-emerald-400 font-semibold flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Tokyo Tier-1 Ready
              </div>
            </div>
          </div>

          {/* Skill Gap Analysis Radar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Demonstrated Core Competencies ({twin.skills_possessed.length})
                </h3>
                <span className="text-[10px] text-slate-400">Verified via Projects</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {twin.skills_possessed.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
                  <Target className="w-4 h-4 text-amber-600" />
                  Identified Skill Gaps for Tokyo AI Roles ({twin.skills_missing.length})
                </h3>
                <span className="text-[10px] text-amber-600 font-semibold">Priority Action</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {twin.skills_missing.map((gap, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                    {gap}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Personalized Milestones Roadmap */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-gold-600" />
                  Personalized Tokyo Career Roadmap
                </h3>
                <p className="text-xs text-slate-500">Autonomous multi-phase progression tracked with verified alumni mentors</p>
              </div>
            </div>

            <div className="space-y-4">
              {twin.roadmap.map((step, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-navy-950">{step.phase}: </span>
                      <span className="font-medium text-slate-700">{step.title}</span>
                    </div>
                    <span className="font-bold text-gold-700">{step.progress}% Completed</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-gold-500 to-navy-800 h-full rounded-full transition-all duration-500"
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
