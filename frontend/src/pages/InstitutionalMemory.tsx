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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Signature Innovation E
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Institutional Memory: Permission-Aware RAG
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Grounded semantic retrieval across institutional policies, research theses, and accreditation documents with document-level security.
        </p>
      </div>

      {/* Security & Access Level Banner */}
      <div className="bg-navy-950 rounded-2xl border border-gold-500/30 p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-gold-400 shrink-0" />
          <div>
            <div className="text-xs font-bold text-white">Active Clearance Level: <span className="text-gold-400 capitalize">{user?.role || 'Guest'}</span></div>
            <div className="text-[11px] text-slate-300">
              Enforcing document-level access permissions during vector retrieval, not merely after generation.
            </div>
          </div>
        </div>
        <span className="text-[10px] font-mono uppercase bg-gold-500/10 text-gold-400 px-2.5 py-1 rounded border border-gold-500/30">
          Zero Hallucination Protocol
        </span>
      </div>

      {/* Search Input */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
              placeholder="Ask any institutional question grounded in approved documents..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-navy-700"
            />
          </div>
          <button
            onClick={() => handleQuery()}
            disabled={isLoading || !query.trim()}
            className="px-6 py-3 bg-navy-950 text-gold-300 font-bold text-xs rounded-xl hover:bg-navy-900 disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm"
          >
            {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Retrieve & Ground
          </button>
        </div>

        {/* Sample queries */}
        <div className="pt-1">
          <div className="text-[10px] text-slate-400 uppercase font-bold mb-1.5">Try sample institutional query:</div>
          <div className="flex flex-wrap gap-1.5">
            {sampleQueries.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuery(q);
                  handleQuery(q);
                }}
                className="text-[11px] text-slate-600 bg-slate-50 hover:bg-navy-50 hover:text-navy-900 border border-slate-200 rounded-lg px-2.5 py-1 text-left"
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
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900">
              <Sparkles className="w-4 h-4 text-gold-600" />
              Verified Institutional Answer
            </div>
            <div className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-wrap">
              {ragResult.grounded_response}
            </div>
          </div>

          {/* Source Citations */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <h3 className="font-bold text-navy-950 uppercase tracking-wider">
                Verifiable Source Citations ({ragResult.citations.length})
              </h3>
              <span className="text-[11px] text-slate-500 font-mono">Permission Filter: PASSED</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ragResult.citations.map((cite: any, idx: number) => (
                <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-950 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-gold-600" />
                      {cite.title}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-gold-700 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">
                      Score: {cite.score}
                    </span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">
                    Citation: {cite.citation} • Category: {cite.category}
                  </div>
                  <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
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
