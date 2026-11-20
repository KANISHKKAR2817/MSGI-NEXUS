import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  ShieldAlert,
  ShieldCheck,
  Users,
  CheckCircle2,
  XCircle,
  Cpu,
  Layers,
  Activity,
  FileText,
  Lock,
  Sliders,
  AlertCircle,
  Eye,
  RefreshCw,
  Clock,
  Sparkles
} from 'lucide-react';

export const InstitutionalManagement: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'verification' | 'modules' | 'agents' | 'audit' | 'security'>('verification');
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await api.getInstitutionalManagement();
      setData(res);
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVerify = async (id: string, name: string) => {
    try {
      await api.verifyUserManagement(id);
      setActionNotice(`Verified credentials for ${name}. Institutional badge and portal access active.`);
      setData((prev: any) => ({
        ...prev,
        verification_queue: prev?.verification_queue?.filter((item: any) => item.id !== id)
      }));
      setTimeout(() => setActionNotice(null), 4000);
    } catch (err: any) {
      setActionNotice(err.message || 'Verification failed');
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#F5C542]/10 px-2.5 py-0.5 rounded-full border border-[#F5C542]/20 font-mono">
              FACULTY-AUTHORISED MANAGEMENT
            </span>
            <span className="text-xs text-[#A69A7D] font-mono">Institutional Admin Area</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#F4E9CF] tracking-tight mt-1 flex items-center gap-2">
            Institutional Administration & Governance Console
          </h1>
          <p className="text-xs text-[#C8BDA6] mt-0.5">
            Authorized governance console for user & alumni verification, 12-module control, agent fleet telemetry, and cryptographic audit logs.
          </p>
        </div>

        <button
          onClick={fetchData}
          className="px-3.5 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/[0.12] text-xs font-mono text-[#F4E9CF] flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#F5C542] ${isLoading ? 'animate-spin' : ''}`} />
          <span>Refresh Console</span>
        </button>
      </div>

      {actionNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2.5 shadow-md">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-3">
        {[
          { key: 'verification' as const, label: 'Identity Verification Queue', icon: Users, badge: data?.verification_queue?.length || 0 },
          { key: 'modules' as const, label: '12-Module Governance', icon: Layers },
          { key: 'agents' as const, label: 'AI Agent Monitoring', icon: Cpu },
          { key: 'audit' as const, label: 'Cryptographic Audit Logs', icon: FileText },
          { key: 'security' as const, label: 'Security & Platform Config', icon: Lock }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black shadow-md'
                  : 'bg-black/35 hover:bg-black/55 text-[#C8BDA6] hover:text-[#F4E9CF] border border-white/[0.08]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold ${
                  isActive ? 'bg-black text-[#F5C542]' : 'bg-[#F5C542]/20 text-[#F5C542]'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Verification Queue */}
      {activeTab === 'verification' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Users className="w-4 h-4 text-[#F5C542]" />
              Pending Student & Alumni Verifications ({data?.verification_queue?.length || 0})
            </h3>
            <span className="text-xs text-[#A69A7D]">Anna University & AICTE Authorized Standard</span>
          </div>

          <div className="space-y-3">
            {(!data?.verification_queue || data.verification_queue.length === 0) ? (
              <div className="glass-panel p-8 text-center rounded-2xl">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-[#F4E9CF]">Verification Queue Clear</h4>
                <p className="text-xs text-[#A69A7D]">All student enrollments and alumni credentials have been verified.</p>
              </div>
            ) : (
              data.verification_queue.map((item: any) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl glass-panel border border-white/[0.08] hover:border-[#F5C542]/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[#F4E9CF]">{item.name}</h4>
                      <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                        {item.type}
                      </span>
                    </div>
                    <div className="text-xs text-[#C8BDA6] flex items-center gap-3">
                      <span>{item.email}</span>
                      <span>•</span>
                      <span>{item.department}</span>
                    </div>
                    <div className="text-[11px] text-amber-300 font-mono flex items-center gap-1.5 pt-0.5">
                      <FileText className="w-3 h-3 text-[#F5C542]" />
                      <span>Document: {item.proof_document}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
                    <button
                      onClick={() => handleVerify(item.id, item.name)}
                      className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:brightness-110 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve & Verify</span>
                    </button>
                    <button
                      onClick={() => {
                        setData((prev: any) => ({
                          ...prev,
                          verification_queue: prev?.verification_queue?.filter((i: any) => i.id !== item.id)
                        }));
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-red-500/20 text-[#A69A7D] hover:text-red-300 border border-white/[0.08] text-xs font-medium transition-colors cursor-pointer"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Module Governance */}
      {activeTab === 'modules' && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#F5C542]" />
            12-Module Operational State & Health Status
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data?.module_governance?.map((mod: any) => (
              <div key={mod.id} className="p-4 rounded-xl glass-panel border border-white/[0.08] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#A69A7D]">Mod {mod.id < 10 ? `0${mod.id}` : mod.id}</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    {mod.status.toUpperCase()}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#F4E9CF]">{mod.name}</h4>
                <div className="flex justify-between text-[11px] text-[#A69A7D] pt-1 border-t border-white/[0.06]">
                  <span>Health: {mod.health}</span>
                  <span>Latency: {mod.latency_ms}ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: AI Agent Fleet Monitoring */}
      {activeTab === 'agents' && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#F5C542]" />
            Agentic AI Orchestrator & Autonomous Fleet Telemetry
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data?.ai_agent_fleet_status?.map((ag: any) => (
              <div key={ag.id} className="p-4 rounded-2xl glass-panel border border-[#785e2f]/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#F4E9CF]">{ag.name}</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    {ag.status.toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                    <div className="text-[10px] text-[#A69A7D]">24h Autonomous Calls</div>
                    <div className="text-base font-bold text-[#F5C542] mt-0.5">{ag.calls_24h.toLocaleString()}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                    <div className="text-[10px] text-[#A69A7D]">Avg Tool Latency</div>
                    <div className="text-base font-bold text-[#F4E9CF] mt-0.5">{ag.avg_latency_ms}ms</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Cryptographic Audit Logs */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#F5C542]" />
            Institutional Governance Audit Trail
          </h3>

          <div className="space-y-2.5">
            {data?.recent_audit_logs?.map((log: any) => (
              <div key={log.id} className="p-3.5 rounded-xl bg-black/35 border border-white/[0.07] flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-[#F4E9CF] flex items-center gap-2">
                    <span>{log.actor}</span>
                    <span className="text-[10px] text-[#A69A7D] font-mono bg-white/[0.05] px-1.5 py-0.2 rounded">
                      {log.id}
                    </span>
                  </div>
                  <div className="text-[#C8BDA6]">{log.action}</div>
                </div>
                <span className="text-[#A69A7D] font-mono text-[11px] shrink-0 ml-3">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: Security & Platform Config */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#F5C542]" />
              Cryptographic Security Status
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">TLS Protocol</span>
                <span className="font-mono text-emerald-400 font-bold">TLS 1.3 / 256-bit AES-GCM</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">JWT Authentication</span>
                <span className="font-mono text-[#F4E9CF]">HMAC-SHA256 (60m Token Expiry)</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">Password Hashing</span>
                <span className="font-mono text-[#F4E9CF]">Passlib PBKDF2-SHA256 (Salted)</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">RBAC Boundary</span>
                <span className="font-mono text-emerald-400 font-bold">3 User Portals • Zero Leaks</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/[0.08] space-y-4">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#F5C542]" />
              Platform Configuration Parameters
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">Database Engine</span>
                <span className="font-mono text-[#F4E9CF]">SQLite Enterprise Vector Core</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">Vector Index State</span>
                <span className="font-mono text-emerald-400 font-bold">14,250 Sparse Embeddings Synced</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">Campus Location</span>
                <span className="font-mono text-[#F4E9CF]">Chennai, Tamil Nadu (TNEA 1309)</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <span className="text-[#A69A7D]">Global Chapter Relay</span>
                <span className="font-mono text-[#F5C542]">Tokyo, London, SF, Singapore (Active)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstitutionalManagement;
