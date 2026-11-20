import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  Globe,
  Briefcase,
  UserCheck,
  Cpu,
  Calendar,
  Lightbulb,
  Rocket,
  GraduationCap,
  MessageSquare,
  HeartHandshake,
  Building2,
  Compass,
  Radar,
  Share2,
  BookOpenCheck,
  LayoutDashboard
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  const coreModules = [
    { name: 'Alumni Network', path: '/network', icon: Users, badge: 'Mod 01' },
    { name: 'Global Connect', path: '/global-connect', icon: Globe, badge: 'Mod 02' },
    { name: 'CareerBridge', path: '/career', icon: Briefcase, badge: 'Mod 03' },
    { name: 'MentorMatch', path: '/mentorship', icon: UserCheck, badge: 'Mod 04' },
    { name: 'MSGI Intelligence', path: '/intelligence', icon: Cpu, badge: 'Agentic AI' },
    { name: 'Events & Reunions', path: '/events', icon: Calendar, badge: 'Mod 06' },
    { name: 'Innovation Hub', path: '/collaboration', icon: Lightbulb, badge: 'Mod 07' },
    { name: 'Startup Ecosystem', path: '/startups', icon: Rocket, badge: 'Mod 08' },
    { name: 'Learning Academy', path: '/learning', icon: GraduationCap, badge: 'Mod 09' },
    { name: 'Communities', path: '/communities', icon: MessageSquare, badge: 'Mod 10' },
    { name: 'Social Impact', path: '/social-impact', icon: HeartHandshake, badge: 'Mod 11' },
    { name: 'Institutional Intel', path: '/institution', icon: Building2, badge: 'Mod 12' },
  ];

  const signatureInnovations = [
    { name: 'Career Twin', path: '/career-twin', icon: Compass },
    { name: 'Opportunity Radar', path: '/radar', icon: Radar },
    { name: 'Relationship Graph', path: '/relationship-graph', icon: Share2 },
    { name: 'Institutional Memory', path: '/memory-rag', icon: BookOpenCheck },
  ];

  const getDashboardTitle = () => {
    switch (user?.role) {
      case 'student': return 'Student Workspace';
      case 'alumni': return 'Alumni Executive Hub';
      case 'faculty': return 'Faculty Portal';
      case 'recruiter': return 'Talent Headquarters';
      case 'admin': return 'Dean & Admin Console';
      default: return 'Overview Dashboard';
    }
  };

  return (
    <aside className="w-64 bg-white/[0.025] backdrop-blur-2xl border-r border-white/[0.08] text-slate-300 flex flex-col shrink-0 min-h-[calc(100vh-4rem)]">
      {/* Role Dashboard Link */}
      <div className="p-3 border-b border-white/[0.08]">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              isActive
                ? 'bg-gradient-to-r from-amber-400/20 via-amber-400/10 to-transparent text-amber-200 border-l-2 border-amber-400 shadow-[0_0_15px_rgba(212,175,55,0.12)]'
                : 'glass-inner text-slate-300 hover:text-white'
            }`
          }
        >
          <div className="p-1.5 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-400 shadow-sm shrink-0">
            <LayoutDashboard className="w-4 h-4" />
          </div>
          <div className="truncate">
            <div className="text-[10px] uppercase text-amber-400/90 tracking-wider font-bold">Active Workspace</div>
            <div className="truncate text-white font-medium">{getDashboardTitle()}</div>
          </div>
        </NavLink>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Five Signature Innovations */}
        <div>
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-amber-400/90 mb-2 flex items-center justify-between">
            <span>Signature Innovations</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_6px_#D4AF37]"></span>
          </div>
          <div className="space-y-1">
            {signatureInnovations.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400/15 to-transparent text-amber-200 font-semibold border-l-2 border-amber-400 pl-3 shadow-[0_0_12px_rgba(212,175,55,0.1)]'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`
                }
              >
                <div className="flex items-center gap-2.5 truncate">
                  <item.icon className="w-4 h-4 text-amber-400/90 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </div>
              </NavLink>
            ))}
          </div>
        </div>

        {/* The 12 Core Modules */}
        <div>
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            The Twelve Core Modules
          </div>
          <div className="space-y-1">
            {coreModules.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400/15 to-transparent text-amber-200 font-semibold border-l-2 border-amber-400 pl-3 shadow-[0_0_12px_rgba(212,175,55,0.1)]'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`
                }
              >
                <div className="flex items-center gap-2.5 truncate">
                  <item.icon className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </div>
                <span className="text-[9px] text-slate-400 bg-white/[0.04] border border-white/[0.07] px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      {/* Footer institutional stamp */}
      <div className="p-3 border-t border-white/[0.08] text-[10px] text-slate-400 text-center">
        <p className="font-semibold text-slate-300">MSGI Global Ecosystem</p>
        <p className="text-slate-500 text-[9px] mt-0.5">Verified Institutional Architecture</p>
      </div>
    </aside>
  );
};
