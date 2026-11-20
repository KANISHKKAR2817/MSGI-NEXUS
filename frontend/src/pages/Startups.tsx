import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { StartupItem } from '../types';
import {
  Rocket,
  DollarSign,
  Briefcase,
  ExternalLink,
  Users,
  Building,
  TrendingUp,
  FileText
} from 'lucide-react';

export const Startups: React.FC = () => {
  const [startups, setStartups] = useState<StartupItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.getStartups().then(res => {
      setStartups(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 08
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Startup Ecosystem & Founder Guild
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Alumni-founded deep tech ventures, venture angel syndicate access, co-founder matching, and student internships.
        </p>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading startups...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {startups.map((s) => (
            <div key={s.id} className="glass-panel rounded-2xl p-6 hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between space-y-4 group">
              <div className="flex items-start gap-4">
                <img
                  src={s.logo_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200'}
                  alt={s.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-white/[0.1] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors truncate">{s.name}</h3>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                      {s.stage}
                    </span>
                  </div>
                  <p className="text-xs text-amber-300/90 font-semibold">{s.tagline}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Founded by <strong className="text-white">{s.founder_name}</strong></p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{s.description}</p>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-white/[0.06]">
                <div className="glass-inner p-3 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Raised</div>
                  <div className="font-bold text-amber-300 text-sm mt-0.5">{s.funding_raised}</div>
                </div>
                <div className="glass-inner p-3 rounded-xl">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Hiring Status</div>
                  <div className="font-bold text-emerald-400 text-sm mt-0.5">{s.hiring_status}</div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <a
                  href={s.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-slate-400 hover:text-white font-semibold flex items-center gap-1 transition-colors"
                >
                  Visit Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => alert(`Connecting with ${s.founder_name}...`)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all"
                >
                  Contact Founder
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
