import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 07
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Innovation Hub & Research Collaboration
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Interdisciplinary faculty-student labs, cross-batch open source initiatives, and venture prototyping.
        </p>
      </div>

      {joinMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {joinMsg}
        </div>
      )}

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading innovation projects...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <div key={proj.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-gold-700">{proj.department}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold uppercase text-[10px] border border-emerald-200">
                    {proj.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-navy-950">{proj.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{proj.abstract}</p>
                <div className="text-xs text-slate-500 pt-1">
                  Project Lead: <strong className="text-navy-900">{proj.lead_name}</strong>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-1">
                  {proj.required_skills.map((skill, idx) => (
                    <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-navy-700" /> {proj.collaborators_count} Active Collaborators
                  </span>
                  <button
                    onClick={() => handleJoin(proj.id)}
                    className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors shadow-sm"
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
