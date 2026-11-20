import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole, NotificationItem } from '../../types';
import { api } from '../../services/api';
import {
  Bell,
  Search,
  Sparkles,
  ChevronDown,
  ShieldCheck,
  Command,
  LogOut,
  LogIn,
  User,
  KeyRound,
  ExternalLink
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, quickSwitchRole, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    if (user) {
      api.getNotifications().then(setNotifications).catch(() => {});
    }
  }, [user]);

  const roles: { role: UserRole; label: string; desc: string }[] = [
    { role: 'student', label: 'Student Persona', desc: 'Aryan Sen (Final Year CSE, Tokyo Aspirant)' },
    { role: 'alumni', label: 'Alumni Persona', desc: 'Kenji Sato (Senior AI Engineer @ Sony AI)' },
    { role: 'faculty', label: 'Faculty Persona', desc: 'Prof. Elena Vance (AI Lab Director)' },
    { role: 'recruiter', label: 'Recruiter Persona', desc: 'Hiroshi Takahashi (VP Talent @ Rakuten)' },
    { role: 'admin', label: 'Administrator Persona', desc: 'Dr. Arthur Sterling (Institutional Dean)' },
  ];

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#060B18]/70 border-b border-white/[0.08] text-white shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand & Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-amber-400/40 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.2)] group-hover:border-amber-400 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] transition-all">
            <svg className="w-6 h-6 text-amber-400" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="4" />
              <path d="M30 70 L50 30 L70 70 M38 55 L62 55" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="50" cy="48" r="4" fill="#FFFFFF" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-wider text-lg text-white">
                MSGI <span className="gold-gradient-text">NEXUS</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/25">
                PROD
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block tracking-wide">
              Intelligent Connections. Limitless Possibilities.
            </p>
          </div>
        </Link>

        {/* Search Bar with ⌘K badge */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search verified alumni, jobs, research, chapters..."
              className="w-full bg-white/[0.05] border border-white/[0.10] rounded-full pl-9 pr-14 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/15 transition-all shadow-inner"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.08] text-slate-400 border border-white/[0.08] pointer-events-none">
              <Command className="w-2.5 h-2.5" /> K
            </div>
          </div>
        </div>

        {/* Right Actions: Role Selector, Notifications, Profile */}
        <div className="flex items-center gap-3">
          {/* Quick Persona Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setShowRoleMenu(!showRoleMenu);
                setShowNotifs(false);
                setShowUserMenu(false);
              }}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] hover:bg-white/[0.08] hover:border-amber-400/40 text-xs text-amber-200 font-medium transition-all shadow-sm group"
              title="Switch demo persona to test role experiences"
            >
              <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
              <span className="capitalize hidden sm:inline">Role: {user?.role || 'Guest'}</span>
              <span className="capitalize sm:hidden">{user?.role || 'Guest'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-200 transition-colors" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2.5 w-72 glass-card-elevated rounded-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 border border-white/[0.14]">
                <div className="px-3 py-2 border-b border-white/[0.08] text-[10px] font-semibold uppercase text-amber-400 tracking-wider">
                  Select Interactive Experience
                </div>
                <div className="space-y-1 mt-1">
                  {roles.map(r => (
                    <button
                      key={r.role}
                      onClick={() => {
                        quickSwitchRole(r.role);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-start gap-2.5 ${
                        user?.role === r.role
                          ? 'bg-amber-400/15 text-amber-200 font-semibold border border-amber-400/30 shadow-[0_0_12px_rgba(212,175,55,0.15)]'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 mt-0.5 text-amber-400 shrink-0" />
                      <div>
                        <div className="font-medium text-white">{r.label}</div>
                        <div className="text-[10px] text-slate-400">{r.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifs(!showNotifs);
                setShowRoleMenu(false);
                setShowUserMenu(false);
              }}
              className="relative p-2 rounded-full bg-white/[0.05] border border-white/[0.10] text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.20] transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 text-slate-950 font-bold text-[10px] rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.8)]">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2.5 w-80 glass-card-elevated rounded-2xl p-3 z-50 border border-white/[0.14]">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.08] text-xs">
                  <span className="font-semibold text-white">Notifications ({unreadCount})</span>
                  <span className="text-[10px] text-amber-400 hover:text-amber-300 cursor-pointer">Mark all read</span>
                </div>
                <div className="divide-y divide-white/[0.06] max-h-64 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="py-2.5 text-xs">
                      <div className="font-medium text-slate-100">{n.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{n.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar with Crisp Gold Ring & Account Dropdown */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowRoleMenu(false);
                  setShowNotifs(false);
                }}
                className="flex items-center gap-2.5 pl-2 border-l border-white/[0.10] group"
              >
                <div className="p-0.5 rounded-full ring-1 ring-amber-400/50 shadow-[0_0_8px_rgba(212,175,55,0.25)] group-hover:ring-amber-400 transition-all">
                  <img
                    src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={user.full_name}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-xs font-semibold text-white leading-tight group-hover:text-amber-300 transition-colors">
                    {user.full_name}
                  </div>
                  <div className="text-[10px] text-amber-400/90 capitalize flex items-center gap-1">
                    {user.role}
                    {user.is_verified && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" title="Verified" />
                    )}
                  </div>
                </div>
              </button>

              {/* User Account Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2.5 w-64 glass-card-elevated rounded-2xl p-3 z-50 border border-white/[0.14] animate-in fade-in space-y-3">
                  <div className="border-b border-white/[0.08] pb-2.5">
                    <div className="text-xs font-bold text-white">{user.full_name}</div>
                    <div className="text-[11px] text-slate-400 truncate mt-0.5">{user.email}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] font-mono uppercase bg-amber-400/10 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/25">
                        {user.role}
                      </span>
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                        user.is_verified
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                      }`}>
                        {user.is_verified ? 'Verified' : 'Pending Verification'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <Link
                      to="/login"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.06] flex items-center gap-2 transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-amber-400" /> Switch Account / Re-Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.06] flex items-center gap-2 transition-colors"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-amber-400" /> Register New Account
                    </Link>
                  </div>

                  <div className="border-t border-white/[0.08] pt-2">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-xl text-rose-300 hover:text-rose-200 hover:bg-rose-500/10 flex items-center gap-2 text-xs font-medium transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5 text-rose-400" /> Sign Out of NEXUS
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5" /> Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
