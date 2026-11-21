import React, { useState } from 'react';
import { api } from '../../services/api';
import { AgentWorkflowState } from '../../types';
import {
  Sparkles,
  X,
  Send,
  Cpu,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Terminal
} from 'lucide-react';

export const FloatingAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [goal, setGoal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [workflow, setWorkflow] = useState<AgentWorkflowState | null>(null);
  const [activeStepTab, setActiveStepTab] = useState<number>(0);

  const handleLaunch = async (customGoal?: string) => {
    const promptToRun = customGoal || goal;
    if (!promptToRun.trim()) return;
    setIsLoading(true);
    try {
      const res = await api.createWorkflow(promptToRun);
      setWorkflow(res);
      setActiveStepTab(0);
    } catch (err) {
      console.error('Workflow creation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (approved: boolean) => {
    if (!workflow) return;
    setIsLoading(true);
    try {
      const res = await api.approveWorkflow(workflow.workflow_id, approved);
      setWorkflow(res);
    } catch (err) {
      console.error('Approval failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const presetGoals = [
    "I am an IT student. I want to become an AI engineer in Japan. Help me prepare.",
    "Find verified alumni in London working in Deep Learning for mentorship.",
    "Match my resume against active Tokyo AI robotics opportunities."
  ];

  return (
    <>
      {/* Floating Trigger Button: Frosted Obsidian Glass Pill with Breathing Gold Pulse */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#0B1328]/80 backdrop-blur-2xl border border-amber-400/35 shadow-[0_8px_32px_rgba(212,175,55,0.18)] hover:border-amber-400/60 hover:shadow-[0_8px_36px_rgba(212,175,55,0.30)] hover:scale-105 active:scale-95 transition-all group"
      >
        <div className="relative flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_10px_#D4AF37]" />
        </div>
        <div className="w-7 h-7 rounded-full bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 group-hover:rotate-12 transition-transform">
          <Sparkles className="w-4 h-4 text-amber-400" />
        </div>
        <div className="text-left hidden sm:block">
          <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest leading-none">NEXUS AI</div>
          <div className="text-xs font-semibold text-white">Autonomous Agent</div>
        </div>
      </button>

      {/* Drawer / Modal Window */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-[#060B18]/70 backdrop-blur-md flex items-end sm:items-center justify-end sm:justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="glass-card-elevated rounded-t-3xl sm:rounded-3xl w-full sm:max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border border-white/[0.14] specular-highlight">
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-white/[0.08] flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shadow-sm">
                  <Cpu className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    MSGI Autonomous AI Command Centre
                    <span className="text-[10px] font-mono uppercase bg-amber-400/10 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/25">
                      Multi-Agent
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">12 Coordinated Specialized Agents with State Checkpoints</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Natural Language Prompt Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-amber-300/90 uppercase tracking-wider block">
                  Describe Complex Institutional Goal
                </label>
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleLaunch()}
                    placeholder="e.g. I am an IT student. I want to become an AI engineer in Japan. Help me prepare."
                    className="flex-1 bg-white/[0.05] border border-white/[0.10] rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/15 transition-all shadow-inner"
                  />
                  <button
                    onClick={() => handleLaunch()}
                    disabled={isLoading || !goal.trim()}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#F3D578] text-[#060B18] font-bold rounded-xl text-xs hover:brightness-110 disabled:opacity-50 transition-all flex items-center gap-2 shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                  >
                    {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Plan & Execute
                  </button>
                </div>

                {/* Preset Goals Quick Select */}
                {!workflow && (
                  <div className="pt-2">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold mb-1.5">Or try a benchmark prompt:</div>
                    <div className="flex flex-wrap gap-2">
                      {presetGoals.map((g, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setGoal(g);
                            handleLaunch(g);
                          }}
                          className="glass-inner rounded-lg px-3 py-1.5 text-[11px] text-slate-300 hover:text-amber-200 hover:border-amber-400/40 text-left transition-all"
                        >
                          "{g}"
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Live Multi-Agent Workflow Execution View */}
              {workflow && (
                <div className="space-y-4 pt-3 border-t border-white/[0.08] animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">Workflow Status:</span>{' '}
                      <span className={`text-xs font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        workflow.status === 'completed'
                          ? 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/30'
                          : workflow.status === 'awaiting_approval'
                          ? 'bg-amber-400/15 text-amber-300 border border-amber-400/30'
                          : 'bg-sky-400/15 text-sky-300 border border-sky-400/30'
                      }`}>
                        {workflow.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">ID: {workflow.workflow_id.slice(0, 8)}</div>
                  </div>

                  {/* Human Approval Banner if gated */}
                  {workflow.requires_approval && workflow.status === 'awaiting_approval' && (
                    <div className="p-4 rounded-2xl bg-amber-400/10 border border-amber-400/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-amber-300">Human-in-the-Loop Approval Required</div>
                          <p className="text-xs text-slate-300 mt-0.5">
                            {workflow.approval_details || 'The Trust & Safety agent paused execution to request approval before initiating outreach to verified Tokyo alumni.'}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => handleApprove(true)}
                          className="px-4 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors shadow-sm"
                        >
                          Approve Action
                        </button>
                        <button
                          onClick={() => handleApprove(false)}
                          className="px-4 py-1.5 rounded-xl bg-white/[0.08] text-slate-300 border border-white/[0.10] font-medium text-xs hover:text-white hover:bg-white/[0.12] transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step Graph Pipeline */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Agent Orchestration Plan ({workflow.plan.length} Steps)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {workflow.plan.map((step, idx) => (
                        <div
                          key={step.step_id}
                          onClick={() => setActiveStepTab(idx)}
                          className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                            activeStepTab === idx
                              ? 'bg-amber-400/15 border-amber-400/50 shadow-[0_0_15px_rgba(212,175,55,0.15)] ring-1 ring-amber-400/40'
                              : 'glass-inner hover:border-white/[0.16]'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-white truncate">{step.agent_name}</span>
                            {step.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                            {step.status === 'awaiting_approval' && <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />}
                          </div>
                          <p className="text-[11px] text-slate-400 line-clamp-2">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Step Output Inspector */}
                  {workflow.plan[activeStepTab] && (
                    <div className="glass-inner rounded-2xl p-4 space-y-2 border border-white/[0.10]">
                      <div className="flex items-center justify-between text-xs border-b border-white/[0.08] pb-2">
                        <span className="font-bold text-amber-300 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5" />
                          {workflow.plan[activeStepTab].agent_name} Output
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          Tool: {workflow.plan[activeStepTab].tool || 'orchestration'}
                        </span>
                      </div>
                      <pre className="text-[11px] font-mono text-slate-300 max-h-48 overflow-y-auto whitespace-pre-wrap bg-black/40 p-3 rounded-xl border border-white/[0.06]">
                        {JSON.stringify(workflow.plan[activeStepTab].output_data || workflow.plan[activeStepTab].input_data, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
