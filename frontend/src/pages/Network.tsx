import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AlumniItem } from '../types';
import {
  Users,
  Search,
  Filter,
  MapPin,
  Briefcase,
  GraduationCap,
  Sparkles,
  UserPlus,
  Check,
  Building,
  ShieldCheck,
  Send,
  X
} from 'lucide-react';

export const Network: React.FC = () => {
  const [alumni, setAlumni] = useState<AlumniItem[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [mentorOnly, setMentorOnly] = useState(false);
  const [selectedAlum, setSelectedAlum] = useState<AlumniItem | null>(null);
  const [connectNote, setConnectNote] = useState('');
  const [connectSuccess, setConnectSuccess] = useState<string | null>(null);

  const fetchAlumni = () => {
    setIsLoading(true);
    api.getAlumni({
      q: search || undefined,
      country: selectedCountry || undefined,
      willing_to_mentor: mentorOnly ? true : undefined
    }).then(res => {
      setAlumni(res.items);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchAlumni();
    api.getAlumniRecommendations().then(setRecommendations).catch(() => {});
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAlumni();
  };

  const handleSendConnection = async () => {
    if (!selectedAlum) return;
    try {
      const res = await api.sendConnection(selectedAlum.user_id, connectNote);
      setConnectSuccess(res.message || 'Connection request sent!');
      setTimeout(() => {
        setConnectSuccess(null);
        setSelectedAlum(null);
        setConnectNote('');
      }, 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/25">
              Module 01
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              Global Alumni Network
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Verified institutional directory across 52 countries. Connect, explore career paths, and build lifelong relationships.
          </p>
        </div>
      </div>

      {/* AI Alumni Recommendations Banner */}
      {recommendations.length > 0 && (
        <div className="glass-card-elevated rounded-3xl p-5 sm:p-6 text-white space-y-4 specular-highlight">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Alumni Discovery Agent: Tailored Matches
              </h3>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Explainable Graph Match</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {recommendations.slice(0, 3).map((rec, idx) => (
              <div key={idx} className="glass-inner rounded-2xl p-4 hover:border-amber-400/40 transition-all space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-0.5 rounded-full ring-1 ring-amber-400/40 shrink-0">
                    <img
                      src={rec.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                      alt={rec.full_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white truncate">{rec.full_name}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    </div>
                    <div className="text-[11px] text-slate-300 truncate">{rec.designation}</div>
                    <div className="text-[10px] text-amber-300/90 font-medium">{rec.company} • {rec.location}</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 italic bg-black/30 p-2.5 rounded-xl border border-white/[0.06]">
                  "{rec.explanation}"
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-bold text-emerald-400">{rec.match_score}% Match</span>
                  <button
                    onClick={() => setSelectedAlum({
                      id: rec.user_id,
                      user_id: rec.user_id,
                      full_name: rec.full_name,
                      email: '',
                      avatar_url: rec.avatar_url,
                      department: '',
                      headline: rec.designation,
                      current_company: rec.company,
                      current_designation: rec.designation,
                      industry: '',
                      graduation_year: 2021,
                      degree: '',
                      experience_years: 5,
                      location_city: rec.location.split(',')[0],
                      location_country: rec.location.split(',')[1] || 'Japan',
                      lat: 0,
                      lng: 0,
                      skills: rec.skills,
                      achievements: '',
                      willing_to_mentor: rec.willing_to_mentor,
                      willing_to_refer: rec.willing_to_refer
                    })}
                    className="text-[11px] font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1 transition-colors"
                  >
                    <UserPlus className="w-3 h-3" /> Connect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filter Bar */}
      <form onSubmit={handleSearchSubmit} className="glass-panel p-4 rounded-2xl flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, company (Sony, DeepMind), designation, or skills..."
            className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="bg-[#0D1730] border border-white/[0.10] rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400/50"
          >
            <option value="">All Countries</option>
            <option value="Japan">Japan (Tokyo)</option>
            <option value="United Kingdom">United Kingdom (London)</option>
            <option value="United States">United States (San Francisco)</option>
            <option value="Singapore">Singapore</option>
            <option value="India">India (Bengaluru)</option>
          </select>

          <label className="flex items-center gap-1.5 text-xs text-slate-300 font-medium cursor-pointer px-2 py-2">
            <input
              type="checkbox"
              checked={mentorOnly}
              onChange={(e) => setMentorOnly(e.target.checked)}
              className="rounded bg-white/[0.05] border-white/[0.15] text-amber-500 focus:ring-amber-400/20"
            />
            Mentors Only
          </label>

          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] rounded-xl text-xs font-bold hover:brightness-110 transition-all shrink-0 shadow-sm"
          >
            Filter
          </button>
        </div>
      </form>

      {/* Alumni Directory Grid */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading verified alumni directory...</div>
      ) : alumni.length === 0 ? (
        <div className="p-8 text-center glass-panel rounded-2xl text-xs text-slate-400">
          No alumni matched your filters. Try clearing your query.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {alumni.map((alum) => (
            <div key={alum.id} className="glass-panel rounded-2xl p-5 hover:-translate-y-0.5 hover:border-white/[0.18] transition-all duration-200 space-y-3.5">
              <div className="flex items-start gap-3.5">
                <div className="p-0.5 rounded-2xl ring-1 ring-white/[0.10] shrink-0">
                  <img
                    src={alum.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={alum.full_name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-white truncate">{alum.full_name}</h3>
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-300 font-medium truncate mt-0.5">{alum.current_designation}</p>
                  <p className="text-xs text-amber-300/90 font-medium flex items-center gap-1 mt-0.5">
                    <Building className="w-3 h-3 text-slate-400" /> {alum.current_company}
                  </p>
                </div>
              </div>

              <div className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-white/[0.06]">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                  <span>Class of {alum.graduation_year} • {alum.degree}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{alum.location_city}, {alum.location_country}</span>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1.5">
                {alum.skills.slice(0, 4).map((s, idx) => (
                  <span key={idx} className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] text-slate-300 border border-white/[0.06]">
                    {s}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex gap-2">
                  {alum.willing_to_mentor && (
                    <span className="text-[10px] font-bold text-emerald-300 bg-emerald-400/10 px-2.5 py-0.5 rounded-full border border-emerald-400/20">
                      Open to Mentor
                    </span>
                  )}
                  {alum.willing_to_refer && (
                    <span className="text-[10px] font-bold text-sky-300 bg-sky-400/10 px-2.5 py-0.5 rounded-full border border-sky-400/20">
                      Refers
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setSelectedAlum(alum)}
                  className="px-3.5 py-1.5 rounded-xl bg-white/[0.08] text-amber-300 font-semibold text-xs hover:bg-white/[0.14] border border-white/[0.10] hover:border-amber-400/40 transition-all flex items-center gap-1"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Connection Request Modal */}
      {selectedAlum && (
        <div className="fixed inset-0 z-50 bg-[#060B18]/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card-elevated rounded-3xl max-w-md w-full p-6 space-y-4 border border-white/[0.14] specular-highlight shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <img
                  src={selectedAlum.avatar_url}
                  alt={selectedAlum.full_name}
                  className="w-12 h-12 rounded-2xl object-cover ring-1 ring-amber-400/40"
                />
                <div>
                  <h3 className="text-sm font-bold text-white">Connect with {selectedAlum.full_name}</h3>
                  <p className="text-xs text-slate-400">{selectedAlum.current_designation} at {selectedAlum.current_company}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedAlum(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {connectSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 text-center space-y-1">
                <Check className="w-6 h-6 text-emerald-400 mx-auto" />
                <div className="text-xs font-bold text-emerald-300">{connectSuccess}</div>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-300 block">
                  Add Personalized Note (Optional)
                </label>
                <textarea
                  value={connectNote}
                  onChange={(e) => setConnectNote(e.target.value)}
                  placeholder="Introduce yourself, your academic department, or why you would love to connect..."
                  rows={3}
                  className="w-full bg-white/[0.05] border border-white/[0.10] rounded-xl p-3 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
                />

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedAlum(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/[0.08]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSendConnection}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Invitation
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
