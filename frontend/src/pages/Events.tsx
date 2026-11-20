import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { EventItem } from '../types';
import {
  Calendar,
  MapPin,
  Users,
  Video,
  CheckCircle2,
  QrCode,
  Sparkles,
  Plus
} from 'lucide-react';

export const Events: React.FC = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [regSuccess, setRegSuccess] = useState<any | null>(null);

  const fetchEvents = () => {
    setIsLoading(true);
    api.getEvents().then(res => {
      setEvents(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleRegister = async (eventId: string) => {
    try {
      const res = await api.registerEvent(eventId);
      setRegSuccess(res);
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 06
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            {user?.role === 'faculty' ? 'Events Management: Institutional Symposia & Conferences' : 'Events, Reunions & Global Technical Summits'}
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {user?.role === 'faculty'
            ? 'Manage institutional symposiums, accredited seminars, and track participant verification rosters.'
            : 'Marquee annual summits, department seminars, chapter mixers, and milestone batch reunions.'}
        </p>
      </div>

      {/* Role-Specific Purpose Banner */}
      <div className={`p-4 rounded-2xl border text-xs leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
        user?.role === 'faculty'
          ? 'bg-[#F5C542]/10 border-[#F5C542]/30 text-[#F4E9CF]'
          : user?.role === 'alumni'
            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#F4E9CF]'
            : 'bg-sky-500/10 border-sky-500/30 text-[#F4E9CF]'
      }`}>
        <div className="flex items-center gap-2.5">
          <Calendar className={`w-4 h-4 shrink-0 ${
            user?.role === 'faculty' ? 'text-[#F5C542]' : user?.role === 'alumni' ? 'text-emerald-400' : 'text-sky-400'
          }`} />
          <span>
            {user?.role === 'faculty' ? (
              <>
                <strong className="text-[#F5C542]">Faculty Events Governance:</strong> Schedule accredited technical symposiums, approve industry workshops, and export participant attendance logs for NBA/NAAC criteria.
              </>
            ) : user?.role === 'alumni' ? (
              <>
                <strong className="text-emerald-400">Alumni Reunions Desk:</strong> Host regional alumni chapter gatherings, batch milestone reunions (Tokyo, San Francisco, London, Chennai), and coordinate industry AMA panels.
              </>
            ) : (
              <>
                <strong className="text-sky-400">Student Event Pass:</strong> Register for upcoming technical hackathons, guest lectures, and global alumni networking summits with 1-click digital pass issuance.
              </>
            )}
          </span>
        </div>
        {user?.role !== 'student' && (
          <button
            onClick={() => alert(user?.role === 'faculty' ? 'Opening Institutional Event Scheduler.' : 'Opening Alumni Chapter Reunion Organizer.')}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 transition-all cursor-pointer ${
              user?.role === 'faculty'
                ? 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/40 hover:bg-[#F5C542]/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
          >
            {user?.role === 'faculty' ? 'Manage Events' : 'Organise Reunion'}
          </button>
        )}
      </div>

      {/* Registration Success Banner */}
      {regSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-4 animate-in fade-in">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <div className="text-xs font-bold text-emerald-300">{regSuccess.message}</div>
              <div className="text-[11px] text-emerald-400/80">Digital Pass & QR Check-in Code: <strong className="text-emerald-300 font-mono">{regSuccess.qr_checkin_code}</strong></div>
            </div>
          </div>
          <button
            onClick={() => setRegSuccess(null)}
            className="text-xs font-bold text-emerald-300 hover:text-white px-3 py-1 rounded-lg glass-inner border border-emerald-500/30"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Event Cards */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading events...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <div key={evt.id} className="glass-panel rounded-2xl overflow-hidden hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <img
                  src={evt.banner_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'}
                  alt={evt.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-amber-300">
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20">{evt.event_type}</span>
                    <span className="text-slate-400">{evt.department}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">{evt.title}</h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{evt.description}</p>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-3">
                <div className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-slate-200">{evt.date_time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {evt.is_virtual ? <Video className="w-3.5 h-3.5 text-sky-400" /> : <MapPin className="w-3.5 h-3.5 text-rose-400" />}
                    <span className="truncate">{evt.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <Users className="w-3.5 h-3.5 text-slate-500" />
                    <span>{evt.registered_count} / {evt.capacity} registered</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold text-slate-400 flex items-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5 text-amber-400" /> {evt.qr_code}
                  </span>
                  <button
                    onClick={() => handleRegister(evt.id)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all"
                  >
                    Confirm RSVP
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
