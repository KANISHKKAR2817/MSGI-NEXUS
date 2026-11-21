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

  // Common account navigation items
  const accountItems: NavItem[] = [
    {
      id: 'account-profile',
      name: 'My Profile',
      path: '/profile',
      icon: User,
      desc: 'Personal portfolio, profile & credentials',
    },
    {
      id: 'account-settings',
      name: 'Settings',
      path: '/notifications',
      icon: Settings,
      desc: 'Notification settings & account preferences',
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
      <div className="w-full h-full rounded-2xl bg-gradient-to-b from-[#292316]/95 via-[#231D12]/95 to-[#1E190F]/95 border border-[#D6AD55]/20 backdrop-blur-2xl shadow-[0_24px_48px_-18px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(232,214,168,0.08)] flex flex-col overflow-hidden">
        {/* ===================================================================
         * TOP BRANDING HEADER: LOGO, PORTAL BADGE & COLLAPSE TOGGLE
         * =================================================================== */}
        <div className="p-3.5 border-b border-[#D6AD55]/15 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* 3D Golden MSGI NEXUS Emblem */}
            <img
              src="/images/nexus-logo.png"
              alt="MSGI NEXUS"
              className="w-9 h-9 object-contain drop-shadow-[0_2px_12px_rgba(245,197,66,0.4)] shrink-0 select-none transition-transform duration-300 hover:scale-105"
            />

            {!collapsed && (
              <div className="min-w-0 animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold tracking-wider text-[#F4EBD8] truncate">
                    MSGI <span className="text-[#D6AD55]">NEXUS</span>
                  </span>
                </div>
                <div
                  className="text-[9.5px] text-[#A99D83] truncate font-medium"
                  title="Meenakshi Sundararajan Engineering College"
                >
                  Meenakshi Sundararajan Eng. Coll.
                </div>
                <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-[#18140E] border border-[#D6AD55]/30 text-[9px] font-bold text-[#F5C542] font-mono tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse" />
                  <span>{portal.portalBadge}</span>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Collapse / Mobile Close Button */}
          {mobileView ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1.5 rounded-xl bg-black/40 border border-[#D6AD55]/30 text-[#A99D83] hover:text-[#F4EBD8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer"
              title="Close menu"
            >
              <X className="w-4 h-4 text-[#D6AD55]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleCollapse}
              className="p-1.5 rounded-xl bg-black/40 border border-[#D6AD55]/30 text-[#A99D83] hover:text-[#F4EBD8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4 text-[#D6AD55]" />
              ) : (
                <PanelLeftClose className="w-4 h-4 text-[#D6AD55]" />
              )}
            </button>
          )}
        </div>

        {/* ===================================================================
         * PORTAL PURPOSE BANNER (Only in expanded desktop & mobile)
         * =================================================================== */}
        {!collapsed && (
          <div className="px-3.5 pt-2.5 pb-1 shrink-0">
            <div className="p-2 rounded-xl bg-black/35 border border-[#D6AD55]/15 text-[10.5px] text-[#C8BDA6] leading-snug">
              <span className="text-[#F5C542] font-bold font-mono block text-[9.5px] uppercase tracking-wider mb-0.5">
                {portal.portalTitle}
              </span>
              <span>{portal.portalTagline}</span>
            </div>
          </div>
        )}

        {/* ===================================================================
         * NAVIGATION ITEMS WITH ACTIVE HIGHLIGHTING & TOOLTIPS
         * =================================================================== */}
        <nav
          className="flex-1 min-h-0 overflow-y-auto px-2 py-2.5 space-y-1 sidebar-scrollbar"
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
                  if (mobileView && onCloseMobile) {
                    onCloseMobile();
                  }
                }}
                title={collapsed ? `${item.name}: ${item.desc || ''}` : item.desc || item.name}
                className={`relative flex items-center ${
                  collapsed ? 'justify-center p-2.5' : 'justify-between px-2.5 py-2'
                } rounded-xl text-[12.5px] transition-all group ${
                  active
                    ? 'font-semibold text-[#F5C542] bg-gradient-to-r from-[#D6AD55]/25 via-[#D6AD55]/12 to-transparent border border-[#D6AD55]/45 shadow-[inset_3px_0_0_#D6AD55,0_0_16px_rgba(214,173,85,0.15)]'
                    : 'font-medium text-[#A99D83] hover:text-[#F4EBD8] hover:bg-[#D6AD55]/10 border border-transparent'
                }`}
              >
                <div
                  className={`flex items-center gap-2.5 min-w-0 ${
                    collapsed ? 'justify-center' : ''
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                      active ? 'text-[#F5C542]' : 'text-[#D6AD55]'
                    }`}
                  />
                  {!collapsed && (
                    <span className="truncate">{item.name}</span>
                  )}
                </div>

                {!collapsed && (
                  <div className="flex items-center gap-1.5 shrink-0 ml-1.5">
                    {/* Pill Tag */}
                    {item.pill && (
                      <span className="px-1.5 py-0.2 rounded-md bg-[#D6AD55]/20 border border-[#D6AD55]/40 text-[9px] font-mono text-[#F4EBD8]">
                        {item.pill}
                      </span>
                    )}

                    {/* Numeric Count Badge */}
                    {item.badge !== undefined && (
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
                  </div>
                )}
              </NavLink>
            );
          })}

          {/* Section Divider */}
          <div className="pt-2 pb-1 px-1">
            <div className="border-t border-[#D6AD55]/15" />
          </div>

          {/* Account Items (My Profile, Settings) */}
          {accountItems.map(item => {
            const active = isRouteActive(item.path);
            const Icon = item.icon;

            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={() => {
                  if (mobileView && onCloseMobile) {
                    onCloseMobile();
                  }
                }}
                title={collapsed ? item.name : item.desc}
                className={`relative flex items-center ${
                  collapsed ? 'justify-center p-2.5' : 'justify-between px-2.5 py-2'
                } rounded-xl text-[12.5px] transition-all group ${
                  active
                    ? 'font-semibold text-[#F5C542] bg-gradient-to-r from-[#D6AD55]/25 via-[#D6AD55]/12 to-transparent border border-[#D6AD55]/45 shadow-[inset_3px_0_0_#D6AD55,0_0_16px_rgba(214,173,85,0.15)]'
                    : 'font-medium text-[#A99D83] hover:text-[#F4EBD8] hover:bg-[#D6AD55]/10 border border-transparent'
                }`}
              >
                <div
                  className={`flex items-center gap-2.5 min-w-0 ${
                    collapsed ? 'justify-center' : ''
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                      active ? 'text-[#F5C542]' : 'text-[#D6AD55]'
                    }`}
                  />
                  {!collapsed && (
                    <span className="truncate">{item.name}</span>
                  )}
                </div>
              </NavLink>
            );
          })}
        </nav>

        {/* ===================================================================
         * BOTTOM USER CARD: AVATAR + IDENTITY + DROPDOWN
         * =================================================================== */}
        <div className="p-2.5 border-t border-[#D6AD55]/15 relative shrink-0">
          {/* Profile Dropdown Menu */}
          {isProfileOpen && (
            <div
              className={`absolute bottom-[calc(100%+8px)] ${
                collapsed ? 'left-2 w-56' : 'left-2.5 right-2.5'
              } rounded-2xl p-2 z-50 space-y-0.5 text-xs bg-[#211C12]/98 border border-[#D6AD55]/35 backdrop-blur-2xl shadow-2xl animate-in fade-in zoom-in-95`}
            >
              <div className="px-2.5 py-2 border-b border-[#D6AD55]/15 mb-1">
                <div className="font-semibold text-[#F4EBD8] truncate">{userName}</div>
                <div className="text-[10px] text-[#A99D83] truncate">{userEmail}</div>
                <div className="text-[9.5px] font-mono text-[#D6AD55] mt-0.5 capitalize">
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
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#E8D6A8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer text-left"
              >
                <User className="w-3.5 h-3.5 text-[#D6AD55]" />
                <span>My Profile</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/notifications');
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#E8D6A8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer text-left"
              >
                <Settings className="w-3.5 h-3.5 text-[#D6AD55]" />
                <span>Settings & Notifications</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/collaboration');
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#E8D6A8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer text-left"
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
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#F4EBD8] hover:bg-red-500/15 hover:text-red-200 transition-colors cursor-pointer text-left"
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
              collapsed ? 'justify-center p-1.5' : 'justify-between p-2'
            } rounded-xl bg-[#211C12]/80 border border-[#D6AD55]/20 hover:border-[#D6AD55]/45 transition-all cursor-pointer`}
            title={collapsed ? userName : undefined}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3D331E] to-[#211C12] border border-[#D6AD55]/50 flex items-center justify-center font-serif font-bold text-xs text-[#E8D6A8] shrink-0 shadow-md">
                {initials}
              </div>
              {!collapsed && (
                <div className="text-left min-w-0">
                  <div className="text-xs font-semibold text-[#F4EBD8] truncate">{userName}</div>
                  <div className="text-[10px] text-[#A99D83] truncate">{userDept}</div>
                </div>
              )}
            </div>
            {!collapsed && <ChevronsUpDown className="w-3.5 h-3.5 text-[#A99D83] shrink-0" />}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* 1. DESKTOP SIDEBAR CONTAINER: Collapsible with Animated Width */}
      <aside
        className={`hidden lg:flex shrink-0 h-full z-30 flex-col transition-all duration-300 ${
          isCollapsed ? 'w-[76px]' : 'w-[276px]'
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
    </>
  );
};
