import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole, NotificationItem } from '../../types';
import { api } from '../../services/api';
import {
  Bell,
  ChevronDown,
  ShieldCheck,
  LogOut,
  User,
  KeyRound,
  CheckCircle2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, quickSwitchRole, logout } = useAuth();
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
    { role: 'student', label: 'Student Persona', desc: 'Aryan Sen (Final Year CSE • Tokyo Aspirant)' },
    { role: 'alumni', label: 'Alumni Persona', desc: 'Priya Sharma (Senior AI Engineer @ Sony AI Tokyo)' },
    { role: 'faculty', label: 'Faculty Persona', desc: 'Dr. Tanaka (Autonomous Robotics & AI Dean)' },
  ];

  const unreadCount = notifications.filter(n => !n.is_read).length || 1;

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#1C160E]/90 border-b border-[#F5C542]/20 text-[#F4E9CF] shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: TNEA Code Badge + Golden MSEC Crest + College Title */}
        <div className="flex items-center gap-4">
          {/* TNEA Badge */}
          <div className="border border-[#F5C542]/40 bg-[#16120B]/80 rounded-2xl px-3.5 py-1.5 text-center shadow-[0_0_12px_rgba(245,197,66,0.1)]">
            <div className="text-[9px] font-mono tracking-wider text-[#A69A7D] font-bold">TNEA CODE</div>
            <div className="text-base font-bold text-[#F5C542] tracking-wider leading-none mt-0.5 font-mono">1309</div>
          </div>

          {/* MSEC Crest + Title */}
          <Link to="/dashboard" className="flex items-center gap-3.5 group">
            {/* Golden MSEC Crest SVG */}
            <div className="w-12 h-12 flex items-center justify-center shrink-0 drop-shadow-[0_0_12px_rgba(245,197,66,0.35)]">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#F5C542]" fill="currentColor">
                <path d="M50 5 L85 20 L85 55 C85 75 50 95 50 95 C50 95 15 75 15 55 L15 20 Z" fill="#2E2413" stroke="#F5C542" strokeWidth="2.5" />
                <path d="M50 12 L78 24 L78 52 C78 68 50 84 50 84 C50 84 22 68 22 52 L22 24 Z" fill="none" stroke="#D9AA35" strokeWidth="1" opacity="0.6" />
                {/* Torch / Lamp & Knowledge Emblem */}
                <circle cx="50" cy="38" r="7" fill="#F5C542" />
                <path d="M46 45 L54 45 L52 62 L48 62 Z" fill="#F5C542" />
                <path d="M35 55 Q50 68 65 55" fill="none" stroke="#F5C542" strokeWidth="2" strokeLinecap="round" />
                <path d="M30 48 Q50 64 70 48" fill="none" stroke="#D9AA35" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
                <path d="M43 70 L57 70" stroke="#F5C542" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <div className="leading-tight">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display font-bold text-2xl sm:text-3xl text-[#F5C542] tracking-wide">
                  MSEC
                </span>
                <span className="font-semibold text-sm sm:text-base text-[#F4E9CF] hidden md:inline">
                  Meenakshi Sundararajan Engineering College
                </span>
              </div>
              <p className="text-[10.5px] text-[#A69A7D] hidden md:block tracking-wide mt-0.5">
                (An Autonomous Institution | Managed by IIET Society)
              </p>
              <p className="text-[9.5px] text-[#A69A7D]/70 hidden xl:block tracking-wide">
                Accredited in the KaIsk Autonomous Institution | Managed by IIET Society
              </p>
            </div>
          </Link>
        </div>

        {/* Right Actions: Links, Role Dropdown, Bell, User Profile */}
        <div className="flex items-center gap-3 sm:gap-3.5">
          {/* Explore msec.edu.in */}
          <a
            href="https://msec.edu.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-2xl border border-[#F5C542]/30 bg-[#251D12]/80 hover:bg-[#F5C542]/15 hover:border-[#F5C542]/70 text-xs font-medium text-[#F4E9CF] transition-all hidden sm:inline-flex items-center gap-1.5 shadow-sm"
          >
            Explore msec.edu.in
          </a>

          {/* About MSEC */}
          <a
            href="https://msec.edu.in/about"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-2xl border border-[#F5C542]/30 bg-[#251D12]/80 hover:bg-[#F5C542]/15 hover:border-[#F5C542]/70 text-xs font-medium text-[#F4E9CF] transition-all hidden sm:inline-flex items-center gap-1.5 shadow-sm"
          >
            About MSEC
          </a>

          {/* Quick Persona Switcher Pill */}
          <div className="relative">
            <button
              onClick={() => {
                setShowRoleMenu(!showRoleMenu);
                setShowNotifs(false);
                setShowUserMenu(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#251D12]/90 border border-[#F5C542]/50 hover:border-[#F5C542] text-xs text-[#F5C542] font-semibold transition-all shadow-[0_0_12px_rgba(245,197,66,0.15)] cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#F5C542] shadow-[0_0_8px_#F5C542]" />
              <span className="capitalize">Role: {user?.role || 'Student'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#F5C542]" />
            </button>

            {showRoleMenu && (
              <div className="absolute right-0 mt-2.5 w-72 rounded-2xl p-2.5 z-50 bg-[#1D170E]/95 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl">
                <div className="px-3 py-2 border-b border-[#F5C542]/15 text-[10px] font-mono font-bold uppercase text-[#F5C542] tracking-wider">
                  Select Interactive Experience
                </div>
                <div className="space-y-1.5 mt-1.5">
                  {roles.map(r => (
                    <button
                      key={r.role}
                      onClick={() => {
                        quickSwitchRole(r.role);
                        setShowRoleMenu(false);
                        navigate('/dashboard');
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-start gap-2.5 cursor-pointer ${
                        user?.role === r.role
                          ? 'bg-[#F5C542]/20 text-[#F5C542] font-bold border border-[#F5C542]/50 shadow-[0_0_12px_rgba(245,197,66,0.2)]'
                          : 'text-[#C8BDA6] hover:bg-black/40 hover:text-[#F4E9CF]'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 mt-0.5 text-[#F5C542] shrink-0" />
                      <div>
                        <div className="font-semibold text-[#F4E9CF]">{r.label}</div>
                        <div className="text-[10px] text-[#A69A7D]">{r.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifs(!showNotifs);
                setShowRoleMenu(false);
                setShowUserMenu(false);
              }}
              className="relative w-10 h-10 rounded-2xl bg-[#251D12]/80 border border-[#F5C542]/30 flex items-center justify-center text-[#F4E9CF] hover:border-[#F5C542]/60 hover:text-[#F5C542] transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4 text-[#F5C542]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#F5C542] text-[#1B160E] font-bold text-[10px] rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(245,197,66,0.8)]">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2.5 w-80 rounded-2xl p-3 z-50 bg-[#1D170E]/95 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl">
                <div className="flex items-center justify-between pb-2 border-b border-[#F5C542]/15 text-xs">
                  <span className="font-bold text-[#F4E9CF]">Notifications ({unreadCount})</span>
                  <span className="text-[10px] text-[#F5C542] hover:underline cursor-pointer">Mark all read</span>
                </div>
                <div className="divide-y divide-[#F5C542]/10 max-h-64 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="py-2.5 text-xs">
                      <div className="font-semibold text-[#F4E9CF]">{n.title}</div>
                      <div className="text-[11px] text-[#A69A7D] mt-0.5 leading-snug">{n.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill */}
          {user && (
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowRoleMenu(false);
                  setShowNotifs(false);
                }}
                className="flex items-center gap-2.5 p-1 rounded-2xl hover:bg-black/30 transition-all cursor-pointer"
              >
                <div className="p-0.5 rounded-full ring-2 ring-[#F5C542] shadow-[0_0_10px_rgba(245,197,66,0.35)]">
                  <img
                    src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={user.full_name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-xs font-bold text-[#F4E9CF] leading-tight flex items-center gap-1">
                    {user.full_name}
                  </div>
                  <div className="text-[10px] text-[#A69A7D] capitalize flex items-center gap-0.5">
                    {user.role} <ChevronDown className="w-2.5 h-2.5 text-[#A69A7D]" />
                  </div>
                </div>
              </button>

              {/* User Account Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2.5 w-64 rounded-2xl p-3 z-50 bg-[#1D170E]/95 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl space-y-3">
                  <div className="border-b border-[#F5C542]/15 pb-2.5">
                    <div className="text-xs font-bold text-[#F4E9CF]">{user.full_name}</div>
                    <div className="text-[11px] text-[#A69A7D] truncate mt-0.5">{user.email}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] font-mono uppercase bg-[#F5C542]/15 text-[#F5C542] px-2 py-0.5 rounded-full border border-[#F5C542]/30">
                        {user.role}
                      </span>
                      <span className="text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <Link
                      to="/login"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-2 rounded-xl text-[#C8BDA6] hover:text-[#F4E9CF] hover:bg-black/40 flex items-center gap-2 transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-[#F5C542]" /> Switch Account / Re-Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-2 rounded-xl text-[#C8BDA6] hover:text-[#F4E9CF] hover:bg-black/40 flex items-center gap-2 transition-colors"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-[#F5C542]" /> Register New Account
                    </Link>
                  </div>

                  <div className="border-t border-[#F5C542]/15 pt-2">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-xl text-rose-300 hover:text-rose-200 hover:bg-rose-500/10 flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 text-rose-400" /> Sign Out of NEXUS
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
