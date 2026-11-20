import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Cpu,
  Radar,
  Users,
  Globe,
  Briefcase,
  UserCheck,
  Sparkles,
  Calendar,
  Lightbulb,
  Rocket,
  MessageSquare,
  Heart,
  GraduationCap,
  FileText,
  Handshake,
  Bookmark,
  Bell,
  Award,
  Building2,
  BarChart3,
  ShieldAlert,
  ChevronDown,
  ChevronsUpDown,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  HelpCircle,
  LogOut,
  LucideIcon
} from 'lucide-react';

interface NavItem {
  id: string;
  name: string;
  path: string;
  icon: LucideIcon;
  badge?: number;
  badgeHighlight?: boolean;
  pill?: string;
}

interface NavGroup {
  id: string;
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = (user?.role || 'student').toLowerCase();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleGroup = (groupId: string) => {
    setCollapsedGroups(prev => {
      const next = new Set(prev);
      if (next.has(groupId)) {
        next.delete(groupId);
      } else {
        next.add(groupId);
      }
      return next;
    });
  };

  // 1. Student Portal Navigation Groups (Matches Screenshot 1 & 2 Exactly)
  const studentGroups: NavGroup[] = [
    {
      id: 'workspace',
      title: 'WORKSPACE',
      items: [
        { id: 'overview', name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
        { id: 'career-twin', name: 'My Career Twin', path: '/career-twin', icon: Cpu },
        { id: 'opportunity-radar', name: 'Opportunity Radar', path: '/radar', icon: Radar },
      ],
    },
    {
      id: 'discover',
      title: 'DISCOVER',
      items: [
        { id: 'alumni-network', name: 'Alumni Network', path: '/network', icon: Users },
        { id: 'global-connect', name: 'Global Connect', path: '/global-connect', icon: Globe },
        { id: 'career-bridge', name: 'CareerBridge', path: '/career', icon: Briefcase },
        { id: 'mentor-match', name: 'MentorMatch', path: '/mentorship', icon: UserCheck },
      ],
    },
    {
      id: 'intelligence',
      title: 'INTELLIGENCE',
      items: [
        { id: 'msgi-intelligence', name: 'MSGI Intelligence', path: '/intelligence', icon: Sparkles, pill: 'AI' },
      ],
    },
    {
      id: 'engage',
      title: 'ENGAGE',
      items: [
        { id: 'events-reunions', name: 'Events & Reunions', path: '/events', icon: Calendar },
        { id: 'innovation-hub', name: 'Innovation Hub', path: '/collaboration', icon: Lightbulb },
        { id: 'startup-ecosystem', name: 'Startup Ecosystem', path: '/startups', icon: Rocket },
        { id: 'communities', name: 'Communities', path: '/communities', icon: MessageSquare },
        { id: 'social-impact', name: 'Social Impact', path: '/social-impact', icon: Heart },
      ],
    },
    {
      id: 'learning',
      title: 'LEARNING',
      items: [
        { id: 'learning-academy', name: 'Learning Academy', path: '/learning', icon: GraduationCap },
      ],
    },
    {
      id: 'personal',
      title: 'PERSONAL',
      items: [
        { id: 'my-applications', name: 'My Applications', path: '/career', icon: FileText, badge: 2 },
        { id: 'my-mentorships', name: 'My Mentorships', path: '/mentorship', icon: Handshake, badge: 2 },
        { id: 'saved-opportunities', name: 'Saved Opportunities', path: '/career', icon: Bookmark, badge: 2 },
        { id: 'notifications', name: 'Notifications', path: '/notifications', icon: Bell, badge: 3, badgeHighlight: true },
      ],
    },
  ];

  // 2. Alumni Portal Navigation Groups
  const alumniGroups: NavGroup[] = [
    {
      id: 'workspace',
      title: 'WORKSPACE',
      items: [
        { id: 'overview', name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      id: 'discover',
      title: 'DISCOVER',
      items: [
        { id: 'alumni-network', name: 'Alumni Network', path: '/network', icon: Users },
        { id: 'global-connect', name: 'Global Connect', path: '/global-connect', icon: Globe },
        { id: 'career-bridge', name: 'CareerBridge', path: '/career', icon: Briefcase },
        { id: 'mentor-match', name: 'MentorMatch', path: '/mentorship', icon: UserCheck },
      ],
    },
    {
      id: 'intelligence',
      title: 'INTELLIGENCE',
      items: [
        { id: 'msgi-intelligence', name: 'MSGI Intelligence', path: '/intelligence', icon: Sparkles, pill: 'AI' },
      ],
    },
    {
      id: 'engage',
      title: 'ENGAGE',
      items: [
        { id: 'events-reunions', name: 'Events & Reunions', path: '/events', icon: Calendar },
        { id: 'innovation-hub', name: 'Innovation Hub', path: '/collaboration', icon: Lightbulb },
        { id: 'startup-ecosystem', name: 'Startup Ecosystem', path: '/startups', icon: Rocket },
        { id: 'communities', name: 'Communities', path: '/communities', icon: MessageSquare },
        { id: 'social-impact', name: 'Social Impact', path: '/social-impact', icon: Heart },
      ],
    },
    {
      id: 'learning',
      title: 'LEARNING',
      items: [
        { id: 'learning-academy', name: 'Learning Academy', path: '/learning', icon: GraduationCap },
      ],
    },
    {
      id: 'contributions',
      title: 'CONTRIBUTIONS',
      items: [
        { id: 'my-contributions', name: 'My Contributions', path: '/contributions', icon: Award, badge: 8 },
        { id: 'notifications', name: 'Notifications', path: '/notifications', icon: Bell, badge: 3, badgeHighlight: true },
      ],
    },
  ];

  // 3. Faculty Portal Navigation Groups
  const facultyGroups: NavGroup[] = [
    {
      id: 'workspace',
      title: 'WORKSPACE',
      items: [
        { id: 'overview', name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      id: 'academic',
      title: 'ACADEMIC & RESEARCH',
      items: [
        { id: 'alumni-network', name: 'Alumni Network', path: '/network', icon: Users },
        { id: 'global-connect', name: 'Global Connect', path: '/global-connect', icon: Globe },
        { id: 'career-bridge', name: 'CareerBridge', path: '/career', icon: Briefcase },
        { id: 'mentor-match', name: 'MentorMatch', path: '/mentorship', icon: UserCheck },
      ],
    },
    {
      id: 'intelligence',
      title: 'INTELLIGENCE',
      items: [
        { id: 'msgi-intelligence', name: 'MSGI Intelligence', path: '/intelligence', icon: Sparkles, pill: 'AI' },
        { id: 'institution', name: 'Institutional Intelligence', path: '/institution', icon: Building2 },
        { id: 'department', name: 'Department Analytics', path: '/institution/department', icon: BarChart3 },
      ],
    },
    {
      id: 'engage',
      title: 'ENGAGE',
      items: [
        { id: 'events-management', name: 'Events Management', path: '/events', icon: Calendar },
        { id: 'innovation-hub', name: 'Innovation Hub', path: '/collaboration', icon: Lightbulb },
        { id: 'startup-ecosystem', name: 'Startup Ecosystem', path: '/startups', icon: Rocket },
        { id: 'communities', name: 'Communities', path: '/communities', icon: MessageSquare },
        { id: 'social-impact', name: 'Social Impact', path: '/social-impact', icon: Heart },
      ],
    },
    {
      id: 'learning',
      title: 'LEARNING',
      items: [
        { id: 'learning-academy', name: 'Learning Academy', path: '/learning', icon: GraduationCap },
      ],
    },
    {
      id: 'administration',
      title: 'ADMINISTRATION',
      items: [
        { id: 'console', name: 'Institutional Console', path: '/institution/management', icon: ShieldAlert, pill: 'ADMIN' },
        { id: 'notifications', name: 'Notifications', path: '/notifications', icon: Bell, badge: 3, badgeHighlight: true },
      ],
    },
  ];

  const getPortalDetails = () => {
    switch (role) {
      case 'alumni':
        return {
          portalBadge: 'Alumni Portal',
          groups: alumniGroups,
          defaultName: 'Priya Sharma',
          defaultDept: 'Sony AI Tokyo · 2019 Batch',
        };
      case 'faculty':
        return {
          portalBadge: 'Faculty Portal',
          groups: facultyGroups,
          defaultName: 'Dr. Akira Tanaka',
          defaultDept: 'Dean of Robotics & AI Research',
        };
      case 'student':
      default:
        return {
          portalBadge: 'Student Portal',
          groups: studentGroups,
          defaultName: 'Aryan Sen',
          defaultDept: 'Computer Science & Engineering',
        };
    }
  };

  const portal = getPortalDetails();
  const userName = user?.full_name || portal.defaultName;
  const userDept = user?.department || portal.defaultDept;
  const userEmail = user?.email || `${userName.toLowerCase().replace(/\s+/g, '.')}@msec.edu.in`;
  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0].toUpperCase())
    .join('') || 'AS';

  return (
    <aside
      className={`shrink-0 sticky top-20 z-30 transition-all duration-300 flex flex-col ${
        isCollapsed ? 'w-[76px]' : 'w-[276px]'
      }`}
    >
      {/* =====================================================================
       * 1. FLOATING SIDEBAR CARD
       * ===================================================================== */}
      <div className="w-full rounded-2xl bg-gradient-to-b from-[#292316]/95 via-[#231D12]/95 to-[#1E190F]/95 border border-[#D6AD55]/20 backdrop-blur-2xl shadow-[0_24px_48px_-18px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(232,214,168,0.08)] flex flex-col max-h-[calc(100vh-6.8rem)] overflow-hidden">
        
        {/* TOP BRANDING CARD: MSGI NEXUS + Logo + Portal Indicator + Collapse Toggle */}
        <div
          className={`p-3.5 border-b border-[#D6AD55]/15 flex items-center ${
            isCollapsed ? 'justify-center flex-col gap-2' : 'justify-between gap-2'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {/* 3D Golden MSGI NEXUS Emblem */}
            <img
              src="/images/nexus-logo.png"
              alt="MSGI NEXUS"
              className="w-10 h-10 object-contain drop-shadow-[0_2px_12px_rgba(245,197,66,0.4)] shrink-0 select-none transition-transform duration-300 hover:scale-105"
            />

            {!isCollapsed && (
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold tracking-wider text-[#F4EBD8] truncate">
                    MSGI <span className="text-[#D6AD55]">NEXUS</span>
                  </span>
                </div>
                <div
                  className="text-[9.5px] text-[#A99D83] truncate"
                  title="Meenakshi Sundararajan Engineering College"
                >
                  Meenakshi Sundararajan Eng. Coll...
                </div>
                <div className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded-full bg-[#211C12] border border-[#D6AD55]/25 text-[9px] font-semibold text-[#E8D6A8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D6AD55]" />
                  <span>{portal.portalBadge}</span>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Collapse / Expand Button */}
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-[#A99D83] hover:text-[#E8D6A8] hover:bg-[#D6AD55]/10 transition-colors cursor-pointer shrink-0"
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        {/* NAVIGATION ITEMS: GROUPED WITH COLLAPSIBLE CATEGORIES & CUSTOM GOLD SCROLLBAR */}
        <nav
          className="flex-1 overflow-y-auto px-2.5 py-3 space-y-3 sidebar-scrollbar"
          aria-label="Portal Navigation"
        >
          {portal.groups.map(group => {
            const isGroupClosed = !isCollapsed && collapsedGroups.has(group.id);

            return (
              <div key={group.id} className="space-y-0.5">
                {/* Category Header */}
                {!isCollapsed ? (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="w-full px-2.5 py-1 flex items-center justify-between text-[10px] font-bold tracking-[0.14em] uppercase text-[#A99D83] hover:text-[#E8D6A8] transition-colors cursor-pointer"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-[#A99D83] transition-transform duration-200 ${
                        isGroupClosed ? '-rotate-90' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <div className="mx-auto my-2 w-6 border-t border-[#D6AD55]/15" />
                )}

                {/* Category Items */}
                <div
                  className={`space-y-0.5 transition-all duration-200 overflow-hidden ${
                    isGroupClosed ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-[500px] opacity-100'
                  }`}
                >
                  {group.items.map(item => (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      title={isCollapsed ? item.name : undefined}
                      className={({ isActive }) =>
                        `relative flex items-center ${
                          isCollapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-2.5 py-2'
                        } rounded-xl text-[12.5px] transition-all group ${
                          isActive
                            ? 'font-semibold text-[#F5C542] bg-gradient-to-r from-[#D6AD55]/20 to-[#D6AD55]/5 border border-[#D6AD55]/40 shadow-[inset_3px_0_0_#D6AD55]'
                            : 'font-medium text-[#A99D83] hover:text-[#F4EBD8] hover:bg-[#D6AD55]/10 border border-transparent'
                        }`
                      }
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <item.icon className="w-4 h-4 text-[#D6AD55] shrink-0" />
                        {!isCollapsed && <span className="truncate">{item.name}</span>}
                      </div>

                      {/* Pill Badge (e.g. AI or ADMIN) */}
                      {!isCollapsed && item.pill && (
                        <span className="px-1.5 py-0.2 rounded bg-[#211C12] border border-[#D6AD55]/30 text-[9px] font-mono font-bold text-[#D6AD55]">
                          {item.pill}
                        </span>
                      )}

                      {/* Count Badge */}
                      {!isCollapsed && item.badge !== undefined && (
                        <span
                          className={`w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-mono ${
                            item.badgeHighlight
                              ? 'bg-[#D6AD55] text-[#211C12] font-bold shadow-[0_0_8px_rgba(214,173,85,0.4)]'
                              : 'bg-[#211C12] border border-[#D6AD55]/25 text-[#E8D6A8]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* BOTTOM PROFILE CARD: AVATAR INITIALS + USER INFO + DROPDOWN */}
        <div className="p-2.5 border-t border-[#D6AD55]/15 relative">
          {/* Profile Dropdown Menu */}
          {isProfileOpen && (
            <div
              className={`absolute bottom-[calc(100%+8px)] ${
                isCollapsed ? 'left-2 w-56' : 'left-2.5 right-2.5'
              } rounded-xl p-1.5 z-50 space-y-0.5 text-xs bg-[#211C12]/95 border border-[#D6AD55]/30 backdrop-blur-xl shadow-2xl animate-in fade-in zoom-in-95`}
            >
              <div className="px-2.5 py-2 border-b border-[#D6AD55]/15 mb-1">
                <div className="font-semibold text-[#F4EBD8] truncate">{userName}</div>
                <div className="text-[10px] text-[#A99D83] truncate">{userEmail}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/profile');
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[#E8D6A8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer text-left"
              >
                <Settings className="w-3.5 h-3.5 text-[#D6AD55]" />
                <span>Account Settings</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/collaboration');
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[#E8D6A8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer text-left"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#D6AD55]" />
                <span>Help &amp; Support</span>
              </button>
              <div className="my-1 border-t border-[#D6AD55]/15" />
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[#F4EBD8] hover:bg-red-500/15 hover:text-red-200 transition-colors cursor-pointer text-left"
              >
                <LogOut className="w-3.5 h-3.5 text-[#D6AD55]" />
                <span>Logout</span>
              </button>
            </div>
          )}

          {/* Profile Trigger Button */}
          <button
            type="button"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={`w-full flex items-center ${
              isCollapsed ? 'justify-center p-1.5' : 'justify-between p-2'
            } rounded-xl bg-[#211C12]/80 border border-[#D6AD55]/20 hover:border-[#D6AD55]/40 transition-colors cursor-pointer`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3D331E] to-[#211C12] border border-[#D6AD55]/50 flex items-center justify-center font-serif font-bold text-xs text-[#E8D6A8] shrink-0">
                {initials}
              </div>
              {!isCollapsed && (
                <div className="text-left min-w-0">
                  <div className="text-xs font-semibold text-[#F4EBD8] truncate">{userName}</div>
                  <div className="text-[10px] text-[#A99D83] truncate">{userDept}</div>
                </div>
              )}
            </div>
            {!isCollapsed && <ChevronsUpDown className="w-3.5 h-3.5 text-[#A99D83]" />}
          </button>
        </div>
      </div>

      {/* =====================================================================
       * 2. FLOATING NEXUS AI AUTONOMOUS COPILOT BUTTON (Directly Below Sidebar)
       * ===================================================================== */}
      <div className="mt-3">
        <button
          type="button"
          onClick={() => navigate('/intelligence')}
          className={`w-full flex items-center ${
            isCollapsed ? 'justify-center p-2 rounded-2xl' : 'gap-3 px-3.5 py-2.5 rounded-full'
          } bg-[#1F190E]/95 border border-[#D6AD55]/40 backdrop-blur-xl shadow-2xl hover:border-[#F5C542] hover:shadow-[0_0_20px_rgba(245,197,66,0.3)] transition-all cursor-pointer group`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#D6AD55] to-[#F5C542] text-[#211C12] flex items-center justify-center font-bold shadow-md shrink-0">
            <Sparkles className="w-4 h-4 fill-current text-[#211C12]" />
          </div>
          {!isCollapsed && (
            <div className="text-left leading-tight min-w-0">
              <div className="text-[11px] font-bold text-[#F5C542] tracking-wider leading-none">NEXUS AI</div>
              <div className="text-[9.5px] text-[#C8BDA6] leading-none mt-1 truncate">Autonomous Copilot</div>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
