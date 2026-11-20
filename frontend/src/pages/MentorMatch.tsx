import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Mentor } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  UserCheck,
  Search,
  Star,
  Calendar,
  Clock,
  Send,
  CheckCircle2,
  MapPin,
  Building,
  GraduationCap,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const MentorMatch: React.FC = () => {
  const { user } = useAuth();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [myMentorships, setMyMentorships] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [topic, setTopic] = useState('Career Guidance & Technical Architecture');
  const [goals, setGoals] = useState('');
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);

  const fetchData = () => {
    setIsLoading(true);
    Promise.all([api.getMentors(), api.getMyMentorships()]).then(([m, myM]) => {
      setMentors(m);
      setMyMentorships(myM);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSendRequest = async () => {
    if (!selectedMentor) return;
    try {
      const res = await api.requestMentorship(selectedMentor.user_id, topic, goals);
      setRequestSuccess(res.message);
      setTimeout(() => {
        setRequestSuccess(null);
        setSelectedMentor(null);
        setGoals('');
        fetchData();
      }, 2000);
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
            Module 04
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            MentorMatch: Intelligent Mentorship Ecosystem
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Structured student-to-alumni guidance, career preparation, and international industry roadmaps.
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
          <UserCheck className={`w-4 h-4 shrink-0 ${
            user?.role === 'faculty' ? 'text-[#F5C542]' : user?.role === 'alumni' ? 'text-emerald-400' : 'text-sky-400'
          }`} />
          <span>
            {user?.role === 'faculty' ? (
              <>
                <strong className="text-[#F5C542]">Faculty Mentorship Coordination:</strong> Overseeing 480 active mentor-mentee engagements across all engineering departments. Tracking cross-chapter pairings and session completion rates.
              </>
            ) : user?.role === 'alumni' ? (
              <>
                <strong className="text-emerald-400">Alumni Mentor Station:</strong> Become a mentor, guide final-year MSEC students on technical architecture & global mobility, and review incoming mentee session requests.
              </>
            ) : (
              <>
                <strong className="text-sky-400">Student Mentorship Hub:</strong> Connect with verified MSEC alumni at Sony AI, Google, and Amazon. Request technical mock interviews and personalized career guidance.
              </>
            )}
          </span>
        </div>
        {user?.role === 'alumni' && (
          <button
            onClick={() => alert('Mentorship availability updated. You have 2 open session slots for final-year students.')}
            className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold shrink-0 hover:bg-emerald-500/30 transition-all cursor-pointer"
          >
            Manage Slots
          </button>
        )}
      </div>

      {/* Active Mentorship Sessions */}
      {myMentorships.length > 0 && (
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-400" />
            Your Active Mentorship Engagements ({myMentorships.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myMentorships.map((m) => (
              <div key={m.id} className="glass-inner rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={m.counterpart.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                      alt={m.counterpart.name}
                      className="w-10 h-10 rounded-full object-cover border border-amber-400/30"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{m.counterpart.name}</h4>
                      <p className="text-[11px] text-slate-400">{m.counterpart.headline}</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {m.status}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-200 pt-1">{m.topic}</div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/[0.06]">
                  <span className="flex items-center gap-1.5 font-medium text-amber-300">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> {m.next_session}
                  </span>
                  <span>{m.sessions_completed} sessions completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Mentors */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-amber-400" />
            Verified Alumni Mentors
          </h3>
          <span className="text-xs text-slate-400">100% Verified MSGI Graduates</span>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading mentors...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mentors.map((mentor) => (
              <div key={mentor.id} className="glass-panel rounded-2xl p-5 hover:border-amber-400/30 transition-all duration-300 space-y-4 flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={mentor.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                      alt={mentor.full_name}
                      className="w-12 h-12 rounded-xl object-cover border border-white/[0.1] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors truncate">{mentor.full_name}</h4>
                      <p className="text-xs text-slate-300 font-medium truncate">{mentor.designation}</p>
                      <p className="text-xs text-amber-400/90 font-semibold">{mentor.company}</p>
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{mentor.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="font-bold text-slate-200">{mentor.rating}</span>
                      <span>• {mentor.total_mentees} Mentees Guided</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {mentor.skills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] text-slate-300 border border-white/[0.06]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    {mentor.availability}
                  </span>
                  <button
                    onClick={() => setSelectedMentor(mentor)}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center gap-1"
                  >
                    Request Mentorship
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Request Modal */}
      {selectedMentor && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card-elevated rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-white/[0.14] animate-in fade-in">
            <h3 className="text-sm font-bold text-white">
              Request Mentorship with <span className="text-amber-300">{selectedMentor.full_name}</span>
            </h3>
            <p className="text-xs text-slate-400">
              {selectedMentor.designation} at {selectedMentor.company} • {selectedMentor.location}
            </p>

            {requestSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-xs font-bold text-emerald-300">{requestSuccess}</div>
              </div>
            ) : (
              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="font-semibold text-slate-300 block mb-1.5">Focus Topic</label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-300 block mb-1.5">What are your specific mentorship goals?</label>
                  <textarea
                    rows={4}
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="e.g. Seeking guidance on Japanese engineering interview patterns and resume feedback for Tokyo AI roles..."
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    onClick={() => setSelectedMentor(null)}
                    className="px-4 py-2 rounded-xl font-semibold text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSendRequest}
                    disabled={!goals.trim()}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold hover:brightness-110 disabled:opacity-50 flex items-center gap-1.5 shadow-md shadow-amber-400/20 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
