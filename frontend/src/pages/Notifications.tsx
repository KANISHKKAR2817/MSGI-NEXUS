import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Calendar,
  Briefcase,
  UserCheck,
  Cpu,
  Sparkles,
  ArrowRight,
  Shield,
  Clock,
  Filter,
  Check
} from 'lucide-react';

export const Notifications: React.FC = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [filter, setFilter] = useState<'all' | 'career' | 'mentorship' | 'events' | 'system'>('all');
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotifs = async () => {
    setIsLoading(true);
    try {
      const data = await api.getNotifications();
      setNotifications(data);
    } catch {
      // Fallback seed notifications tailored by role
      setNotifications([
        {
          id: 'n-1',
          title: user?.role === 'student' ? 'Career Twin Match Found' : user?.role === 'alumni' ? 'New Mentorship Request' : 'Faculty Research Grant Alert',
          message: user?.role === 'student'
            ? 'Sony AI Tokyo posted a Junior AI Engineer requisition that matches 94% of your verified skills.'
            : user?.role === 'alumni'
            ? 'Aryan Sen (Final Year CSE) has requested 1-on-1 mentorship for Tokyo AI research careers.'
            : 'Anna University & Meenakshi Research Council released the 2026 Autonomous Neural Lab grants.',
          type: 'career',
          link: user?.role === 'student' ? '/career' : user?.role === 'alumni' ? '/mentorship' : '/collaboration',
          is_read: false,
          created_at: new Date(Date.now() - 1000 * 60 * 25).toISOString()
        },
        {
          id: 'n-2',
          title: 'Global Tokyo Chapter Summit',
          message: 'Hybrid alumni-student reunion scheduled for November 28, 2026. 48 attendees verified.',
          type: 'events',
          link: '/events',
          is_read: false,
          created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString()
        },
        {
          id: 'n-3',
          title: 'MSGI Institutional Intelligence Digest',
          message: 'Weekly institutional summary: 14,250+ verified alumni active across 32 nations.',
          type: 'system',
          link: '/intelligence',
          is_read: true,
          created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifs();
  }, [user]);

  const handleMarkRead = async (id: string) => {
    try {
      await api.markNotificationRead(id);
    } catch {
      // client-side update
    }
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, is_read: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  const filteredNotifs = notifications.filter(n => {
    if (filter === 'all') return true;
    return n.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#F5C542]/10 px-2.5 py-0.5 rounded-full border border-[#F5C542]/20 font-mono">
              PORTAL NOTIFICATIONS
            </span>
            {unreadCount > 0 && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#F4E9CF] tracking-tight mt-1">
            Notifications & Institutional Intelligence Feed
          </h1>
          <p className="text-xs text-[#C8BDA6] mt-0.5">
            Real-time verified updates across mentorship, career opportunities, reunions, and institutional notices.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="px-3.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-semibold text-[#F4E9CF] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Check className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: 'all' as const, label: 'All Updates' },
          { key: 'career' as const, label: 'Career & Jobs' },
          { key: 'mentorship' as const, label: 'Mentorship' },
          { key: 'events' as const, label: 'Events & Chapters' },
          { key: 'system' as const, label: 'Institutional System' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === tab.key
                ? 'bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black shadow-md'
                : 'bg-black/35 hover:bg-black/55 text-[#C8BDA6] hover:text-[#F4E9CF] border border-white/[0.08]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filteredNotifs.length === 0 ? (
          <div className="glass-panel p-10 rounded-2xl text-center space-y-2">
            <Bell className="w-8 h-8 text-[#A69A7D] mx-auto opacity-50" />
            <h3 className="text-sm font-bold text-[#F4E9CF]">No notifications in this filter</h3>
            <p className="text-xs text-[#A69A7D]">You are all caught up with your institutional updates.</p>
          </div>
        ) : (
          filteredNotifs.map(item => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                !item.is_read
                  ? 'bg-black/50 border-[#F5C542]/40 shadow-[0_0_15px_rgba(245,197,66,0.08)]'
                  : 'bg-black/25 border-white/[0.07] hover:border-white/[0.14]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                  !item.is_read ? 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/40' : 'bg-white/[0.05] text-[#A69A7D]'
                }`}>
                  {item.type === 'career' && <Briefcase className="w-4 h-4" />}
                  {item.type === 'mentorship' && <UserCheck className="w-4 h-4" />}
                  {item.type === 'events' && <Calendar className="w-4 h-4" />}
                  {item.type === 'system' && <Shield className="w-4 h-4" />}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className={`text-sm font-bold ${!item.is_read ? 'text-[#F4E9CF]' : 'text-[#C8BDA6]'}`}>
                      {item.title}
                    </h3>
                    {!item.is_read && (
                      <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-pulse"></span>
                    )}
                  </div>
                  <p className="text-xs text-[#C8BDA6] leading-relaxed">
                    {item.message}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-[#A69A7D] font-mono">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                {!item.is_read && (
                  <button
                    onClick={() => handleMarkRead(item.id)}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.10] text-[#A69A7D] hover:text-[#F4E9CF] text-xs font-medium transition-colors cursor-pointer"
                    title="Mark as read"
                  >
                    Mark Read
                  </button>
                )}
                {item.link && (
                  <Link
                    to={item.link}
                    className="px-3.5 py-1.5 rounded-lg bg-[#F5C542] hover:brightness-110 text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <span>View Module</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
