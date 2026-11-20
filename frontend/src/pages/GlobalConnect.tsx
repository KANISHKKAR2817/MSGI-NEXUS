import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { GlobalChapter } from '../types';
import {
  Globe,
  MapPin,
  Users,
  Compass,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Building,
  Sparkles
} from 'lucide-react';

export const GlobalConnect: React.FC = () => {
  const [chapters, setChapters] = useState<GlobalChapter[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [selectedChapter, setSelectedChapter] = useState<GlobalChapter | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getChapters(), api.getGlobalStats()]).then(([ch, st]) => {
      setChapters(ch);
      setStats(st);
      if (ch.length > 0) setSelectedChapter(ch[0]);
      setIsLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
              Module 02
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              Global Connect: Worldwide Alumni Hubs
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Worldwide geographical networking, active regional chapters, and international mobility support.
          </p>
        </div>
      </div>

      {/* Global Analytics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-4.5 space-y-1">
          <div className="text-slate-400 text-xs">Active Global Chapters</div>
          <div className="text-2xl font-bold text-amber-300 mt-1">{stats?.total_active_chapters || 5} Hubs</div>
          <div className="text-[10px] text-slate-400">Across 4 Continents</div>
        </div>
        <div className="glass-panel rounded-2xl p-4.5 space-y-1">
          <div className="text-slate-400 text-xs">Countries Represented</div>
          <div className="text-2xl font-bold text-white mt-1">{stats?.countries_represented || 32}+</div>
          <div className="text-[10px] text-emerald-400 font-medium">Global Alumni Footprint</div>
        </div>
        <div className="glass-panel rounded-2xl p-4.5 space-y-1">
          <div className="text-slate-400 text-xs">Total International Alumni</div>
          <div className="text-2xl font-bold text-white mt-1">{stats?.global_alumni_count?.toLocaleString() || '14,250'}</div>
          <div className="text-[10px] text-slate-400">Verified Institutional Base</div>
        </div>
        <div className="glass-panel rounded-2xl p-4.5 space-y-1">
          <div className="text-slate-400 text-xs">Top Regional Cluster</div>
          <div className="text-2xl font-bold text-amber-300 mt-1">Tokyo (1,450)</div>
          <div className="text-[10px] text-sky-400 font-medium">Robotics & AI Gateway</div>
        </div>
      </div>

      {/* Interactive Global Chapter Map Visualization */}
      <div className="glass-card-elevated rounded-2xl p-6 text-white space-y-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold text-white">Interactive Geographical Distribution</h3>
          </div>
          <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Geospatial Coordinates Synced
          </span>
        </div>

        {/* Stylized Node-Map of Global Cities */}
        <div className="relative h-64 sm:h-72 w-full glass-inner rounded-xl p-4 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-3 h-full items-center">
            {chapters.map((ch) => (
              <div
                key={ch.id}
                onClick={() => setSelectedChapter(ch)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                  selectedChapter?.id === ch.id
                    ? 'bg-amber-400/15 border-amber-400/80 shadow-lg shadow-amber-400/10 ring-1 ring-amber-400/50'
                    : 'bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.06] hover:border-amber-400/30'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-white">{ch.city}</span>
                  <MapPin className={`w-3.5 h-3.5 ${selectedChapter?.id === ch.id ? 'text-amber-400' : 'text-slate-500'}`} />
                </div>
                <div className="text-[11px] text-slate-400">{ch.country}</div>
                <div className="text-[10px] text-amber-300 font-bold mt-2 flex items-center gap-1">
                  <Users className="w-3 h-3 text-amber-400" />
                  {ch.member_count} Members
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Chapter Inspector */}
        {selectedChapter && (
          <div className="glass-panel border-white/[0.1] rounded-xl p-5 flex flex-col md:flex-row gap-5 items-start">
            <img
              src={selectedChapter.banner_url || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600'}
              alt={selectedChapter.name}
              className="w-full md:w-56 h-36 rounded-xl object-cover border border-white/[0.1] shrink-0"
            />
            <div className="flex-1 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-white">{selectedChapter.name}</h4>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/30">
                  {selectedChapter.continent}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedChapter.description}</p>
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400 pt-2 border-t border-white/[0.08]">
                <div>
                  <span className="text-slate-400">Chapter Lead:</span>{' '}
                  <span className="text-white font-medium">{selectedChapter.lead_alumni_name}</span>
                </div>
                <div>
                  <span className="text-slate-400">Coordinates:</span>{' '}
                  <span className="text-amber-300 font-mono">
                    {selectedChapter.coordinates.lat.toFixed(2)}, {selectedChapter.coordinates.lng.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
