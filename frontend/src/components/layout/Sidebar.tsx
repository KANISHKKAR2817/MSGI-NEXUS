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
  Bell,
  User,
  Award,
  BarChart3,
  ShieldAlert,
  LayoutDashboard,
  ShieldCheck
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const role = (user?.role || 'student').toLowerCase();

  // Portal definitions matching Section 2 of MSGI NEXUS Architecture with badge counts
  const studentNav = [
    { num: '01', name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { num: '02', name: 'Alumni Network', path: '/network', icon: Users, badge: 60 },
    { num: '03', name: 'Global Connect', path: '/global-connect', icon: Globe },
    { num: '04', name: 'CareerBridge', path: '/career', icon: Briefcase, badge: 0 },
    { num: '05', name: 'MentorMatch', path: '/mentorship', icon: UserCheck },
    { num: '06', name: 'MSGI Intelligence', path: '/intelligence', icon: Cpu, badge: 19 },
    { num: '07', name: 'Events & Reunions', path: '/events', icon: Calendar },
    { num: '08', name: 'Innovation Hub', path: '/collaboration', icon: Lightbulb, badge: 69 },
    { num: '09', name: 'Startup Ecosystem', path: '/startups', icon: Rocket },
    { num: '10', name: 'Learning Academy', path: '/learning', icon: GraduationCap },
    { num: '11', name: 'Communities', path: '/communities', icon: MessageSquare },
    { num: '12', name: 'Social Impact', path: '/social-impact', icon: HeartHandshake },
    { num: '13', name: 'My Career Twin', path: '/career-twin', icon: Compass },
    { num: '14', name: 'Opportunity Radar', path: '/radar', icon: Radar },
    { num: '15', name: 'Notifications', path: '/notifications', icon: Bell },
    { num: '16', name: 'My Profile', path: '/profile', icon: User },
  ];

  const alumniNav = [
    { num: '01', name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { num: '02', name: 'Alumni Network', path: '/network', icon: Users, badge: 60 },
    { num: '03', name: 'Global Connect', path: '/global-connect', icon: Globe },
    { num: '04', name: 'CareerBridge', path: '/career', icon: Briefcase, badge: 0 },
    { num: '05', name: 'MentorMatch', path: '/mentorship', icon: UserCheck },
    { num: '06', name: 'MSGI Intelligence', path: '/intelligence', icon: Cpu, badge: 19 },
    { num: '07', name: 'Events & Reunions', path: '/events', icon: Calendar },
    { num: '08', name: 'Innovation Hub', path: '/collaboration', icon: Lightbulb, badge: 69 },
    { num: '09', name: 'Startup Ecosystem', path: '/startups', icon: Rocket },
    { num: '10', name: 'Learning Academy', path: '/learning', icon: GraduationCap },
    { num: '11', name: 'Communities', path: '/communities', icon: MessageSquare },
    { num: '12', name: 'Social Impact', path: '/social-impact', icon: HeartHandshake },
    { num: '13', name: 'My Contributions', path: '/contributions', icon: Award },
    { num: '14', name: 'Notifications', path: '/notifications', icon: Bell },
    { num: '15', name: 'My Profile', path: '/profile', icon: User },
  ];

  const facultyNav = [
    { num: '01', name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { num: '02', name: 'Alumni Network', path: '/network', icon: Users, badge: 60 },
    { num: '03', name: 'Global Connect', path: '/global-connect', icon: Globe },
    { num: '04', name: 'CareerBridge', path: '/career', icon: Briefcase, badge: 0 },
    { num: '05', name: 'MentorMatch', path: '/mentorship', icon: UserCheck },
    { num: '06', name: 'MSGI Intelligence', path: '/intelligence', icon: Cpu, badge: 19 },
    { num: '07', name: 'Events Management', path: '/events', icon: Calendar },
    { num: '08', name: 'Innovation Hub', path: '/collaboration', icon: Lightbulb, badge: 69 },
    { num: '09', name: 'Startup Ecosystem', path: '/startups', icon: Rocket },
    { num: '10', name: 'Learning Academy', path: '/learning', icon: GraduationCap },
    { num: '11', name: 'Communities', path: '/communities', icon: MessageSquare },
    { num: '12', name: 'Social Impact', path: '/social-impact', icon: HeartHandshake },
    { num: '13', name: 'Institutional Intelligence', path: '/institution', icon: Building2 },
    { num: '14', name: 'Department Analytics', path: '/institution/department', icon: BarChart3 },
    { num: '15', name: 'Notifications', path: '/notifications', icon: Bell },
    { num: '16', name: 'My Profile', path: '/profile', icon: User },
  ];

  const getPortalInfo = () => {
    switch (role) {
      case 'student':
        return {
          portalBadge: 'PORTAL 01 — STUDENT',
          purpose: 'Discover, Learn, Connect & Grow',
          items: studentNav,
        };
      case 'alumni':
        return {
          portalBadge: 'PORTAL 02 — ALUMNI',
          purpose: 'Network, Mentor, Collaborate & Contribute',
          items: alumniNav,
        };
      case 'faculty':
      default:
        return {
          portalBadge: 'PORTAL 03 — FACULTY',
          purpose: 'Teach, Guide, Research & Collaborate',
          items: facultyNav,
        };
    }
  };

  const portal = getPortalInfo();

  return (
    <aside className="w-64 bg-[#1B160E]/80 backdrop-blur-2xl border-r border-[#F5C542]/20 text-[#C8BDA6] flex flex-col shrink-0 min-h-[calc(100vh-5rem)]">
      {/* Active Portal Header Card */}
      <div className="p-3 border-b border-[#F5C542]/15">
        <div className="p-3 rounded-2xl bg-[#261E13]/90 border border-[#F5C542]/30 shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] uppercase font-mono font-bold tracking-widest text-[#F5C542]">
              {portal.portalBadge}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse shadow-[0_0_8px_#F5C542]"></span>
          </div>
          <div className="text-xs font-semibold text-[#F4E9CF] truncate">
            {portal.purpose}
          </div>
          <div className="text-[10px] text-[#A69A7D] font-mono truncate">
            {user?.full_name || 'Aryan Sen'} • {user?.department || 'Computer Science & Engineering'}
          </div>
        </div>
      </div>

      {/* Portal Navigation Items */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1 scrollbar-thin">
        {portal.items.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center justify-between px-3 py-2 rounded-2xl text-xs font-medium transition-all ${
                isActive
                  ? 'border border-[#F5C542] bg-[#F5C542]/15 text-[#F5C542] font-semibold shadow-[0_0_15px_rgba(245,197,66,0.18)]'
                  : 'text-[#C8BDA6] hover:bg-black/30 hover:text-[#F4E9CF] border border-transparent'
              }`
            }
          >
            <div className="flex items-center gap-2.5 truncate">
              <span className="text-[9.5px] font-mono text-[#A69A7D] w-4 text-right shrink-0">
                {item.num}
              </span>
              <item.icon className="w-4 h-4 text-[#F5C542]/90 shrink-0" />
              <span className="truncate">{item.name}</span>
            </div>
            {item.badge !== undefined && (
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-[#382D19] text-[#F5C542] border border-[#F5C542]/25">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}

        {/* Faculty-Authorised Institutional Console */}
        {role === 'faculty' && (
          <div className="pt-3 mt-3 border-t border-[#F5C542]/15">
            <div className="px-2 pb-1.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#D9AA35] flex items-center justify-between">
              <span>Faculty Administration</span>
              <ShieldCheck className="w-3 h-3 text-[#F5C542]" />
            </div>
            <NavLink
              to="/institution/management"
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-2xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'border border-[#F5C542] bg-[#F5C542]/15 text-[#F5C542] shadow-[0_0_15px_rgba(245,197,66,0.18)]'
                    : 'bg-black/30 hover:bg-black/50 text-[#F4E9CF] border border-[#F5C542]/25 hover:border-[#F5C542]/50'
                }`
              }
            >
              <div className="flex items-center gap-2.5 truncate">
                <ShieldAlert className="w-4 h-4 text-[#F5C542] shrink-0" />
                <span className="truncate">Institutional Console</span>
              </div>
              <span className="text-[8.5px] font-mono uppercase bg-[#F5C542]/15 text-[#F5C542] px-1.5 py-0.2 rounded border border-[#F5C542]/30">
                Admin
              </span>
            </NavLink>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
