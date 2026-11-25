import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Cpu,
  Users,
  Globe,
  Briefcase,
  UserCheck,
  Calendar,
  Lightbulb,
  Rocket,
  MessageSquare,
  Heart,
  GraduationCap,
  Building2,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  User,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  ChevronsUpDown,
  LucideIcon
} from 'lucide-react';

export interface NavItem {
  id: string;
  name: string;
  path: string;
  icon: LucideIcon;
  badge?: number;
  badgeHighlight?: boolean;
  pill?: string;
  desc?: string;
}

export interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const role = (user?.role || 'student').toLowerCase();

  // Desktop Collapsed Mode (persisted in localStorage)
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('msgi_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  // Floating Tooltip State (immune to overflow container clipping)
  const [hoveredTooltip, setHoveredTooltip] = useState<{
    name: string;
    desc?: string;
    badge?: number | string;
    pill?: string;
    x: number;
    y: number;
    position: 'top' | 'right';
  } | null>(null);

  useEffect(() => {
    setHoveredTooltip(null);
  }, [location.pathname, isCollapsed]);

  const toggleCollapse = () => {
    setIsCollapsed(prev => {
      const next = !prev;
      try {
        localStorage.setItem('msgi_sidebar_collapsed', String(next));
      } catch {}
      return next;
    });
  };

  // Close profile dropdown on outside click or route change
  useEffect(() => {
    setIsProfileOpen(false);
  }, [location.pathname]);

  // =========================================================================
  // 1. STUDENT NAVIGATION CONFIGURATION
  // Purpose: Learn, explore opportunities, connect with alumni and build a career.
  // =========================================================================
  const studentItems: NavItem[] = [
    {
      id: 'student-overview',
      name: 'Overview',
      path: '/dashboard',
      icon: LayoutDashboard,
      desc: 'Academic roadmap & milestone overview',
    },
    {
      id: 'student-network',
      name: 'Alumni Network',
      path: '/network',
      icon: Users,
      desc: 'Connect with verified alumni directory',
    },
    {
      id: 'student-global-connect',
      name: 'Global Connect',
      path: '/global-connect',
      icon: Globe,
      desc: 'Worldwide chapters & international network',
    },
    {
      id: 'student-career-bridge',
      name: 'CareerBridge',
      path: '/career',
      icon: Briefcase,
      badge: 8,
      badgeHighlight: true,
      desc: 'Find jobs, internships & interview opportunities',
    },
    {
      id: 'student-mentor-match',
      name: 'MentorMatch',
      path: '/mentorship',
      icon: UserCheck,
      badge: 3,
      desc: 'Find alumni mentors & schedule mock sessions',
    },
    {
      id: 'student-intelligence',
      name: 'MSGI Intelligence',
      path: '/intelligence',
      icon: Cpu,
      pill: 'AI',
      desc: 'Personal academic & career insights',
    },
    {
      id: 'student-events',
      name: 'Events & Reunions',
      path: '/events',
      icon: Calendar,
      badge: 2,
      desc: 'Campus events, symposia & cultural reunions',
    },
    {
      id: 'student-innovation',
      name: 'Innovation Hub',
      path: '/collaboration',
      icon: Lightbulb,
      desc: 'Submit student projects, hackathons & research',
    },
    {
      id: 'student-startups',
      name: 'Startup Ecosystem',
      path: '/startups',
      icon: Rocket,
      desc: 'Student ventures, incubators & funding',
    },
    {
      id: 'student-learning',
      name: 'Learning Academy',
      path: '/learning',
      icon: GraduationCap,
      desc: 'Autonomous curriculum syllabi & skill paths',
    },
    {
      id: 'student-communities',
      name: 'Communities',
      path: '/communities',
      icon: MessageSquare,
      desc: 'Student circles, clubs & tech forums',
    },
    {
      id: 'student-social-impact',
      name: 'Social Impact',
      path: '/social-impact',
      icon: Heart,
      desc: 'Community outreach & social initiatives',
    },
  ];

  // =========================================================================
  // 2. ALUMNI NAVIGATION CONFIGURATION
  // Purpose: Reconnect, mentor students, contribute to the institution and expand professional networks.
  // =========================================================================
  const alumniItems: NavItem[] = [
    {
      id: 'alumni-overview',
      name: 'Overview',
      path: '/dashboard',
      icon: LayoutDashboard,
      desc: 'Alumni engagement metrics & institution updates',
    },
    {
      id: 'alumni-network',
      name: 'Alumni Network',
      path: '/network',
      icon: Users,
      desc: 'Reconnect with batchmates & directory',
    },
    {
      id: 'alumni-global-connect',
      name: 'Global Connect',
      path: '/global-connect',
      icon: Globe,
      desc: 'International chapters & city meetups',
    },
    {
      id: 'alumni-career-bridge',
      name: 'CareerBridge',
      path: '/career',
      icon: Briefcase,
      badge: 5,
      desc: 'Share referrals & hire MSEC talent',
    },
    {
      id: 'alumni-mentor-match',
      name: 'MentorMatch',
      path: '/mentorship',
      icon: UserCheck,
      badge: 4,
      desc: 'Become a mentor & guide aspiring students',
    },
    {
      id: 'alumni-intelligence',
      name: 'MSGI Intelligence',
      path: '/intelligence',
      icon: Cpu,
      pill: 'AI',
      desc: 'Engagement insights & career market trends',
    },
    {
      id: 'alumni-events',
      name: 'Events & Reunions',
      path: '/events',
      icon: Calendar,
      desc: 'Organise reunions & attend alumni galas',
    },
    {
      id: 'alumni-innovation',
      name: 'Innovation Hub',
      path: '/collaboration',
      icon: Lightbulb,
      desc: 'Support innovation, evaluate & sponsor labs',
    },
    {
      id: 'alumni-startups',
      name: 'Startup Ecosystem',
      path: '/startups',
      icon: Rocket,
      desc: 'Angel investment & startup mentorship',
    },
    {
      id: 'alumni-learning',
      name: 'Learning Academy',
      path: '/learning',
      icon: GraduationCap,
      desc: 'Guest lectures, industry masterclasses & upskilling',
    },
    {
      id: 'alumni-communities',
      name: 'Communities',
      path: '/communities',
      icon: MessageSquare,
      desc: 'Professional chapters & industry circles',
    },
    {
      id: 'alumni-social-impact',
      name: 'Social Impact',
      path: '/social-impact',
      icon: Heart,
      desc: 'Endowment funds, scholarships & giving back',
    },
    {
      id: 'alumni-institutional-intelligence',
      name: 'Institutional Intelligence',
      path: '/institution',
      icon: BarChart3,
      pill: 'GOV',
      desc: 'Institutional analytics & impact reports',
    },
  ];

  // =========================================================================
  // 3. FACULTY NAVIGATION CONFIGURATION
  // Purpose: Manage academic engagement, guide students, collaborate with alumni and monitor institutional activities.
  // =========================================================================
  const facultyItems: NavItem[] = [
    {
      id: 'faculty-overview',
      name: 'Overview',
      path: '/dashboard',
      icon: LayoutDashboard,
      desc: 'Department overview & academic KPIs',
    },
    {
      id: 'faculty-dept-mgmt',
      name: 'Department Management',
      path: '/institution/department',
      icon: Building2,
      pill: 'ADMIN',
      desc: 'Curriculum, staff workload & student directory',
    },
    {
      id: 'faculty-network',
      name: 'Alumni Network',
      path: '/network',
      icon: Users,
      desc: 'Engage alumni for guest lectures & research',
    },
    {
      id: 'faculty-global-connect',
      name: 'Global Connect',
      path: '/global-connect',
      icon: Globe,
      desc: 'International university & lab partnerships',
    },
    {
      id: 'faculty-career-bridge',
      name: 'CareerBridge',
      path: '/career',
      icon: Briefcase,
      desc: 'Monitor placement activities & corporate drives',
    },
    {
      id: 'faculty-mentor-match',
      name: 'MentorMatch',
      path: '/mentorship',
      icon: UserCheck,
      desc: 'Coordinate mentorship programs & monitor reviews',
    },
    {
      id: 'faculty-intelligence',
      name: 'MSGI Intelligence',
      path: '/intelligence',
      icon: Cpu,
      pill: 'AI',
      desc: 'Authorised institutional analytics & academic AI',
    },
    {
      id: 'faculty-events',
      name: 'Events Management',
      path: '/events',
      icon: Calendar,
      desc: 'Manage institutional events, conferences & symposia',
    },
    {
      id: 'faculty-innovation',
      name: 'Innovation Hub',
      path: '/collaboration',
      icon: Lightbulb,
      desc: 'Review projects, patents & grant applications',
    },
    {
      id: 'faculty-startups',
      name: 'Startup Ecosystem',
      path: '/startups',
      icon: Rocket,
      desc: 'Incubation centre review & faculty spin-offs',
    },
    {
      id: 'faculty-learning',
      name: 'Learning Academy',
      path: '/learning',
      icon: GraduationCap,
      desc: 'Manage Regulation-2023 courses & assessments',
    },
    {
      id: 'faculty-communities',
      name: 'Communities',
      path: '/communities',
      icon: MessageSquare,
      desc: 'Department forums, student committees & clubs',
    },
    {
      id: 'faculty-social-impact',
      name: 'Social Impact',
      path: '/social-impact',
      icon: Heart,
      desc: 'Institutional outreach & community initiatives',
    },
    {
      id: 'faculty-institutional-intelligence',
      name: 'Institutional Intelligence',
      path: '/institution',
      icon: BarChart3,
      pill: 'GOV',
      desc: 'Accreditation, NBA Tier-1 & NIRF reporting',
    },
  ];

  // Role Metadata Resolver
  const getPortalDetails = () => {
    switch (role) {
      case 'alumni':
        return {
          portalBadge: 'ALUMNI PORTAL',
          portalTitle: 'ALUMNI PORTAL',
          portalTagline: 'Reconnect, mentor students, contribute to the institution and expand professional networks.',
          items: alumniItems,
          defaultName: 'Priya Sharma',
          defaultDept: 'Sony AI Tokyo · 2019 Batch',
        };
      case 'faculty':
        return {
          portalBadge: 'FACULTY PORTAL',
          portalTitle: 'FACULTY PORTAL',
          portalTagline: 'Manage academic engagement, guide students, collaborate with alumni and monitor institutional activities.',
          items: facultyItems,
          defaultName: 'Dr. Akira Tanaka',
          defaultDept: 'Dean of Robotics & AI Research',
        };
      case 'student':
      default:
        return {
          portalBadge: 'STUDENT PORTAL',
          portalTitle: 'STUDENT PORTAL',
          portalTagline: 'Learn, explore opportunities, connect with alumni and build a career.',
          items: studentItems,
          defaultName: 'Aryan Sen',
          defaultDept: 'Computer Science & Engineering',
        };
    }
  };

  const portal = getPortalDetails();
  const userName = user?.full_name || portal.defaultName;
  const userDept = user?.department || portal.defaultDept;
  const userEmail = user?.email || `${userName.toLowerCase().replace(/\s+/g, '.')}@msec.edu.in`;
  const initials =
    userName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(p => p[0].toUpperCase())
      .join('') || 'AS';

  const isRouteActive = (itemPath: string) => {
    if (itemPath === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/';
    }
    return location.pathname === itemPath || location.pathname.startsWith(`${itemPath}/`);
  };

  // Reusable Sidebar Inner Content
  const renderSidebarContent = (mobileView = false) => {
    const collapsed = !mobileView && isCollapsed;

    return (
      <div className="w-full h-full rounded-2xl bg-gradient-to-b from-[#141009]/65 via-[#16120B]/50 to-[#0A0805]/70 border border-white/10 hover:border-[#D6AD55]/30 backdrop-blur-2xl backdrop-saturate-[180%] shadow-[0_20px_50px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.15)] flex flex-col overflow-hidden relative">
        {/* Subtle Top Specular Glass Sheen */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent pointer-events-none rounded-t-2xl" />

        {/* ===================================================================
         * TOP BRANDING HEADER: LOGO, PORTAL BADGE & COLLAPSE TOGGLE
         * =================================================================== */}
        {collapsed ? (
          <div className="p-2 border-b border-white/[0.08] flex items-center justify-center shrink-0 relative z-10 shadow-[0_1px_0_rgba(214,173,85,0.06)]">
            <button
              type="button"
              onClick={toggleCollapse}
              className="relative w-10 h-10 rounded-xl bg-white/[0.04] hover:bg-[#F5C542]/15 border border-white/10 hover:border-[#F5C542]/50 flex items-center justify-center transition-all duration-200 group cursor-pointer shadow-sm active:scale-95"
              title="Expand MSGI NEXUS Sidebar"
            >
              <img
                src="/images/nexus-logo.png"
                alt="MSGI NEXUS"
                className="w-7 h-7 object-contain drop-shadow-[0_2px_10px_rgba(245,197,66,0.5)] group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 rounded-xl bg-[#0E0C07]/85 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-xs">
                <PanelLeftOpen className="w-4 h-4 text-[#F5C542]" />
              </div>
            </button>
          </div>
        ) : (
          <div className="p-3.5 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0 relative z-10 shadow-[0_1px_0_rgba(214,173,85,0.08)]">
            <div className="flex items-center gap-2.5 min-w-0">
              {/* 3D Golden MSGI NEXUS Emblem */}
              <img
                src="/images/nexus-logo.png"
                alt="MSGI NEXUS"
                className="w-9 h-9 object-contain drop-shadow-[0_2px_16px_rgba(245,197,66,0.55)] shrink-0 select-none transition-transform duration-300 hover:scale-105"
              />

              <div className="min-w-0 animate-in fade-in duration-200">
                <div className="flex items-center">
                  <span className="text-base sm:text-lg font-bold tracking-wide text-[#F4EBD8] truncate leading-tight drop-shadow-sm">
                    MSGI <span className="text-[#F5C542] drop-shadow-[0_1px_12px_rgba(245,197,66,0.45)]">NEXUS</span>
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-black/50 border border-[#D6AD55]/40 text-[9px] font-bold text-[#F5C542] font-mono tracking-wider backdrop-blur-sm shadow-[0_0_10px_rgba(245,197,66,0.15)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse shadow-[0_0_6px_#F5C542]" />
                  <span>{portal.portalBadge}</span>
                </div>
              </div>
            </div>

            {/* Desktop Collapse / Mobile Close Button */}
            {mobileView ? (
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#D6AD55]/40 text-[#A99D83] hover:text-[#F4EBD8] transition-colors cursor-pointer backdrop-blur-md active:scale-95 shadow-sm"
                title="Close menu"
              >
                <X className="w-4 h-4 text-[#D6AD55]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={toggleCollapse}
                className="p-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#D6AD55]/40 text-[#A99D83] hover:text-[#F4EBD8] transition-colors cursor-pointer backdrop-blur-md active:scale-95 shadow-sm"
                title="Collapse sidebar"
              >
                <PanelLeftClose className="w-4 h-4 text-[#D6AD55]" />
              </button>
            )}
          </div>
        )}

        {/* ===================================================================
         * NAVIGATION ITEMS WITH ACTIVE HIGHLIGHTING & TOOLTIPS
         * =================================================================== */}
        <nav
          className={`flex-1 min-h-0 overflow-y-auto ${
            collapsed ? 'px-1.5 py-2 space-y-1' : 'px-2 py-2.5 space-y-1'
          } sidebar-scrollbar relative z-10`}
          aria-label="Portal Navigation"
        >
          {portal.items.map(item => {
            const active = isRouteActive(item.path);
            const Icon = item.icon;

            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={() => {
                  setHoveredTooltip(null);
                  if (mobileView && onCloseMobile) {
                    onCloseMobile();
                  }
                }}
                onMouseEnter={(e) => {
                  if (collapsed) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoveredTooltip({
                      name: item.name,
                      desc: item.desc,
                      badge: item.badge,
                      pill: item.pill,
                      x: rect.right + 12,
                      y: rect.top + rect.height / 2,
                      position: 'right',
                    });
                  }
                }}
                onMouseLeave={() => {
                  if (collapsed) {
                    setHoveredTooltip(null);
                  }
                }}
                title={item.name}
                className={`relative flex items-center ${
                  collapsed
                    ? 'justify-center w-10 h-10 mx-auto rounded-xl'
                    : 'justify-between px-2.5 py-2 rounded-xl text-[12.5px]'
                } transition-all duration-200 group ${
                  active
                    ? collapsed
                      ? 'text-[#F5C542] bg-gradient-to-b from-[#F5C542]/20 to-[#F5C542]/05 border border-[#F5C542]/45 backdrop-blur-md shadow-[0_0_15px_rgba(245,197,66,0.22),inset_0_1px_0_rgba(255,255,255,0.2)]'
                      : 'font-semibold text-[#F5C542] bg-gradient-to-r from-[#F5C542]/20 via-[#D6AD55]/12 to-transparent border border-[#F5C542]/40 backdrop-blur-md shadow-[0_2px_12px_rgba(245,197,66,0.18),inset_0_1px_0_rgba(255,255,255,0.2)] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-r-full before:bg-[#F5C542] before:shadow-[0_0_8px_#F5C542]'
                    : 'font-medium text-[#B8AD96] hover:text-[#F4EBD8] hover:bg-white/[0.06] hover:border-white/10 border border-transparent hover:backdrop-blur-md'
                }`}
              >
                <div
                  className={`flex items-center gap-2.5 min-w-0 ${
                    collapsed ? 'justify-center' : ''
                  }`}
                >
                  {/* Icon with Dedicated Hover Tooltip in Maximize / Expanded Mode */}
                  <div
                    className="relative flex items-center justify-center p-0.5 rounded-lg transition-transform duration-200 cursor-pointer"
                    onMouseEnter={(e) => {
                      if (!collapsed) {
                        e.stopPropagation();
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredTooltip({
                          name: item.name,
                          desc: item.desc,
                          badge: item.badge,
                          pill: item.pill,
                          x: rect.left + rect.width / 2,
                          y: rect.top - 8,
                          position: 'top',
                        });
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!collapsed) {
                        e.stopPropagation();
                        setHoveredTooltip(null);
                      }
                    }}
                    title={item.name}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 hover:!scale-125 ${
                        active ? 'text-[#F5C542]' : 'text-[#D6AD55]'
                      }`}
                    />
                  </div>

                  {!collapsed && (
                    <span className="truncate">{item.name}</span>
                  )}
                </div>

                {!collapsed && (
                  <div className="flex items-center gap-1.5 shrink-0 ml-1.5">
                    {/* Pill Tag */}
                    {item.pill && (
                      <span className="px-1.5 py-0.2 rounded-md bg-[#F5C542]/15 border border-[#F5C542]/40 text-[9px] font-mono font-bold text-[#F5C542] backdrop-blur-sm shadow-[0_0_6px_rgba(245,197,66,0.2)]">
                        {item.pill}
                      </span>
                    )}

                    {/* Numeric Count Badge */}
                    {item.badge !== undefined && (
                      <span
                        className={`w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-mono ${
                          item.badgeHighlight
                            ? 'bg-[#F5C542] text-[#141009] font-bold shadow-[0_0_10px_rgba(245,197,66,0.55)]'
                            : 'bg-black/55 border border-[#F5C542]/35 text-[#F5C542] backdrop-blur-sm'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* ===================================================================
         * BOTTOM USER CARD: AVATAR + IDENTITY + DROPDOWN
         * =================================================================== */}
        <div className={`border-t border-white/[0.08] relative shrink-0 z-10 shadow-[0_-1px_0_rgba(214,173,85,0.08)] ${
          collapsed ? 'p-2 flex justify-center' : 'p-2.5'
        }`}>
          {/* Profile Dropdown Menu */}
          {isProfileOpen && (
            <div
              className={`absolute bottom-[calc(100%+8px)] ${
                collapsed ? 'left-2 w-56' : 'left-2.5 right-2.5'
              } rounded-2xl p-2 z-50 space-y-0.5 text-xs bg-[#0E0C07]/95 border border-white/15 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.2)] animate-in fade-in zoom-in-95`}
            >
              <div className="px-2.5 py-2 border-b border-white/[0.08] mb-1">
                <div className="font-semibold text-[#F4EBD8] truncate">{userName}</div>
                <div className="text-[10px] text-[#A99D83] truncate">{userEmail}</div>
                <div className="text-[9.5px] font-mono text-[#F5C542] mt-0.5 capitalize flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse" />
                  {role} Access Level
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/profile');
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#E8D6A8] hover:text-[#F4EBD8] hover:bg-white/[0.08] transition-colors cursor-pointer text-left"
              >
                <User className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>My Profile</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/settings');
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#E8D6A8] hover:text-[#F4EBD8] hover:bg-white/[0.08] transition-colors cursor-pointer text-left"
              >
                <Settings className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>Account Settings</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/collaboration');
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#E8D6A8] hover:text-[#F4EBD8] hover:bg-white/[0.08] transition-colors cursor-pointer text-left"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>Help &amp; Support</span>
              </button>

              <div className="my-1 border-t border-white/[0.08]" />

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  logout();
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#F4EBD8] hover:bg-red-500/20 hover:text-red-200 transition-colors cursor-pointer text-left"
              >
                <LogOut className="w-3.5 h-3.5 text-red-400" />
                <span>Logout</span>
              </button>
            </div>
          )}

          {/* Profile Trigger Button */}
          {collapsed ? (
            <button
              type="button"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#2D2210] to-[#120E08] border border-[#F5C542]/50 hover:border-[#F5C542] flex items-center justify-center font-serif font-bold text-xs text-[#F5C542] shadow-[0_0_12px_rgba(245,197,66,0.2)] hover:scale-105 transition-all cursor-pointer"
              title={userName}
            >
              {initials}
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#F5C542] border-2 border-[#120E08]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-full flex items-center justify-between p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#F5C542]/45 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_16px_rgba(0,0,0,0.3)] transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F5C542]/30 via-[#382D19] to-[#141009] border border-[#F5C542]/60 flex items-center justify-center font-serif font-bold text-xs text-[#F5C542] shrink-0 shadow-[0_0_12px_rgba(245,197,66,0.25)]">
                  {initials}
                </div>
                <div className="text-left min-w-0">
                  <div className="text-xs font-semibold text-[#F4EBD8] truncate drop-shadow-sm">{userName}</div>
                  <div className="text-[10px] text-[#A99D83] truncate">{userDept}</div>
                </div>
              </div>
              <ChevronsUpDown className="w-3.5 h-3.5 text-[#A99D83] shrink-0" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* 1. DESKTOP SIDEBAR CONTAINER: Collapsible with Animated Width */}
      <aside
        className={`hidden lg:flex shrink-0 h-full z-30 flex-col transition-all duration-300 ${
          isCollapsed ? 'w-[68px]' : 'w-[264px]'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* 2. MOBILE OVERLAY & SLIDE-OVER DRAWER */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300"
            onClick={onCloseMobile}
            aria-label="Close mobile sidebar backdrop"
          />

          {/* Slide-over Drawer */}
          <div className="relative w-[300px] max-w-[85vw] h-full z-10 p-2 animate-in slide-in-from-left duration-300">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}

      {/* 3. FLOATING GLASS TOOLTIP (Unclipped by overflow container) */}
      {hoveredTooltip && (
        <div
          className="fixed z-50 pointer-events-none transition-all duration-150 animate-in fade-in zoom-in-95"
          style={{
            left: `${hoveredTooltip.x}px`,
            top: `${hoveredTooltip.y}px`,
            transform:
              hoveredTooltip.position === 'top'
                ? 'translate(-50%, -100%)'
                : 'translate(0, -50%)',
          }}
        >
          <div className="relative px-3 py-1.5 rounded-xl bg-[#0E0C07]/95 border border-[#F5C542]/40 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.85),0_0_15px_rgba(245,197,66,0.2)] text-left whitespace-nowrap">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#F4EBD8]">
                {hoveredTooltip.name}
              </span>
              {hoveredTooltip.pill && (
                <span className="px-1.5 py-0.2 rounded-md bg-[#F5C542]/20 border border-[#F5C542]/40 text-[9px] font-mono font-bold text-[#F5C542]">
                  {hoveredTooltip.pill}
                </span>
              )}
              {hoveredTooltip.badge !== undefined && (
                <span className="w-4 h-4 flex items-center justify-center rounded-full text-[9px] font-mono bg-[#F5C542] text-black font-bold">
                  {hoveredTooltip.badge}
                </span>
              )}
            </div>
            {hoveredTooltip.desc && (
              <div className="text-[10px] text-[#A99D83] mt-0.5 max-w-[220px] truncate font-normal">
                {hoveredTooltip.desc}
              </div>
            )}

            {/* Directional Caret */}
            {hoveredTooltip.position === 'top' ? (
              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#F5C542]/50" />
            ) : (
              <div className="absolute top-1/2 right-full -translate-y-1/2 -mr-[1px] w-0 h-0 border-y-4 border-y-transparent border-r-4 border-r-[#F5C542]/50" />
            )}
          </div>
        </div>
      )}
    </>
  );
};
