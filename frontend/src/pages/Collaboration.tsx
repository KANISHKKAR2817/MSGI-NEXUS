import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ProjectItem } from '../types';
import {
  Lightbulb,
  Github,
  Users,
  CheckCircle2,
  Send,
  Plus,
  Code
} from 'lucide-react';

export const Collaboration: React.FC = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [joinMsg, setJoinMsg] = useState<string | null>(null);

  const fetchProjects = () => {
    setIsLoading(true);
    api.getProjects().then(res => {
      setProjects(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleJoin = async (projectId: string) => {
    try {
      const res = await api.joinProject(projectId);
      setJoinMsg(res.message);
      fetchProjects();
      setTimeout(() => setJoinMsg(null), 2500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 07
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Innovation Hub & Research Collaboration
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Interdisciplinary faculty-student labs, cross-batch open source initiatives, and venture prototyping.
        </p>
      </div>

      {/* Role-Specific Purpose Banner */}
      <div className={`p-4 rounded-2xl border text-xs leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
        user?.role === 'faculty'
          ? 'bg-[#F5C542]/10 border-[#F5C542]/30 text-[#F4E9CF]'
          : user?.role === 'alumni'
            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#F4E9CF]'
            : 'bg-sky-500/10 border-sky-500/30 text-[#F4E9CF]'
      }`}>
        <div className="flex items-center gap-2.5">
          <Lightbulb className={`w-4 h-4 shrink-0 ${
            user?.role === 'faculty' ? 'text-[#F5C542]' : user?.role === 'alumni' ? 'text-emerald-400' : 'text-sky-400'
          }`} />
          <span>
            {user?.role === 'faculty' ? (
              <>
                <strong className="text-[#F5C542]">Faculty Project Review Board:</strong> Review and endorse student research proposals, assign departmental academic guides, and track IEEE/Scopus publication pipelines.
              </>
            ) : user?.role === 'alumni' ? (
              <>
                <strong className="text-emerald-400">Alumni Innovation Advisory:</strong> Review student capstone projects, provide technical mentorship, and sponsor student innovation research funds.
              </>
            ) : (
              <>
                <strong className="text-sky-400">Student Innovation Track:</strong> Submit novel project proposals, pitch for seed grants from the IIET Incubation Center, and collaborate with peers across departments.
              </>
            )}
          </span>
        </div>
        <button
          onClick={() => alert(user?.role === 'faculty' ? 'Opening Faculty Capstone Review Queue.' : user?.role === 'alumni' ? 'Opening Alumni Project Sponsorship Desk.' : 'Opening Capstone Project Submission Form.')}
          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 transition-all cursor-pointer ${
            user?.role === 'faculty'
              ? 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/40 hover:bg-[#F5C542]/30'
              : user?.role === 'alumni'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-sky-500/20 text-sky-300 border border-sky-500/40 hover:bg-sky-500/30'
          }`}
        >
          {user?.role === 'faculty' ? 'Review Projects' : user?.role === 'alumni' ? 'Sponsor Project' : 'Submit Project'}
        </button>
      </div>

      {joinMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {joinMsg}
        </div>
      )}

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading innovation projects...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <div key={proj.id} className="glass-panel rounded-2xl p-6 hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between space-y-4 group">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-amber-300">{proj.department}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold uppercase text-[10px] border border-emerald-500/20">
                    {proj.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">{proj.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{proj.abstract}</p>
                <div className="text-xs text-slate-400 pt-1">
                  Project Lead: <strong className="text-white">{proj.lead_name}</strong>
                </div>
              </div>

              <div className="space-y-3.5 pt-2 border-t border-white/[0.06]">
                <div className="flex flex-wrap gap-1.5">
                  {proj.required_skills.map((skill, idx) => (
                    <span key={idx} className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] text-slate-300 border border-white/[0.06]">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" /> {proj.collaborators_count} Active Collaborators
                  </span>
                  <button
                    onClick={() => handleJoin(proj.id)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all"
                  >
                    Request to Join Team
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
