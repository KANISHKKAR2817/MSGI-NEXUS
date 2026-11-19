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
  Building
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
              Module 02
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
              Global Connect: Worldwide Alumni Hubs
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Worldwide geographical networking, active regional chapters, and international mobility support.
          </p>
        </div>
      </div>

      {/* Global Analytics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-navy-950 text-white rounded-xl p-4 border border-gold-500/30 shadow-md">
          <div className="text-slate-400 text-xs">Active Global Chapters</div>
          <div className="text-2xl font-bold text-gold-400 mt-1">{stats?.total_active_chapters || 5} Hubs</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Across 4 Continents</div>
        </div>
        <div className="bg-navy-950 text-white rounded-xl p-4 border border-gold-500/30 shadow-md">
          <div className="text-slate-400 text-xs">Countries Represented</div>
          <div className="text-2xl font-bold text-white mt-1">{stats?.countries_represented || 32}+</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">Global Alumni Footprint</div>
        </div>
        <div className="bg-navy-950 text-white rounded-xl p-4 border border-gold-500/30 shadow-md">
          <div className="text-slate-400 text-xs">Total International Alumni</div>
          <div className="text-2xl font-bold text-white mt-1">{stats?.global_alumni_count?.toLocaleString() || '14,250'}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Verified Institutional Base</div>
        </div>
        <div className="bg-navy-950 text-white rounded-xl p-4 border border-gold-500/30 shadow-md">
          <div className="text-slate-400 text-xs">Top Regional Cluster</div>
          <div className="text-2xl font-bold text-gold-400 mt-1">Tokyo (1,450)</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Robotics & AI Gateway</div>
        </div>
      </div>

      {/* Interactive Global Chapter Map Visualization */}
      <div className="bg-navy-950 rounded-2xl border border-gold-500/30 p-6 text-white shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-gold-400" />
            <h3 className="text-sm font-bold text-white">Interactive Geographical Distribution</h3>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Geospatial Coordinates Synced</span>
        </div>

        {/* Stylized Node-Map of Global Cities */}
        <div className="relative h-64 sm:h-72 w-full bg-navy-900/60 rounded-xl border border-slate-800/80 p-4 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-3 h-full items-center">
            {chapters.map((ch) => (
              <div
                key={ch.id}
                onClick={() => setSelectedChapter(ch)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedChapter?.id === ch.id
                    ? 'bg-gold-500/20 border-gold-400 shadow-lg ring-1 ring-gold-400/50'
                    : 'bg-navy-950/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white">{ch.city}</span>
                  <MapPin className={`w-3.5 h-3.5 ${selectedChapter?.id === ch.id ? 'text-gold-400' : 'text-slate-500'}`} />
                </div>
                <div className="text-[11px] text-slate-400">{ch.country}</div>
                <div className="text-[10px] text-gold-400 font-bold mt-2">
                  {ch.member_count} Members
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Chapter Inspector */}
        {selectedChapter && (
          <div className="bg-navy-900 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-start">
            <img
              src={selectedChapter.banner_url || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600'}
              alt={selectedChapter.name}
              className="w-full md:w-56 h-36 rounded-xl object-cover border border-slate-700 shrink-0"
            />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-white">{selectedChapter.name}</h4>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 border border-gold-500/40">
                  {selectedChapter.continent}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedChapter.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-500">Chapter Lead:</span>{' '}
                  <span className="text-white font-medium">{selectedChapter.lead_alumni_name}</span>
                </div>
                <div>
                  <span className="text-slate-500">Coordinates:</span>{' '}
                  <span className="text-gold-400 font-mono">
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
