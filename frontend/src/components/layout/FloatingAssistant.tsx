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
  ChevronRight,
  ArrowRight,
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
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-navy-950 text-gold-300 border-2 border-gold-500/60 shadow-2xl hover:scale-105 hover:border-gold-400 transition-all group"
      >
        <div className="w-7 h-7 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400 group-hover:rotate-12 transition-transform">
          <Sparkles className="w-4 h-4 text-gold-400" />
        </div>
        <div className="text-left hidden sm:block">
          <div className="text-[10px] font-bold text-gold-400 uppercase tracking-widest leading-none">NEXUS AI</div>
          <div className="text-xs font-semibold text-white">Autonomous Agent</div>
        </div>
      </button>

      {/* Drawer / Modal Window */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-end sm:justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="bg-navy-950 border border-gold-500/30 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-navy-900/60">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                  <Cpu className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    MSGI Autonomous AI Command Centre
                    <span className="text-[10px] font-mono uppercase bg-gold-500/10 text-gold-400 px-2 py-0.5 rounded border border-gold-500/30">
                      Multi-Agent
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">12 Coordinated Specialized Agents with State Checkpoints</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Natural Language Prompt Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gold-300 uppercase tracking-wider block">
                  Describe Complex Institutional Goal
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleLaunch()}
                    placeholder="e.g. I am an IT student. I want to become an AI engineer in Japan. Help me prepare."
                    className="flex-1 bg-navy-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-gold-500 transition-all"
                  />
                  <button
                    onClick={() => handleLaunch()}
                    disabled={isLoading || !goal.trim()}
                    className="px-4 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-bold rounded-xl text-xs hover:brightness-110 disabled:opacity-50 transition-all flex items-center gap-2 shrink-0 shadow-md"
                  >
                    {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Plan & Execute
                  </button>
                </div>

                {/* Preset Goals Quick Select */}
                {!workflow && (
                  <div className="pt-2">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold mb-1.5">Or try a benchmark prompt:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {presetGoals.map((g, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setGoal(g);
                            handleLaunch(g);
                          }}
                          className="text-[11px] text-slate-300 bg-navy-900/80 hover:bg-gold-500/10 hover:text-gold-300 border border-slate-800 hover:border-gold-500/40 rounded-lg px-2.5 py-1.5 text-left transition-all"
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
                <div className="space-y-4 pt-3 border-t border-slate-800 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">Workflow Status:</span>{' '}
                      <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                        workflow.status === 'completed'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : workflow.status === 'awaiting_approval'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                      }`}>
                        {workflow.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">ID: {workflow.workflow_id.slice(0, 8)}</div>
                  </div>

                  {/* Human Approval Banner if gated */}
                  {workflow.requires_approval && workflow.status === 'awaiting_approval' && (
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/40 flex items-start justify-between gap-4">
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
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
                        >
                          Approve Action
                        </button>
                        <button
                          onClick={() => handleApprove(false)}
                          className="px-3 py-1.5 rounded-lg bg-navy-800 text-slate-300 border border-slate-700 font-medium text-xs hover:text-white transition-colors"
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {workflow.plan.map((step, idx) => (
                        <div
                          key={step.step_id}
                          onClick={() => setActiveStepTab(idx)}
                          className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                            activeStepTab === idx
                              ? 'bg-navy-900 border-gold-500/60 shadow-md ring-1 ring-gold-500/30'
                              : 'bg-navy-900/40 border-slate-800 hover:border-slate-700'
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
                    <div className="bg-navy-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
                      <div className="flex items-center justify-between text-xs border-b border-slate-800/80 pb-2">
                        <span className="font-bold text-gold-400 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5" />
                          {workflow.plan[activeStepTab].agent_name} Output
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          Tool: {workflow.plan[activeStepTab].tool || 'orchestration'}
                        </span>
                      </div>
                      <pre className="text-[11px] font-mono text-slate-300 max-h-48 overflow-y-auto whitespace-pre-wrap bg-navy-950 p-2.5 rounded-lg border border-slate-800/60">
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
