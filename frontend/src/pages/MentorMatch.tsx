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
  GraduationCap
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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 04
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            MentorMatch: Intelligent Mentorship Ecosystem
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Structured student-to-alumni guidance, career preparation, and international industry roadmaps.
        </p>
      </div>

      {/* Active Mentorship Sessions */}
      {myMentorships.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-navy-950 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gold-600" />
            Your Active Mentorship Engagements ({myMentorships.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {myMentorships.map((m) => (
              <div key={m.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={m.counterpart.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                      alt={m.counterpart.name}
                      className="w-10 h-10 rounded-full object-cover border border-gold-500/30"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-navy-950">{m.counterpart.name}</h4>
                      <p className="text-[11px] text-slate-500">{m.counterpart.headline}</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {m.status}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-700 pt-1">{m.topic}</div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/60">
                  <span className="flex items-center gap-1 font-medium text-navy-800">
                    <Clock className="w-3.5 h-3.5 text-gold-600" /> {m.next_session}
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
          <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-navy-800" />
            Verified Alumni Mentors
          </h3>
          <span className="text-xs text-slate-500">100% Verified MSGI Graduates</span>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-xs text-slate-500">Loading mentors...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mentors.map((mentor) => (
              <div key={mentor.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all space-y-3">
                <div className="flex items-start gap-3">
                  <img
                    src={mentor.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                    alt={mentor.full_name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-navy-950 truncate">{mentor.full_name}</h4>
                    <p className="text-xs text-slate-700 font-semibold truncate">{mentor.designation}</p>
                    <p className="text-xs text-gold-700 font-medium">{mentor.company}</p>
                  </div>
                </div>

                <div className="text-xs text-slate-500 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{mentor.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="font-bold text-slate-700">{mentor.rating}</span>
                    <span>• {mentor.total_mentees} Mentees Guided</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    {mentor.availability}
                  </span>
                  <button
                    onClick={() => setSelectedMentor(mentor)}
                    className="px-3.5 py-1.5 rounded-lg bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors flex items-center gap-1"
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
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200">
            <h3 className="text-sm font-bold text-navy-950">
              Request Mentorship with {selectedMentor.full_name}
            </h3>
            <p className="text-xs text-slate-500">
              {selectedMentor.designation} at {selectedMentor.company} • {selectedMentor.location}
            </p>

            {requestSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="text-xs font-bold text-emerald-800">{requestSuccess}</div>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Focus Topic</label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">What are your specific mentorship goals?</label>
                  <textarea
                    rows={4}
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="e.g. Seeking guidance on Japanese engineering interview patterns and resume feedback for Tokyo AI roles..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:border-navy-700"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedMentor(null)}
                    className="px-4 py-2 rounded-xl font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSendRequest}
                    disabled={!goals.trim()}
                    className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold hover:bg-navy-900 disabled:opacity-50 flex items-center gap-1.5"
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
