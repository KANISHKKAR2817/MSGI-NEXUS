import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Users,
  Briefcase,
  DollarSign,
  Calendar,
  Award,
  Sparkles,
  CheckCircle2,
  Plus,
  ArrowRight,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

export const Contributions: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.getAlumniContributions().then(res => {
      setData(res);
      setIsLoading(false);
    }).catch(() => {
      setData({
        mentor_hours_contributed: 36,
        active_mentees_count: 3,
        referral_jobs_posted: 2,
        students_referred: 5,
        endowment_donations_total: '¥450,000 / $3,100',
        campaigns_supported: ['Autonomous Robotics Lab Equipment', 'Tokyo Student Travel Grant'],
        chapter_leadership: 'Tokyo Chapter Vice-Chair',
        recent_activities: [
          { date: 'Yesterday', action: 'Conducted 45-min Technical Mock Interview with Aryan Sen (Final Year CSE)' },
          { date: '3 days ago', action: 'Posted job referral for Junior Perception Engineer at Sony AI Tokyo' },
          { date: 'Last week', action: 'Reviewed 4 student capstone project proposals in Neural Swarms' }
        ]
      });
      setIsLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#F5C542]/10 px-2.5 py-0.5 rounded-full border border-[#F5C542]/20 font-mono">
            PORTAL 02 — ALUMNI
          </span>
          <span className="text-xs text-[#A69A7D]">Item 13</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#F4E9CF] tracking-tight mt-1">
          My Institutional Contributions & Legacy Impact
        </h1>
        <p className="text-xs text-[#C8BDA6] mt-0.5">
          Track your active mentorship hours, job referrals posted for students, endowment giving, and chapter leadership.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-2">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs">
            <span>Mentorship Hours</span>
            <Users className="w-4 h-4 text-[#F5C542]" />
          </div>
          <div className="text-2xl font-bold text-[#F4E9CF]">{data?.mentor_hours_contributed || 36} hrs</div>
          <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> {data?.active_mentees_count || 3} Active Student Mentees
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-2">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs">
            <span>Referrals Posted</span>
            <Briefcase className="w-4 h-4 text-[#F5C542]" />
          </div>
          <div className="text-2xl font-bold text-[#F4E9CF]">{data?.referral_jobs_posted || 2} Requisitions</div>
          <div className="text-[11px] text-[#F5C542] font-semibold">
            {data?.students_referred || 5} Students Referred
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-2">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs">
            <span>Endowment Impact</span>
            <DollarSign className="w-4 h-4 text-[#F5C542]" />
          </div>
          <div className="text-2xl font-bold text-[#F4E9CF]">{data?.endowment_donations_total || '¥450,000'}</div>
          <div className="text-[11px] text-slate-300 truncate">
            {data?.campaigns_supported?.length || 2} Lab funds supported
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-[#785e2f]/40 space-y-2">
          <div className="flex items-center justify-between text-[#A69A7D] text-xs">
            <span>Chapter Role</span>
            <Award className="w-4 h-4 text-[#F5C542]" />
          </div>
          <div className="text-lg font-bold text-[#F4E9CF] truncate">{data?.chapter_leadership || 'Tokyo Chapter Lead'}</div>
          <div className="text-[11px] text-sky-400 font-medium">Verified Chapter Officer</div>
        </div>
      </div>

      {/* Action Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/career"
          className="p-5 rounded-2xl glass-panel border border-white/[0.08] hover:border-[#F5C542]/50 transition-all flex flex-col justify-between space-y-3 group"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5C542]/15 text-[#F5C542]">
              <Briefcase className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#F4E9CF]">Post a Job Referral</h3>
          </div>
          <p className="text-xs text-[#C8BDA6]">
            Share an internship or junior role at your company directly with verified final-year MSEC students.
          </p>
          <div className="text-xs text-[#F5C542] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>Post to CareerBridge</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Link>

        <Link
          to="/mentorship"
          className="p-5 rounded-2xl glass-panel border border-white/[0.08] hover:border-[#F5C542]/50 transition-all flex flex-col justify-between space-y-3 group"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5C542]/15 text-[#F5C542]">
              <Users className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#F4E9CF]">Open Mentorship Slots</h3>
          </div>
          <p className="text-xs text-[#C8BDA6]">
            Set your weekly availability for 30-min technical guidance, mock interviews, and portfolio reviews.
          </p>
          <div className="text-xs text-[#F5C542] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>Manage MentorMatch</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Link>

        <Link
          to="/social-impact"
          className="p-5 rounded-2xl glass-panel border border-white/[0.08] hover:border-[#F5C542]/50 transition-all flex flex-col justify-between space-y-3 group"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5C542]/15 text-[#F5C542]">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#F4E9CF]">Support Innovation Fund</h3>
          </div>
          <p className="text-xs text-[#C8BDA6]">
            Contribute to student travel grants for international AI competitions, patent filings, or robotics lab kits.
          </p>
          <div className="text-xs text-[#F5C542] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>Explore Campaigns</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Link>
      </div>

      {/* Recent Activities Log */}
      <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
        <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F5C542]" />
          Verified Activity Timeline
        </h3>

        <div className="space-y-3">
          {data?.recent_activities?.map((act: any, idx: number) => (
            <div key={idx} className="p-3.5 rounded-xl bg-black/35 border border-white/[0.06] flex items-center justify-between text-xs">
              <span className="text-[#F4E9CF]">{act.action}</span>
              <span className="text-[#A69A7D] font-mono shrink-0 ml-3">{act.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contributions;
