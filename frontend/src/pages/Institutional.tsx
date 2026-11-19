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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 12
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Institutional Intelligence & Executive Governance
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Comprehensive placement analytics, international accreditation data, and institutional documents.
        </p>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs text-slate-500 mb-1">Global Placement Rate</div>
          <div className="text-2xl font-bold text-navy-950">{data?.metrics?.placement_rate_percent || 94.6}%</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">Top decile engineering metric</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs text-slate-500 mb-1">Verified Alumni Base</div>
          <div className="text-2xl font-bold text-navy-950">{data?.metrics?.verified_alumni_network?.toLocaleString() || '14,250'}</div>
          <div className="text-[11px] text-slate-500 mt-1">Spanning 32 nations</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs text-slate-500 mb-1">Venture Funding Raised</div>
          <div className="text-2xl font-bold text-gold-600">{data?.metrics?.venture_funding_raised || '$18.4M'}</div>
          <div className="text-[11px] text-slate-500 mt-1">By MSGI alumni founders</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs text-slate-500 mb-1">Active Mentorship Pairs</div>
          <div className="text-2xl font-bold text-navy-950">{data?.metrics?.active_mentorship_pairs || 480}</div>
          <div className="text-[11px] text-slate-500 mt-1">Cross-continental matches</div>
        </div>
      </div>

      {/* Top Employing Companies & Regional Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-navy-800" />
            Top Institutional Employers
          </h3>
          <div className="space-y-3">
            {data?.top_employing_companies?.map((comp: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between text-xs p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-bold text-navy-900">{comp.name}</span>
                <span className="font-semibold text-gold-700">{comp.alumni_count} Alumni Employed</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-navy-950 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gold-600" />
            Regional Career Distribution
          </h3>
          <div className="space-y-3">
            {data?.placement_by_geography?.map((geo: any, idx: number) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-700">{geo.region}</span>
                  <span className="text-navy-950">{geo.percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div className="bg-navy-900 h-full rounded-full" style={{ width: `${geo.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Official Institutional Documents Repository */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-navy-800" />
            <h3 className="text-sm font-bold text-navy-950">Approved Institutional Policies & Accreditation Reports</h3>
          </div>
          <span className="text-xs text-slate-500">Synced to Institutional Memory RAG</span>
        </div>

        <div className="space-y-3">
          {docs.map((doc) => (
            <div key={doc.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-navy-950">{doc.title}</h4>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-navy-100 text-navy-800">
                    {doc.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">{doc.summary}</p>
                <div className="text-[10px] text-slate-400">Author: {doc.author}</div>
              </div>
              <button
                onClick={() => alert(`Downloading verified document: ${doc.title}`)}
                className="px-3.5 py-1.5 rounded-lg bg-navy-950 text-gold-300 font-semibold text-xs hover:bg-navy-900 flex items-center gap-1.5 shrink-0"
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
