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
  Send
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
              Module 01
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
              Global Alumni Network
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Verified institutional directory across 52 countries. Connect, explore career paths, and build lifelong relationships.
          </p>
        </div>
      </div>

      {/* AI Alumni Recommendations */}
      {recommendations.length > 0 && (
        <div className="bg-gradient-to-r from-navy-950 to-navy-900 rounded-2xl border border-gold-500/30 p-5 text-white shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-gold-300">
                Alumni Discovery Agent: Tailored Matches
              </h3>
            </div>
            <span className="text-[10px] text-slate-400">Explainable Graph Match</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {recommendations.slice(0, 3).map((rec, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-navy-900/80 border border-slate-800 hover:border-gold-500/40 transition-all space-y-2">
                <div className="flex items-start gap-3">
                  <img
                    src={rec.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'}
                    alt={rec.full_name}
                    className="w-10 h-10 rounded-full object-cover border border-gold-500/40 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white truncate">{rec.full_name}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                    </div>
                    <div className="text-[11px] text-slate-300 truncate">{rec.designation}</div>
                    <div className="text-[10px] text-gold-400">{rec.company} • {rec.location}</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 italic bg-navy-950 p-2 rounded border border-slate-800/60">
                  "{rec.explanation}"
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-bold text-emerald-400">{rec.match_score}% Compatibility</span>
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
                    className="text-[11px] font-bold text-gold-400 hover:text-gold-300 flex items-center gap-1"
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
      <form onSubmit={handleSearchSubmit} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, company (Sony, DeepMind), designation, or skills..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-navy-700"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-navy-700"
          >
            <option value="">All Countries</option>
            <option value="Japan">Japan (Tokyo)</option>
            <option value="United Kingdom">United Kingdom (London)</option>
            <option value="United States">United States (San Francisco)</option>
            <option value="Singapore">Singapore</option>
            <option value="India">India (Bengaluru)</option>
          </select>

          <label className="flex items-center gap-1.5 text-xs text-slate-700 font-medium cursor-pointer px-2 py-2">
            <input
              type="checkbox"
              checked={mentorOnly}
              onChange={(e) => setMentorOnly(e.target.checked)}
              className="rounded text-navy-800 focus:ring-navy-800"
            />
            Mentors Only
          </label>

          <button
            type="submit"
            className="px-4 py-2 bg-navy-950 text-white rounded-lg text-xs font-semibold hover:bg-navy-900 transition-colors shrink-0"
          >
            Filter
          </button>
        </div>
      </form>

      {/* Alumni Directory Grid */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading verified alumni directory...</div>
      ) : alumni.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-xs text-slate-500">
          No alumni matched your filters. Try clearing your query.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {alumni.map((alum) => (
            <div key={alum.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all space-y-3">
              <div className="flex items-start gap-3">
                <img
                  src={alum.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                  alt={alum.full_name}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-navy-950 truncate">{alum.full_name}</h3>
                    <ShieldCheck className="w-4 h-4 text-gold-600 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-700 font-semibold truncate">{alum.current_designation}</p>
                  <p className="text-xs text-navy-800 font-medium flex items-center gap-1 mt-0.5">
                    <Building className="w-3 h-3 text-slate-400" /> {alum.current_company}
                  </p>
                </div>
              </div>

              <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                  <span>Class of {alum.graduation_year} • {alum.degree}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{alum.location_city}, {alum.location_country}</span>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1">
                {alum.skills.slice(0, 4).map((s, idx) => (
                  <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {s}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="flex gap-2">
                  {alum.willing_to_mentor && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Open to Mentor
                    </span>
                  )}
                  {alum.willing_to_refer && (
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      Refers
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setSelectedAlum(alum)}
                  className="px-3 py-1.5 rounded-lg bg-navy-950 text-gold-300 font-semibold text-xs hover:bg-navy-900 transition-colors flex items-center gap-1"
                >
                  <UserPlus className="w-3 h-3" /> Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Connection Request Modal */}
      {selectedAlum && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200">
            <div className="flex items-center gap-3">
              <img
                src={selectedAlum.avatar_url}
                alt={selectedAlum.full_name}
                className="w-12 h-12 rounded-xl object-cover border border-gold-500/30"
              />
              <div>
                <h3 className="text-sm font-bold text-navy-950">Connect with {selectedAlum.full_name}</h3>
                <p className="text-xs text-slate-500">{selectedAlum.current_designation} at {selectedAlum.current_company}</p>
              </div>
            </div>

            {connectSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
                <Check className="w-6 h-6 text-emerald-600 mx-auto" />
                <div className="text-xs font-bold text-emerald-800">{connectSuccess}</div>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-700 block">
                  Add Personalized Note (Optional)
                </label>
                <textarea
                  value={connectNote}
                  onChange={(e) => setConnectNote(e.target.value)}
                  placeholder="Introduce yourself, your academic department, or why you would love to connect..."
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-navy-700"
                />

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedAlum(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSendConnection}
                    className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 flex items-center gap-1.5"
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
