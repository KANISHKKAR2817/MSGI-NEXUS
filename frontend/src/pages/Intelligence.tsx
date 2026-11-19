import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AgentWorkflowState } from '../types';
import {
  Cpu,
  Sparkles,
  Send,
  Clock,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  Terminal,
  Activity,
  Layers,
  ArrowRight
} from 'lucide-react';

export const Intelligence: React.FC = () => {
  const [goal, setGoal] = useState('I am an IT student. I want to become an AI engineer in Japan. Help me prepare.');
  const [isLoading, setIsLoading] = useState(false);
  const [workflow, setWorkflow] = useState<AgentWorkflowState | null>(null);
  const [roster, setRoster] = useState<any[]>([]);
  const [activeStepTab, setActiveStepTab] = useState<number>(0);

  useEffect(() => {
    api.getAgentRoster().then(setRoster).catch(() => {});
  }, []);

  const handleRunWorkflow = async () => {
    if (!goal.trim()) return;
    setIsLoading(true);
    try {
      const res = await api.createWorkflow(goal);
      setWorkflow(res);
      setActiveStepTab(0);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApproval = async (approved: boolean) => {
    if (!workflow) return;
    setIsLoading(true);
    try {
      const res = await api.approveWorkflow(workflow.workflow_id, approved);
      setWorkflow(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 05 & Innovation A
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            MSGI Intelligence: Autonomous Multi-Agent Command Centre
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Stateful LangGraph-style Master Orchestrator coordinating 12 specialized agents with verifiable tool results.
        </p>
      </div>

      {/* Goal Formulation Console */}
      <div className="bg-navy-950 rounded-2xl border border-gold-500/30 p-6 text-white shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-gold-400" />
            <h3 className="text-sm font-bold text-white">Autonomous Mission Prompt</h3>
          </div>
          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            Orchestrator Online
          </span>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-gold-300">Natural-Language Mission Description</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. I am an IT student. I want to become an AI engineer in Japan. Help me prepare."
              className="flex-1 bg-navy-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-gold-500"
            />
            <button
              onClick={handleRunWorkflow}
              disabled={isLoading || !goal.trim()}
              className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-bold rounded-xl text-xs hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shrink-0 shadow-lg"
            >
              {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Launch Multi-Agent Plan
            </button>
          </div>
        </div>
      </div>

      {/* Live Workflow Graph Output */}
      {workflow && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="text-xs font-bold text-navy-950">Active Multi-Agent Workflow State</div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">Workflow ID: {workflow.workflow_id}</div>
            </div>
            <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full self-start sm:self-auto ${
              workflow.status === 'completed'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : workflow.status === 'awaiting_approval'
                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                : 'bg-blue-100 text-blue-800 border border-blue-300'
            }`}>
              Status: {workflow.status.replace('_', ' ')}
            </span>
          </div>

          {/* Approval Gate Alert */}
          {workflow.requires_approval && workflow.status === 'awaiting_approval' && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-900">Human-in-the-Loop Approval Required</h4>
                  <p className="text-xs text-amber-800 mt-0.5">
                    {workflow.approval_details || 'The Trust & Safety agent paused execution to request approval before initiating outreach to verified Tokyo alumni.'}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => handleApproval(true)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 shadow-sm"
                >
                  Approve Execution
                </button>
                <button
                  onClick={() => handleApproval(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-300"
                >
                  Reject
                </button>
              </div>
            </div>
          )}

          {/* Stepper Pipeline */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Step Pipeline & Checkpoints ({workflow.plan.length} Steps)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {workflow.plan.map((step, idx) => (
                <div
                  key={step.step_id}
                  onClick={() => setActiveStepTab(idx)}
                  className={`p-4 rounded-xl border text-xs cursor-pointer transition-all ${
                    activeStepTab === idx
                      ? 'bg-navy-950 text-white border-gold-500 shadow-md ring-1 ring-gold-500'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold truncate">{step.agent_name}</span>
                    {step.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {step.status === 'awaiting_approval' && <Clock className="w-4 h-4 text-amber-400 animate-pulse" />}
                  </div>
                  <p className={`text-[11px] line-clamp-2 ${activeStepTab === idx ? 'text-slate-300' : 'text-slate-600'}`}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Step Telemetry & Output */}
          {workflow.plan[activeStepTab] && (
            <div className="bg-slate-900 rounded-xl p-4 text-slate-200 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-gold-400">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Telemetry: {workflow.plan[activeStepTab].agent_name}
                </span>
                <span>Tool: {workflow.plan[activeStepTab].tool}</span>
              </div>
              <pre className="text-[11px] whitespace-pre-wrap max-h-56 overflow-y-auto">
                {JSON.stringify(workflow.plan[activeStepTab].output_data || workflow.plan[activeStepTab].input_data, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* 12 Specialized Agents Roster */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-navy-800" />
            <h3 className="text-sm font-bold text-navy-950">Active Multi-Agent Roster ({roster.length} Agents)</h3>
          </div>
          <span className="text-xs text-slate-500">Strict Server-Side Tool Allowlists</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roster.map((agent, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-navy-950">{agent.name}</h4>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {agent.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">{agent.role}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {agent.tools.map((t: string, i: number) => (
                  <span key={i} className="text-[9px] font-mono bg-white text-navy-900 border border-slate-200 px-1.5 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
