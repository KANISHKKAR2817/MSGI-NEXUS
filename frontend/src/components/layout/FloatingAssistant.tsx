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
  Terminal,
  ShieldCheck,
  CheckCircle,
  AlertTriangle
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
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#1C160E]/95 backdrop-blur-2xl border border-[#F5C542]/40 shadow-[0_8px_32px_rgba(245,197,66,0.22)] hover:border-[#F5C542]/80 hover:shadow-[0_8px_36px_rgba(245,197,66,0.35)] hover:scale-105 active:scale-95 transition-all group cursor-pointer"
        title="Open MSGI NEXUS Autonomous AI Assistant"
      >
        <div className="relative flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-[#F5C542] animate-pulse shadow-[0_0_10px_#F5C542]" />
        </div>
        <div className="w-7 h-7 rounded-full bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] group-hover:rotate-12 transition-transform">
          <Sparkles className="w-4 h-4 text-[#F5C542]" />
        </div>
        <div className="text-left hidden sm:block">
          <div className="text-[10px] font-bold text-[#F5C542] uppercase tracking-widest leading-none font-mono">NEXUS AI</div>
          <div className="text-xs font-semibold text-[#F4E9CF]">Autonomous Agent</div>
        </div>
      </button>

      {/* Drawer / Modal Window */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-end sm:justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="bg-[#1C160E] border border-[#F5C542]/35 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-[#F5C542]/20 flex items-center justify-between bg-black/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F5C542]/15 border border-[#F5C542]/35 flex items-center justify-center text-[#F5C542] shadow-sm">
                  <Cpu className="w-5 h-5 text-[#F5C542]" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                    MSGI Autonomous AI Command Centre
                    <span className="text-[10px] font-mono uppercase bg-[#F5C542]/15 text-[#F5C542] px-2 py-0.5 rounded-full border border-[#F5C542]/30">
                      Multi-Agent
                    </span>
                  </h3>
                  <p className="text-xs text-[#A69A7D]">12 Coordinated Specialized Agents with State Checkpoints</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-[#A69A7D] hover:text-[#F4E9CF] hover:bg-black/50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Natural Language Prompt Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#F5C542] uppercase tracking-wider block font-mono">
                  Describe Complex Institutional Goal
                </label>
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleLaunch()}
                    placeholder="e.g. I am an IT student. I want to become an AI engineer in Japan. Help me prepare."
                    className="flex-1 bg-black/50 border border-[#F5C542]/25 rounded-2xl px-4 py-2.5 text-xs text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542] focus:ring-1 focus:ring-[#F5C542] transition-all shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={() => handleLaunch()}
                    disabled={isLoading || !goal.trim()}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#F5C542] via-[#e6b633] to-[#d4a017] text-[#141009] font-bold rounded-2xl text-xs hover:brightness-110 disabled:opacity-50 transition-all flex items-center gap-2 shrink-0 shadow-[0_0_20px_rgba(245,197,66,0.30)] cursor-pointer"
                  >
                    {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Plan &amp; Execute
                  </button>
                </div>

                {/* Preset Goals Quick Select */}
                {!workflow && (
                  <div className="pt-2">
                    <div className="text-[10px] text-[#A69A7D] uppercase font-semibold mb-1.5 font-mono">Or try a benchmark prompt:</div>
                    <div className="flex flex-wrap gap-2">
                      {presetGoals.map((g, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setGoal(g);
                            handleLaunch(g);
                          }}
                          className="rounded-xl px-3 py-1.5 text-[11px] text-[#C8BDA6] bg-black/40 border border-[#F5C542]/20 hover:text-[#F5C542] hover:border-[#F5C542]/50 text-left transition-all cursor-pointer"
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
                <div className="space-y-4 pt-3 border-t border-[#F5C542]/20 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#A69A7D]">Workflow Status:</span>{' '}
                      <span className={`text-xs font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        workflow.status === 'completed'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : workflow.status === 'awaiting_approval'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                      }`}>
                        {workflow.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#A69A7D] font-mono">ID: {workflow.workflow_id.slice(0, 8)}</div>
                  </div>

                  {/* Human Approval Banner if gated */}
                  {workflow.requires_approval && workflow.status === 'awaiting_approval' && (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-amber-300">Human-in-the-Loop Approval Required</div>
                          <p className="text-xs text-[#C8BDA6] mt-0.5">
                            {workflow.approval_details || 'The Trust & Safety agent paused execution to request approval before initiating outreach to verified Tokyo alumni.'}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleApprove(true)}
                          className="px-4 py-1.5 rounded-xl bg-emerald-500 text-black font-bold text-xs hover:bg-emerald-400 transition-colors shadow-sm cursor-pointer"
                        >
                          Approve Action
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApprove(false)}
                          className="px-4 py-1.5 rounded-xl bg-black/40 text-[#C8BDA6] border border-[#F5C542]/20 font-medium text-xs hover:text-[#F4E9CF] transition-colors cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step Graph Pipeline */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-[#A69A7D] uppercase tracking-wider font-mono">
                      Agent Orchestration Plan ({workflow.plan.length} Steps)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {workflow.plan.map((step, idx) => (
                        <div
                          key={step.step_id}
                          onClick={() => setActiveStepTab(idx)}
                          className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all ${
                            activeStepTab === idx
                              ? 'bg-[#F5C542]/15 border-[#F5C542] shadow-[0_0_15px_rgba(245,197,66,0.15)] ring-1 ring-[#F5C542]/40'
                              : 'bg-black/40 border-[#F5C542]/15 hover:border-[#F5C542]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-[#F4E9CF] truncate">{step.agent_name}</span>
                            {step.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                            {step.status === 'awaiting_approval' && <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />}
                          </div>
                          <p className="text-[11px] text-[#A69A7D] line-clamp-2">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Step Output Inspector */}
                  {workflow.plan[activeStepTab] && (
                    <div className="bg-black/50 rounded-2xl p-4 space-y-2 border border-[#F5C542]/20">
                      <div className="flex items-center justify-between text-xs border-b border-[#F5C542]/15 pb-2">
                        <span className="font-bold text-[#F5C542] flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5" />
                          {workflow.plan[activeStepTab].agent_name} Output
                        </span>
                        <span className="text-[10px] font-mono text-[#A69A7D]">
                          Tool: {workflow.plan[activeStepTab].tool || 'orchestration'}
                        </span>
                      </div>
                      <pre className="text-[11px] font-mono text-[#C8BDA6] max-h-48 overflow-y-auto whitespace-pre-wrap bg-black/60 p-3 rounded-xl border border-[#F5C542]/10">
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
