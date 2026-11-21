import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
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
  Target,
  Award,
  Building2,
  BarChart3,
  ShieldAlert,
  ChevronDown,
  ChevronsUpDown,
  Settings,
  HelpCircle,
  LogOut,
  User,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Network,
  Info,
  LucideIcon
} from 'lucide-react';
import { AboutMsecModal } from '../common/AboutMsecModal';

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

export interface NavGroup {
  id: string;
  title: string;
  items: NavItem[];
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

  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);

  const toggleCollapse = () => {
    setIsCollapsed(prev => {
      const next = !prev;
      try {
        localStorage.setItem('msgi_sidebar_collapsed', String(next));
      } catch {}
      return next;
    });
  };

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

  // Close profile dropdown on outside click or route change
  useEffect(() => {
    setIsProfileOpen(false);
  }, [location.pathname]);

  // =========================================================================
  // 1. STUDENT NAVIGATION CONFIGURATION
  // Focus: Personal academic development, career opportunities, resume building,
  // alumni networking, mentorship, learning, campus activities & intelligence.
  // =========================================================================
  const studentGroups: NavGroup[] = [
    {
      id: 'student-academic',
      title: 'ACADEMIC & LEARNING',
      items: [
        {
          id: 'student-overview',
          name: 'Student Overview',
          path: '/dashboard',
          icon: LayoutDashboard,
          desc: 'Academic roadmap & milestone telemetry'
        },
        {
          id: 'student-career-twin',
          name: 'Career Twin Studio',
          path: '/career-twin',
          icon: Target,
          pill: 'PATH',
          desc: 'Autonomous skill progress & Tokyo corridor'
        },
        {
          id: 'student-learning',
          name: 'Learning Academy',
          path: '/learning',
          icon: GraduationCap,
          desc: 'Autonomous Reg-2023 syllabi & certifications'
        },
      ],
    },
    {
      id: 'student-career',
      title: 'CAREER & OPPORTUNITIES',
      items: [
        {
          id: 'student-career-bridge',
          name: 'CareerBridge',
          path: '/career',
          icon: Briefcase,
          badge: 8,
          badgeHighlight: true,
          desc: 'Tokyo AI jobs, internships & applications'
        },
        {
          id: 'student-radar',
          name: 'Opportunity Radar',
          path: '/radar',
          icon: Radar,
          desc: 'Skill gap matcher & market fit telemetry'
        },
        {
          id: 'student-profile',
          name: 'My Portfolio & Resume',
          path: '/profile',
          icon: User,
          desc: 'Technical resume, skills & GitHub portfolio'
        },
      ],
    },
    {
      id: 'student-network',
      title: 'ALUMNI & MENTORSHIP',
      items: [
        {
          id: 'student-alumni-network',
          name: 'Alumni Network',
          path: '/network',
          icon: Users,
          desc: '14,250 verified alumni directory'
        },
        {
          id: 'student-global-connect',
          name: 'Global Connect',
          path: '/global-connect',
          icon: Globe,
          desc: 'Tokyo, SF & London international chapters'
        },
        {
          id: 'student-mentor-match',
          name: 'MentorMatch',
          path: '/mentorship',
          icon: UserCheck,
          badge: 3,
          desc: 'Direct 1-on-1 alumni pairing & mock interviews'
        },
      ],
    },
    {
      id: 'student-activities',
      title: 'INTELLIGENCE & CAMPUS',
      items: [
        {
          id: 'student-intelligence',
          name: 'MSGI Intelligence',
          path: '/intelligence',
          icon: Sparkles,
          pill: 'AI',
          desc: 'Gemini, Claude & GPT Career Copilot'
        },
        {
          id: 'student-innovation',
          name: 'Innovation Hub',
          path: '/collaboration',
          icon: Lightbulb,
          desc: 'Hackathons, capstone projects & hardware labs'
        },
        {
          id: 'student-startups',
          name: 'Startup Ecosystem',
          path: '/startups',
          icon: Rocket,
          desc: 'Student ventures & incubator grants'
        },
        {
          id: 'student-events',
          name: 'Campus Events',
          path: '/events',
          icon: Calendar,
          badge: 2,
          desc: 'Technical symposia & cultural reunions'
        },
        {
          id: 'student-communities',
          name: 'Tech Communities',
          path: '/communities',
          icon: MessageSquare,
          desc: 'Student circles, clubs & study groups'
        },
      ],
    },
  ];

  // =========================================================================
  // 2. ALUMNI NAVIGATION CONFIGURATION
  // Focus: Alumni networking, professional connections, student mentorship,
  // job referrals, career contributions, reunions, industry collaboration & giving.
  // =========================================================================
  const alumniGroups: NavGroup[] = [
    {
      id: 'alumni-network-group',
      title: 'ALUMNI NETWORK & CHAPTERS',
      items: [
        {
          id: 'alumni-overview',
          name: 'Alumni Overview',
          path: '/dashboard',
          icon: LayoutDashboard,
          desc: 'Chapter leadership hub & giving telemetry'
        },
        {
          id: 'alumni-directory',
          name: 'Alumni Directory',
          path: '/network',
          icon: Users,
          desc: 'Global alumni peer directory search'
        },
        {
          id: 'alumni-global-connect',
          name: 'Global Connect',
          path: '/global-connect',
          icon: Globe,
          desc: 'Tokyo, SF Bay & London regional chapters'
        },
        {
          id: 'alumni-graph',
          name: 'Relationship Graph',
          path: '/relationship-graph',
          icon: Network,
          pill: 'GRAPH',
          desc: 'Batchmate & industry connection graph'
        },
      ],
    },
    {
      id: 'alumni-giving-group',
      title: 'GIVING BACK & MENTORSHIP',
      items: [
        {
          id: 'alumni-mentorship',
          name: 'Student Mentorship',
          path: '/mentorship',
          icon: UserCheck,
          badge: 2,
          badgeHighlight: true,
          desc: 'Mentee inquiries & scheduled sessions'
        },
        {
          id: 'alumni-referrals',
          name: 'Job Referrals',
          path: '/career',
          icon: Briefcase,
          desc: 'Post job openings & talent scout students'
        },
        {
          id: 'alumni-contributions',
          name: 'Contributions Log',
          path: '/contributions',
          icon: Award,
          pill: 'LOG',
          desc: 'Mock interviews, guest talks & panels log'
        },
        {
          id: 'alumni-social-impact',
          name: 'Social Impact & Giving',
          path: '/social-impact',
          icon: Heart,
          desc: '₹1.85 Cr Endowment fund & scholarships'
        },
      ],
    },
    {
      id: 'alumni-collaboration-group',
      title: 'COLLABORATION & REUNIONS',
      items: [
        {
          id: 'alumni-innovation',
          name: 'Innovation Hub',
          path: '/collaboration',
          icon: Lightbulb,
          desc: 'Industry capstone evaluation & patent advice'
        },
        {
          id: 'alumni-startups',
          name: 'Startup Ecosystem',
          path: '/startups',
          icon: Rocket,
          desc: 'Angel syndicates, advisory & campus spin-offs'
        },
        {
          id: 'alumni-events',
          name: 'Reunions & Events',
          path: '/events',
          icon: Calendar,
          desc: 'Annual MSEC Global Alumni Summit'
        },
        {
          id: 'alumni-communities',
          name: 'Alumni Communities',
          path: '/communities',
          icon: MessageSquare,
          desc: 'Tokyo Chapter & affinity circles'
        },
      ],
    },
    {
      id: 'alumni-intelligence-group',
      title: 'INTELLIGENCE & IDENTITY',
      items: [
        {
          id: 'alumni-intelligence',
          name: 'MSGI Intelligence',
          path: '/intelligence',
          icon: Sparkles,
          pill: 'AI',
          desc: 'Alumni Engagement & Chapter Copilot'
        },
        {
          id: 'alumni-profile',
          name: 'My Professional Profile',
          path: '/profile',
          icon: User,
          desc: 'Industry credentials & chapter affiliation'
        },
      ],
    },
  ];

  // =========================================================================
  // 3. FACULTY NAVIGATION CONFIGURATION
  // Focus: Department overview, student directory, academic performance, student
  // engagement, mentorship coordination, placement monitoring, research & institutional intelligence.
  // =========================================================================
  const facultyGroups: NavGroup[] = [
    {
      id: 'faculty-governance',
      title: 'DEPARTMENT GOVERNANCE',
      items: [
        {
          id: 'faculty-overview',
          name: 'Faculty Overview',
          path: '/dashboard',
          icon: LayoutDashboard,
          desc: 'Executive academic overview & telemetry'
        },
        {
          id: 'faculty-dept',
          name: 'Department Management',
          path: '/institution/department',
          icon: Building2,
          pill: 'DEPT',
          desc: 'Faculty roster, student cohorts & lab metrics'
        },
        {
          id: 'faculty-inst-intel',
          name: 'Institutional Intelligence',
          path: '/institution',
          icon: BarChart3,
          pill: 'EXEC',
          desc: 'Accreditation, NAAC/NBA metrics & reports'
        },
        {
          id: 'faculty-audits',
          name: 'Governance & Audits',
          path: '/institution/management',
          icon: ShieldAlert,
          pill: 'SAR',
          desc: 'NBA Tier-1 SAR audit readiness & compliance'
        },
      ],
    },
    {
      id: 'faculty-academics',
      title: 'STUDENTS & ACADEMICS',
      items: [
        {
          id: 'faculty-student-directory',
          name: 'Student & Alumni Directory',
          path: '/network',
          icon: Users,
          desc: 'Verified student & alumni cohort records'
        },
        {
          id: 'faculty-curriculum',
          name: 'Curriculum & Learning',
          path: '/learning',
          icon: GraduationCap,
          desc: 'Autonomous Reg-2023 syllabi & course credits'
        },
        {
          id: 'faculty-placements',
          name: 'Placement Monitoring',
          path: '/career',
          icon: Briefcase,
          desc: 'Cohort placement rates & corporate corridors'
        },
        {
          id: 'faculty-radar',
          name: 'Opportunity Radar',
          path: '/radar',
          icon: Radar,
          desc: 'Student skill diagnostics & market alignment'
        },
      ],
    },
    {
      id: 'faculty-research',
      title: 'RESEARCH & MENTORSHIP',
      items: [
        {
          id: 'faculty-mentorship',
          name: 'Mentorship Coordination',
          path: '/mentorship',
          icon: UserCheck,
          desc: 'Faculty advisor & capstone mentor allocations'
        },
        {
          id: 'faculty-projects',
          name: 'Project Evaluation',
          path: '/collaboration',
          icon: Lightbulb,
          desc: 'Capstone reviews, patent audits & DST grants'
        },
        {
          id: 'faculty-startups',
          name: 'Incubation & Startups',
          path: '/startups',
          icon: Rocket,
          desc: 'Campus spin-offs & tech transfer office'
        },
        {
          id: 'faculty-events',
          name: 'Institutional Events',
          path: '/events',
          icon: Calendar,
          desc: 'Academic conferences, symposia & reunions'
        },
      ],
    },
    {
      id: 'faculty-archives',
      title: 'INTELLIGENCE & ARCHIVES',
      items: [
        {
          id: 'faculty-intelligence',
          name: 'MSGI Intelligence',
          path: '/intelligence',
          icon: Sparkles,
          pill: 'AI',
          desc: 'Faculty Academic & Accreditation Copilot'
        },
        {
          id: 'faculty-memory',
          name: 'Institutional Memory RAG',
          path: '/memory-rag',
          icon: Cpu,
          pill: 'RAG',
          desc: 'Policy archives & vector knowledge retrieval'
        },
        {
          id: 'faculty-profile',
          name: 'Faculty Profile',
          path: '/profile',
          icon: User,
          desc: 'Academic credentials, publications & awards'
        },
      ],
    },
  ];

  // Role Metadata Resolver
  const getPortalDetails = () => {
    switch (role) {
      case 'alumni':
        return {
          portalBadge: 'Alumni Portal',
          portalTagline: 'Global Network & Mentorship Hub',
          groups: alumniGroups,
          defaultName: 'Priya Sharma',
          defaultDept: 'Sony AI Tokyo · 2019 Batch',
          accentColor: '#60A5FA',
        };
      case 'faculty':
        return {
          portalBadge: 'Faculty Portal',
          portalTagline: 'Academic Governance & Accreditation',
          groups: facultyGroups,
          defaultName: 'Dr. Akira Tanaka',
          defaultDept: 'Dean of Robotics & AI Research',
          accentColor: '#34D399',
        };
      case 'student':
      default:
        return {
          portalBadge: 'Student Portal',
          portalTagline: 'Career & Academic Launchpad',
          groups: studentGroups,
          defaultName: 'Aryan Sen',
          defaultDept: 'Computer Science & Engineering',
          accentColor: '#F5C542',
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
                  className="text-[9.5px] text-[#A99D83] truncate"
                  title="Meenakshi Sundararajan Engineering College"
                >
                  Meenakshi Sundararajan Eng. Coll.
                </div>
                <div className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded-full bg-[#211C12] border border-[#D6AD55]/25 text-[9px] font-semibold text-[#E8D6A8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D6AD55]" />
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
         * NAVIGATION GROUPS & ITEMS WITH ACTIVE HIGHLIGHTING & TOOLTIPS
         * =================================================================== */}
        <nav
          className="flex-1 min-h-0 overflow-y-auto px-2 py-3 space-y-3 sidebar-scrollbar"
          aria-label="Portal Navigation"
        >
          {portal.groups.map(group => {
            const isGroupClosed = collapsedGroups.has(group.id);

            return (
              <div key={group.id} className="space-y-0.5">
                {/* Category Header */}
                {!collapsed ? (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="w-full px-2.5 py-1 flex items-center justify-between text-[10px] font-bold tracking-[0.14em] uppercase text-[#A99D83] hover:text-[#E8D6A8] transition-colors cursor-pointer"
                  >
                    <span className="truncate">{group.title}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-[#A99D83] transition-transform duration-200 shrink-0 ${
                        isGroupClosed ? '-rotate-90' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <div className="my-1.5 border-t border-[#D6AD55]/15" />
                )}

                {/* Category Items */}
                <div
                  className={`space-y-0.5 transition-all duration-200 overflow-hidden ${
                    !collapsed && isGroupClosed
                      ? 'max-h-0 opacity-0 pointer-events-none'
                      : 'max-h-[600px] opacity-100'
                  }`}
                >
                  {group.items.map(item => {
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
                        title={collapsed ? `${item.name} (${group.title})` : item.desc || item.name}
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
                          <div className="flex items-center gap-1.5 shrink-0">
                            {/* Pill Badge (e.g. AI, PATH, DEPT, SAR) */}
                            {item.pill && (
                              <span className="px-1.5 py-0.2 rounded bg-[#211C12] border border-[#D6AD55]/30 text-[9px] font-mono font-bold text-[#D6AD55]">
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
                </div>
              </div>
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

              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  setIsAboutOpen(true);
                  if (mobileView && onCloseMobile) onCloseMobile();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[#E8D6A8] hover:bg-[#D6AD55]/15 transition-colors cursor-pointer text-left"
              >
                <Info className="w-3.5 h-3.5 text-[#D6AD55]" />
                <span>About MSEC</span>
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

      {/* 2. MOBILE DRAWER OVERLAY & SLIDE-IN PANEL */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in"
            onClick={onCloseMobile}
          />

          {/* Sliding Panel */}
          <div className="relative w-[285px] max-w-[85vw] h-full z-50 p-2 animate-in slide-in-from-left duration-300">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}
      {/* 3. ABOUT MSEC MODAL DRAWER */}
      <AboutMsecModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </>
  );
};

export default Sidebar;
