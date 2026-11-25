import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { NotificationItem } from '../../types';
import { api } from '../../services/api';
import {
  Bell,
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
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isWebsiteModalOpen, setIsWebsiteModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      api.getNotifications().then(setNotifications).catch(() => { });
    }
  }, [user]);

  const unreadCount = notifications.filter(n => !n.is_read).length || 1;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <header className="shrink-0 sticky top-0 z-40 backdrop-blur-2xl bg-[#0E0C07]/75 border-b border-white/10 text-[#F4E9CF] shadow-[0_10px_30px_rgba(0,0,0,0.65)]">
        <div className="w-full px-2.5 sm:px-3.5 lg:px-4 h-20 flex items-center justify-between gap-3 sm:gap-4">
          {/* Left: Mobile Menu Toggle + TNEA Code Badge + Golden MSEC Crest + College Title */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mobile Sidebar Hamburger Toggle */}
            {onToggleMobileMenu && (
              <button
                type="button"
                onClick={onToggleMobileMenu}
                className="lg:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-[#F5C542] hover:bg-[#F5C542]/15 transition-colors cursor-pointer"
                title="Toggle Navigation Menu"
                aria-label="Toggle navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            {/* Official TNEA Code Badge */}
            <div className="hidden sm:flex flex-col items-center justify-center border border-[#F5C542]/45 bg-black/55 rounded-xl px-2.5 py-1 text-center shadow-[0_0_15px_rgba(245,197,66,0.18),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl shrink-0">
              <span className="text-[7.5px] font-mono tracking-widest text-[#B3A588] font-bold uppercase leading-none">
                TNEA CODE
              </span>
              <span className="text-xs font-extrabold text-[#F5C542] tracking-wider leading-none mt-0.5 font-mono drop-shadow-[0_1px_6px_rgba(245,197,66,0.4)]">
                1309
              </span>
            </div>

            {/* MSEC Crest + Title */}
            <Link to="/dashboard" className="flex items-center gap-3 group">
              {/* Golden MSEC Crest */}
              <div className="w-11 h-11 flex items-center justify-center shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-white/10 to-black/35 border border-[#F5C542]/40 p-1 shadow-[0_4px_16px_rgba(245,197,66,0.22),inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/msec-crest.svg"
                  alt="Meenakshi Sundararajan Engineering College Crest"
                  className="w-full h-full object-contain drop-shadow"
                />
              </div>

              <div className="leading-tight min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-serif font-extrabold text-base sm:text-lg lg:text-[18px] text-transparent bg-clip-text bg-gradient-to-r from-[#FFF8E7] via-[#F5C542] to-[#E5B636] drop-shadow-[0_2px_12px_rgba(245,197,66,0.25)] tracking-wide group-hover:brightness-110 transition-all leading-snug">
                    Meenakshi Sundararajan Engineering College
                  </h1>
                  <span className="px-1.5 py-0.2 rounded-md bg-[#F5C542]/15 border border-[#F5C542]/40 text-[#F5C542] text-[8.5px] font-mono font-bold tracking-wider uppercase backdrop-blur-sm shadow-[0_0_8px_rgba(245,197,66,0.15)] shrink-0 hidden md:inline-flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse shadow-[0_0_6px_#F5C542]" />
                    Autonomous
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5 text-[10px] sm:text-[11px] text-[#C8BDA6] font-medium flex-wrap">
                  <span className="text-[#E0D5BE]">Managed by IIET Society</span>
                  <span className="w-1 h-1 rounded-full bg-[#F5C542]/50 shrink-0 hidden sm:inline-block" />
                  <span className="hidden sm:inline-block text-[#A99D83]">Anna University Affiliated</span>
                  <span className="w-1 h-1 rounded-full bg-[#F5C542]/50 shrink-0 hidden lg:inline-block" />
                  <span className="hidden lg:inline-flex items-center gap-1 text-[#F5C542] font-semibold">
                    <span className="w-1 h-1 rounded-full bg-[#F5C542]" />
                    Recognized Research Center
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Right Actions: Explore msec.edu.in, About MSEC, Bell, User Profile, Power Off */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Explore msec.edu.in (Interactive In-App Portal Modal) */}
            <button
              type="button"
              onClick={() => setIsWebsiteModalOpen(true)}
              className="px-3.5 py-1.5 rounded-xl border border-white/10 hover:border-[#F5C542]/50 bg-white/[0.05] hover:bg-white/[0.12] text-xs font-semibold text-[#F4E9CF] hover:text-[#F5C542] backdrop-blur-xl transition-all hidden md:inline-flex items-center gap-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.15)] cursor-pointer active:scale-95"
              title="Open Official MSEC College Portal (msec.edu.in)"
            >
              <Globe className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>Explore msec.edu.in</span>
            </button>

            {/* About MSEC (Interactive In-App Slide-over Drawer) */}
            <button
              type="button"
              onClick={() => setIsAboutOpen(true)}
              className="px-3.5 py-1.5 rounded-xl border border-white/10 hover:border-[#F5C542]/50 bg-white/[0.05] hover:bg-white/[0.12] text-xs font-semibold text-[#F4E9CF] hover:text-[#F5C542] backdrop-blur-xl transition-all hidden sm:inline-flex items-center gap-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.15)] cursor-pointer active:scale-95"
              title="About Meenakshi Sundararajan Engineering College"
            >
              <Info className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>About MSEC</span>
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifs(!showNotifs)}
                className="relative w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#F5C542]/50 hover:bg-white/[0.10] flex items-center justify-center text-[#F4E9CF] hover:text-[#F5C542] transition-colors cursor-pointer backdrop-blur-xl shadow-sm"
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
