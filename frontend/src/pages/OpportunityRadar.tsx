import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { OpportunityRadarItem } from '../types';
import { Link } from 'react-router-dom';
import {
  Radar,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
  Clock,
  MapPin,
  Building
} from 'lucide-react';

export const OpportunityRadar: React.FC = () => {
  const [opportunities, setOpportunities] = useState<OpportunityRadarItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [targetAffinity, setTargetAffinity] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchRadar = () => {
    setIsLoading(true);
    api.getOpportunityRadar(selectedCategory || undefined).then(res => {
      setOpportunities(res.items);
      setTargetAffinity(res.target_affinity);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchRadar();
  }, [selectedCategory]);

  const categories = [
    'All Categories',
    'Career Opportunity',
    'Intelligent Mentorship',
    'Research Collaboration',
    'Institutional Conference',
    'Endowment Scholarship'
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Signature Innovation D
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Opportunity Radar: Multi-Dimensional Discovery
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Unified institutional radar ranking jobs, mentorships, research grants, and global summits with explainable match scores.
        </p>
      </div>

      {/* Target Affinity Banner */}
      <div className="bg-navy-950 rounded-2xl border border-gold-500/30 p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400">
            <Radar className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-gold-400">Active Radar Tuning</div>
            <div className="text-sm font-bold text-white">{targetAffinity || 'AI Engineering • Tokyo, Japan'}</div>
          </div>
        </div>
        <span className="text-xs text-slate-400">
          Ranked by Eligibility, Freshness, and Skill Compatibility
        </span>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat === 'All Categories' ? '' : cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              (cat === 'All Categories' && !selectedCategory) || selectedCategory === cat
                ? 'bg-navy-950 text-gold-300 border border-gold-500/40 shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Opportunities List */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Scanning institutional radar...</div>
      ) : (
        <div className="space-y-4">
          {opportunities.map((opp) => (
            <div key={opp.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-gold-50 text-gold-700 border border-gold-200">
                    {opp.category}
                  </span>
                  <span className="text-xs text-slate-400">• {opp.freshness}</span>
                </div>
                <h3 className="text-sm font-bold text-navy-950">{opp.title}</h3>
                <div className="text-xs text-slate-600 font-medium">
                  {opp.provider} • <span className="text-slate-400">{opp.location}</span>
                </div>
                <p className="text-xs text-slate-500 italic bg-slate-50 p-2 rounded-lg border border-slate-100 max-w-2xl">
                  Match Reason: "{opp.explanation}"
                </p>
              </div>

              <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                <div className="text-right">
                  <div className="text-xs text-slate-400">Match Index</div>
                  <div className="text-xl font-extrabold text-gold-600">{opp.match_score}%</div>
                </div>
                <Link
                  to={opp.action_link}
                  className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors flex items-center gap-1.5 shrink-0 shadow-sm"
                >
                  Engage Opportunity <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
