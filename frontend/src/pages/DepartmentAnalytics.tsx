import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Building2,
  TrendingUp,
  Award,
  Users,
  FileText,
  Lightbulb,
  CheckCircle2,
  BookOpen,
  DollarSign,
  GraduationCap,
  Globe,
  Compass
} from 'lucide-react';

export const DepartmentAnalytics: React.FC = () => {
  const { user } = useAuth();
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    api.getDepartmentAnalytics(department).then(res => {
      setData(res);
      setIsLoading(false);
    }).catch(() => {
      setIsLoading(false);
    });
  }, [department]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#F5C542]/10 px-2.5 py-0.5 rounded-full border border-[#F5C542]/20 font-mono">
              PORTAL 03 — FACULTY
            </span>
            <span className="text-xs text-[#A69A7D]">Item 14</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#F4E9CF] tracking-tight mt-1">
            Department Analytics & Curriculum Governance
          </h1>
          <p className="text-xs text-[#C8BDA6] mt-0.5">
            Department-level accreditation metrics, placement performance, student research projects, and curriculum industry alignment.
          </p>
        </div>

        {/* Department Switcher */}
        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
          className="bg-black/50 border border-[#785e2f]/70 rounded-xl px-3.5 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
        >
          <option value="Computer Science & Engineering">Computer Science & Engineering</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Artificial Intelligence & Data Science">AI & Data Science</option>
          <option value="Electronics & Communication">Electronics & Communication</option>
          <option value="Mechanical & Mechatronics">Mechanical & Mechatronics</option>
        </select>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-1">
          <div className="text-xs text-[#A69A7D]">Dept Placement Rate</div>
          <div className="text-2xl font-bold text-[#F5C542]">{data?.metrics?.placement_rate_percent || 96.4}%</div>
          <div className="text-[11px] text-emerald-400 font-semibold">Top tier across Anna University</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-1">
          <div className="text-xs text-[#A69A7D]">Average Package</div>
          <div className="text-2xl font-bold text-[#F4E9CF]">{data?.metrics?.average_salary_lpa || '14.8 LPA'}</div>
          <div className="text-[11px] text-slate-300">Highest: {data?.metrics?.highest_package || '38.5 LPA (Sony AI)'}</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-1">
          <div className="text-xs text-[#A69A7D]">Faculty-Student Ratio</div>
          <div className="text-2xl font-bold text-[#F5C542]">{data?.metrics?.faculty_to_student_ratio || '1:15'}</div>
          <div className="text-[11px] text-slate-300">{data?.metrics?.active_faculty_count || 32} Full-time Faculty</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-1">
          <div className="text-xs text-[#A69A7D]">Research Grants</div>
          <div className="text-2xl font-bold text-[#F4E9CF]">{data?.metrics?.funded_grants_value || '$1.45M'}</div>
          <div className="text-[11px] text-sky-400 font-medium">{data?.metrics?.research_publications_this_year || 28} Publications in 2026</div>
        </div>
      </div>

      {/* Curriculum-Industry Alignment */}
      <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#F5C542]" />
            Curriculum Industry Relevance Index
          </h3>
          <span className="text-xs font-mono font-bold text-[#F5C542] bg-[#F5C542]/15 px-2.5 py-0.5 rounded-full border border-[#F5C542]/30">
            {data?.curriculum_industry_alignment?.score_percent || 92.5}% Aligned
          </span>
        </div>

        <div className="space-y-2">
          <span className="text-xs text-[#A69A7D] uppercase font-bold tracking-wider block">
            Core High-Demand Industry Competencies in Department
          </span>
          <div className="flex flex-wrap gap-2">
            {data?.curriculum_industry_alignment?.top_aligned_skills?.map((sk: string, idx: number) => (
              <span key={idx} className="px-3 py-1 rounded-lg bg-black/40 border border-white/[0.10] text-[#F4E9CF] text-xs font-medium">
                {sk}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-white/[0.06]">
          <span className="text-xs text-[#A69A7D] uppercase font-bold tracking-wider block">
            AI-Recommended Curriculum Modernizations
          </span>
          <div className="space-y-2">
            {data?.curriculum_industry_alignment?.recommended_curriculum_updates?.map((up: string, idx: number) => (
              <div key={idx} className="p-3 rounded-xl bg-black/35 border border-[#F5C542]/20 text-xs text-[#F4E9CF] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                <span>{up}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two Columns: Active Student Research & Global Alumni Employers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Student Research Projects */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#F5C542]" />
            Faculty-Supervised Student Research
          </h3>

          <div className="space-y-3">
            {data?.active_student_research_projects?.map((proj: any) => (
              <div key={proj.id} className="p-3.5 rounded-xl bg-black/35 border border-white/[0.06] space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#F4E9CF]">{proj.title}</span>
                  <span className="text-[10px] text-[#F5C542] font-mono bg-[#F5C542]/10 px-2 py-0.5 rounded border border-[#F5C542]/20">
                    {proj.status}
                  </span>
                </div>
                <div className="text-[11px] text-[#A69A7D]">Student Lead: {proj.lead_student}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Alumni Placements */}
        <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#F5C542]" />
            Department Alumni in Global Companies
          </h3>

          <div className="space-y-3">
            {data?.global_alumni_by_company?.map((comp: any, idx: number) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/35 border border-white/[0.06] flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#F4E9CF]">{comp.company}</div>
                  <div className="text-[10px] text-[#A69A7D]">{comp.roles?.join(' • ')}</div>
                </div>
                <span className="font-mono font-bold text-[#F5C542] text-sm shrink-0 ml-2">
                  {comp.alumni_count} Alumni
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentAnalytics;
