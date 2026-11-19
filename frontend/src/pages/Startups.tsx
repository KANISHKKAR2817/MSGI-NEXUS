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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 08
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Startup Ecosystem & Founder Guild
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Alumni-founded deep tech ventures, venture angel syndicate access, co-founder matching, and student internships.
        </p>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading startups...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {startups.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all flex flex-col justify-between space-y-4">
              <div className="flex items-start gap-4">
                <img
                  src={s.logo_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200'}
                  alt={s.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-navy-950 truncate">{s.name}</h3>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-gold-50 text-gold-700 border border-gold-200">
                      {s.stage}
                    </span>
                  </div>
                  <p className="text-xs text-gold-700 font-semibold">{s.tagline}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Founded by <strong>{s.founder_name}</strong></p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{s.description}</p>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Raised</div>
                  <div className="font-bold text-navy-950">{s.funding_raised}</div>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Hiring Status</div>
                  <div className="font-bold text-emerald-700">{s.hiring_status}</div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <a
                  href={s.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-slate-600 hover:text-navy-900 font-semibold flex items-center gap-1"
                >
                  Visit Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => alert(`Connecting with ${s.founder_name}...`)}
                  className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors shadow-sm"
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
