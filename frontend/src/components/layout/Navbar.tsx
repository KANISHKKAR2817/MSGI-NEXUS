import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { NotificationItem } from '../../types';
import { api } from '../../services/api';
import {
  Bell,
  LogOut,
  User,
  KeyRound,
  CheckCircle2,
  Menu,
  Info,
  Power,
  Globe
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AboutMsecModal } from '../common/AboutMsecModal';
import { MsecWebsiteModal } from '../common/MsecWebsiteModal';

interface NavbarProps {
  onToggleMobileMenu?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleMobileMenu }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isWebsiteModalOpen, setIsWebsiteModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      api.getNotifications().then(setNotifications).catch(() => {});
    }
  }, [user]);

  const unreadCount = notifications.filter(n => !n.is_read).length || 1;

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/login');
  };

  return (
    <>
      <header className="shrink-0 sticky top-0 z-40 backdrop-blur-2xl bg-[#1C160E]/90 border-b border-[#F5C542]/20 text-[#F4E9CF] shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
      <div className="w-full px-2.5 sm:px-3.5 lg:px-4 h-20 flex items-center justify-between gap-3 sm:gap-4">
        {/* Left: Mobile Menu Toggle + TNEA Code Badge + Golden MSEC Crest + College Title */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Sidebar Hamburger Toggle */}
          {onToggleMobileMenu && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-xl bg-black/50 border border-[#F5C542]/30 text-[#F5C542] hover:bg-[#F5C542]/15 transition-colors cursor-pointer"
              title="Toggle Navigation Menu"
              aria-label="Toggle navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          {/* Official TNEA Code Badge */}
          <div className="hidden sm:flex flex-col items-center justify-center border border-[#F5C542]/40 bg-[#16120B]/90 rounded-2xl px-3 py-1 text-center shadow-[0_0_12px_rgba(245,197,66,0.12)] shrink-0">
            <span className="text-[8.5px] font-mono tracking-wider text-[#A69A7D] font-bold uppercase leading-none">
              TNEA CODE
            </span>
            <span className="text-sm font-bold text-[#F5C542] tracking-wider leading-none mt-1 font-mono">
              1309
            </span>
          </div>

          {/* MSEC Crest + Title */}
          <Link to="/dashboard" className="flex items-center gap-3.5 group">
            {/* Golden MSEC Crest */}
            <div className="w-12 h-12 flex items-center justify-center shrink-0 drop-shadow-[0_0_12px_rgba(245,197,66,0.35)] rounded-xl overflow-hidden bg-white/10 p-0.5 border border-[#F5C542]/40">
              <img
                src="/images/msec-crest.svg"
                alt="Meenakshi Sundararajan Engineering College Crest"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="leading-tight">
              <h1 className="font-serif font-bold text-base sm:text-lg lg:text-xl text-[#F5C542] tracking-wide group-hover:text-[#FBE38E] transition-colors leading-snug">
                Meenakshi Sundararajan Engineering College
              </h1>
              <p className="text-[11px] sm:text-xs text-[#A69A7D] tracking-wide mt-0.5 font-medium">
                (An Autonomous Institution | Managed by IIET Society)
              </p>
            </div>
          </Link>
        </div>

        {/* Right Actions: Explore msec.edu.in, About MSEC, Bell, User Profile, Power Off */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Explore msec.edu.in (Interactive In-App Portal Modal) */}
          <button
            type="button"
            onClick={() => setIsWebsiteModalOpen(true)}
            className="px-3.5 py-2 rounded-2xl border border-[#F5C542]/30 bg-[#251D12]/80 hover:bg-[#F5C542]/15 hover:border-[#F5C542]/70 text-xs font-semibold text-[#F4E9CF] transition-all hidden md:inline-flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95"
            title="Open Official MSEC College Portal (msec.edu.in)"
          >
            <Globe className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>Explore msec.edu.in</span>
          </button>

          {/* About MSEC (Interactive In-App Slide-over Drawer) */}
          <button
            type="button"
            onClick={() => setIsAboutOpen(true)}
            className="px-3.5 py-2 rounded-2xl border border-[#F5C542]/30 bg-[#251D12]/80 hover:bg-[#F5C542]/15 hover:border-[#F5C542]/70 text-xs font-semibold text-[#F4E9CF] hover:text-[#F5C542] transition-all hidden sm:inline-flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95"
            title="About Meenakshi Sundararajan Engineering College"
          >
            <Info className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>About MSEC</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifs(!showNotifs);
                setShowUserMenu(false);
              }}
              className="relative w-10 h-10 rounded-2xl bg-[#251D12]/80 border border-[#F5C542]/30 flex items-center justify-center text-[#F4E9CF] hover:border-[#F5C542]/60 hover:text-[#F5C542] transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-[#F5C542]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#F5C542] text-[#1B160E] font-bold text-[10px] rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(245,197,66,0.8)]">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2.5 w-80 rounded-2xl p-3 z-50 bg-[#1D170E]/95 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95">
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

          {/* User Profile Avatar & Menu */}
          {user && (
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowNotifs(false);
                }}
                className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-2xl bg-[#251D12]/80 border border-[#F5C542]/30 hover:border-[#F5C542]/70 transition-all cursor-pointer shadow-sm"
              >
                <div className="w-8 h-8 rounded-xl overflow-hidden border border-[#F5C542]/40 bg-[#16120B]">
                  <img
                    src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={user.full_name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left hidden lg:block">
                  <div className="text-xs font-bold text-[#F4E9CF] leading-tight truncate max-w-[110px]">
                    {user.full_name}
                  </div>
                  <div className="text-[9px] font-mono text-[#F5C542] capitalize leading-none mt-0.5">
                    {user.role}
                  </div>
                </div>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2.5 w-64 rounded-2xl p-3 z-50 bg-[#1D170E]/98 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 space-y-3">
                  <div className="border-b border-[#F5C542]/15 pb-2.5">
                    <div className="font-bold text-xs text-[#F4E9CF]">{user.full_name}</div>
                    <div className="text-[10.5px] text-[#A69A7D] truncate mt-0.5">{user.email}</div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[9.5px] font-mono uppercase text-[#F5C542] bg-[#F5C542]/10 px-2 py-0.5 rounded-full border border-[#F5C542]/20">
                        {user.role} Portal
                      </span>
                      <span className="text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-2 rounded-xl text-[#C8BDA6] hover:text-[#F4E9CF] hover:bg-black/40 flex items-center gap-2 transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-[#F5C542]" /> My Profile & Portfolio
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setShowUserMenu(false);
                        setIsAboutOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-[#C8BDA6] hover:text-[#F5C542] hover:bg-black/40 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-[#F5C542]" /> About MSEC (Autonomous)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowUserMenu(false);
                        setIsWebsiteModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-[#C8BDA6] hover:text-[#F5C542] hover:bg-black/40 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#F5C542]" /> Official MSEC Portal (msec.edu.in)
                    </button>
                    <Link
                      to="/login"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-2 rounded-xl text-[#C8BDA6] hover:text-[#F4E9CF] hover:bg-black/40 flex items-center gap-2 transition-colors"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-[#F5C542]" /> Switch Account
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

          {/* Dedicated Power Off / Log Out Button */}
          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="w-10 h-10 rounded-2xl bg-[#251D12]/80 hover:bg-rose-950/60 border border-rose-500/40 hover:border-rose-400 text-rose-400 hover:text-rose-200 flex items-center justify-center transition-all cursor-pointer shadow-sm group active:scale-95"
              title="Power Off • Sign Out of MSGI NEXUS"
              aria-label="Power Off • Sign Out"
            >
              <Power className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </header>

    {/* Interactive About MSEC Drawer */}
    <AboutMsecModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

    {/* Interactive Official MSEC Website Portal Modal */}
    <MsecWebsiteModal isOpen={isWebsiteModalOpen} onClose={() => setIsWebsiteModalOpen(false)} />
  </>
);
};
