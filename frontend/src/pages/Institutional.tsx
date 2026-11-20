import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  Building2,
  TrendingUp,
  Award,
  Users,
  FileText,
  Download,
  ShieldCheck,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

export const Institutional: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [docs, setDocs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getInstitutionalAnalytics(), api.getDocuments()]).then(([d, dc]) => {
      setData(d);
      setDocs(dc);
      setIsLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 12
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Institutional Intelligence & Executive Governance
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Comprehensive placement analytics, international accreditation data, and institutional documents.
        </p>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl space-y-1">
          <div className="text-xs text-slate-400 mb-1">Global Placement Rate</div>
          <div className="text-2xl font-bold text-amber-300">{data?.metrics?.placement_rate_percent || 94.6}%</div>
          <div className="text-[11px] text-emerald-400 font-semibold mt-1">Top decile engineering metric</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl space-y-1">
          <div className="text-xs text-slate-400 mb-1">Verified Alumni Base</div>
          <div className="text-2xl font-bold text-white">{data?.metrics?.verified_alumni_network?.toLocaleString() || '14,250'}</div>
          <div className="text-[11px] text-slate-400 mt-1">Spanning 32 nations</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl space-y-1">
          <div className="text-xs text-slate-400 mb-1">Venture Funding Raised</div>
          <div className="text-2xl font-bold text-amber-300">{data?.metrics?.venture_funding_raised || '$18.4M'}</div>
          <div className="text-[11px] text-slate-400 mt-1">By MSGI alumni founders</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl space-y-1">
          <div className="text-xs text-slate-400 mb-1">Active Mentorship Pairs</div>
          <div className="text-2xl font-bold text-white">{data?.metrics?.active_mentorship_pairs || 480}</div>
          <div className="text-[11px] text-sky-400 font-medium mt-1">Cross-continental matches</div>
        </div>
      </div>

      {/* Top Employing Companies & Regional Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-400" />
            Top Institutional Employers
          </h3>
          <div className="space-y-3">
            {data?.top_employing_companies?.map((comp: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between text-xs p-3.5 rounded-xl glass-inner">
                <span className="font-bold text-white">{comp.name}</span>
                <span className="font-semibold text-amber-300">{comp.alumni_count} Alumni Employed</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            Regional Career Distribution
          </h3>
          <div className="space-y-3.5">
            {data?.placement_by_geography?.map((geo: any, idx: number) => (
              <div key={idx} className="space-y-1.5 text-xs">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-300">{geo.region}</span>
                  <span className="text-white font-mono">{geo.percentage}%</span>
                </div>
                <div className="w-full bg-white/[0.08] rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-400 to-sky-400 h-full rounded-full" style={{ width: `${geo.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Official Institutional Documents Repository */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white">Approved Institutional Policies & Accreditation Reports</h3>
          </div>
          <span className="text-xs text-slate-400">Synced to Institutional Memory RAG</span>
        </div>

        <div className="space-y-3">
          {docs.map((doc) => (
            <div key={doc.id} className="p-4 rounded-xl glass-inner flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-amber-400/30 transition-all">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white">{doc.title}</h4>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/[0.06] text-amber-300 border border-white/[0.08]">
                    {doc.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{doc.summary}</p>
                <div className="text-[10px] text-slate-500">Author: {doc.author}</div>
              </div>
              <button
                onClick={() => alert(`Downloading verified document: ${doc.title}`)}
                className="px-3.5 py-1.5 rounded-xl glass-inner text-amber-300 hover:text-white font-semibold text-xs border border-white/[0.08] hover:border-amber-400/30 flex items-center gap-1.5 shrink-0 transition-all"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
