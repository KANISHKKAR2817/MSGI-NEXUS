import React, { useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  BookOpenCheck,
  Search,
  Sparkles,
  ShieldCheck,
  FileText,
  Clock,
  ArrowRight
} from 'lucide-react';

export const InstitutionalMemory: React.FC = () => {
  const { user } = useAuth();
  const [query, setQuery] = useState('What is the policy regarding international internships in Tokyo?');
  const [ragResult, setRagResult] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleQuery = async (customQ?: string) => {
    const qToRun = customQ || query;
    if (!qToRun.trim()) return;
    setIsLoading(true);
    try {
      const res = await api.queryRAG(qToRun);
      setRagResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const sampleQueries = [
    "What is the policy regarding international internships in Tokyo?",
    "What are the ABET accreditation statistics and faculty publication metrics?",
    "How does the startup incubation charter handle student intellectual property?"
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Signature Innovation E
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Institutional Memory: Permission-Aware RAG
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Grounded semantic retrieval across institutional policies, research theses, and accreditation documents with document-level security.
        </p>
      </div>

      {/* Security & Access Level Banner */}
      <div className="glass-card-elevated rounded-2xl p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ShieldCheck className="w-7 h-7 text-amber-400 shrink-0" />
          <div>
            <div className="text-xs font-bold text-white">Active Clearance Level: <span className="text-amber-300 capitalize">{user?.role || 'Guest'}</span></div>
            <div className="text-[11px] text-slate-300 mt-0.5">
              Enforcing document-level access permissions during vector retrieval, not merely after generation.
            </div>
          </div>
        </div>
        <span className="text-[10px] font-mono uppercase bg-amber-400/15 text-amber-300 px-3 py-1 rounded-full border border-amber-400/30 flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Zero Hallucination Protocol
        </span>
      </div>

      {/* Search Input */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
              placeholder="Ask any institutional question grounded in approved documents..."
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
            />
          </div>
          <button
            onClick={() => handleQuery()}
            disabled={isLoading || !query.trim()}
            className="px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-amber-400/20 disabled:opacity-50 flex items-center justify-center gap-2 transition-all shrink-0"
          >
            {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Retrieve & Ground
          </button>
        </div>

        {/* Sample queries */}
        <div className="pt-1">
          <div className="text-[10px] text-slate-400 uppercase font-bold mb-1.5 tracking-wider">Try sample institutional query:</div>
          <div className="flex flex-wrap gap-2">
            {sampleQueries.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuery(q);
                  handleQuery(q);
                }}
                className="text-[11px] text-slate-300 glass-inner border border-white/[0.06] hover:border-amber-400/40 hover:text-amber-200 rounded-xl px-3 py-1.5 text-left transition-all"
              >
                "{q}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RAG Results & Citations */}
      {ragResult && (
        <div className="space-y-6 animate-in fade-in">
          {/* Grounded Synthesis */}
          <div className="glass-panel p-6 rounded-2xl space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Verified Institutional Answer
            </div>
            <div className="text-xs sm:text-sm text-slate-200 leading-relaxed glass-inner p-4.5 rounded-xl border border-white/[0.06] whitespace-pre-wrap">
              {ragResult.grounded_response}
            </div>
          </div>

          {/* Source Citations */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs">
              <h3 className="font-bold text-white uppercase tracking-wider">
                Verifiable Source Citations ({ragResult.citations.length})
              </h3>
              <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Permission Filter: PASSED
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ragResult.citations.map((cite: any, idx: number) => (
                <div key={idx} className="glass-panel p-5 rounded-xl space-y-2.5 hover:border-amber-400/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                      <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      {cite.title}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20 shrink-0">
                      Score: {cite.score}
                    </span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">
                    Citation: {cite.citation} • Category: {cite.category}
                  </div>
                  <p className="text-xs text-slate-300 italic glass-inner p-3 rounded-lg border border-white/[0.06]">
                    "{cite.text.slice(0, 240)}..."
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
