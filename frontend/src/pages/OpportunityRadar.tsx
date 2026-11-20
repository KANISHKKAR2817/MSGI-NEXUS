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
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Signature Innovation D
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Opportunity Radar: Multi-Dimensional Discovery
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Unified institutional radar ranking jobs, mentorships, research grants, and global summits with explainable match scores.
        </p>
      </div>

      {/* Target Affinity Banner */}
      <div className="glass-card-elevated rounded-2xl p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-sm shadow-amber-400/10">
            <Radar className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-amber-400">Active Radar Tuning</div>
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
                ? 'bg-amber-400/15 border border-amber-400/70 text-amber-300 shadow-sm shadow-amber-400/10'
                : 'glass-inner border border-white/[0.08] text-slate-300 hover:text-white hover:border-amber-400/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Opportunities List */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Scanning institutional radar...</div>
      ) : (
        <div className="space-y-4">
          {opportunities.map((opp) => (
            <div key={opp.id} className="glass-panel rounded-2xl p-5.5 hover:border-amber-400/30 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                    {opp.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{opp.match_score}% Match Affinity</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">{opp.title}</h3>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-slate-200">
                    <Building className="w-3.5 h-3.5 text-slate-400" /> {opp.provider}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {opp.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {opp.freshness}
                  </span>
                </div>

                <div className="p-3 rounded-xl glass-inner text-xs text-slate-300 border border-white/[0.05]">
                  <strong className="text-amber-300">Why matched: </strong>
                  {opp.explanation}
                </div>
              </div>

              <div className="flex items-center justify-end w-full md:w-auto pt-2 md:pt-0">
                <Link
                  to={opp.action_link}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center gap-1.5 shrink-0"
                >
                  Explore & Apply <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
