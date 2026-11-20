import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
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
  ArrowRight,
  GraduationCap,
  Globe,
  BookOpen
} from 'lucide-react';

const COPILOT_MODES = {
  student: {
    role: 'student',
    title: 'Student: Career & Learning Copilot',
    personaName: 'Aryan Sen',
    subtitle: 'Specialized in Tokyo AI career roadmaps, skill gap diagnostics, and adaptive learning paths.',
    defaultGoal: 'I am an IT student. I want to become an AI engineer in Japan. Help me prepare.',
    badge: 'STUDENT COPILOT',
    icon: GraduationCap,
    accent: 'border-amber-400/40 text-amber-300 bg-amber-400/10',
    suggestions: [
      'I am an IT student. I want to become an AI engineer in Japan. Help me prepare.',
      'Analyze my skill gaps against Tokyo senior AI engineer job specs and create a study plan.',
      'Find me verified alumni mentors in Sony AI Tokyo willing to refer.'
    ]
  },
  alumni: {
    role: 'alumni',
    title: 'Alumni: Alumni Relationship Copilot',
    personaName: 'Priya Sharma',
    subtitle: 'Specialized in global chapter syndication, mentee identification, and institutional legacy contributions.',
    defaultGoal: 'Recommend high-potential student researchers in Autonomous Systems for my team at Sony AI.',
    badge: 'ALUMNI COPILOT',
    icon: Globe,
    accent: 'border-sky-400/40 text-sky-300 bg-sky-400/10',
    suggestions: [
      'Recommend high-potential student researchers in Autonomous Systems for my team at Sony AI.',
      'Find upcoming MSEC hackathons and innovation projects where I can serve as an industry judge.',
      'Draft a Tokyo alumni chapter meetup announcement and coordinate with institutional leadership.'
    ]
  },
  faculty: {
    role: 'faculty',
    title: 'Faculty: Academic & Institutional Copilot',
    personaName: 'Dr. Tanaka',
    subtitle: 'Specialized in curriculum-industry alignment, NBA/NAAC accreditation metrics, and department research tracking.',
    defaultGoal: 'Evaluate CSE department curriculum against current AI industry demands and suggest syllabus updates.',
    badge: 'FACULTY COPILOT',
    icon: BookOpen,
    accent: 'border-emerald-400/40 text-emerald-300 bg-emerald-400/10',
    suggestions: [
      'Evaluate CSE department curriculum against current AI industry demands and suggest syllabus updates.',
      'Synthesize institutional research output and generate an NBA/NAAC accreditation readiness summary.',
      'Match student final year capstone projects with active alumni industry mentors in robotics.'
    ]
  }
} as const;

type CopilotRoleKey = keyof typeof COPILOT_MODES;

export const Intelligence: React.FC = () => {
  const { user } = useAuth();
  const initialRole: CopilotRoleKey = (user?.role === 'alumni' || user?.role === 'faculty') ? user.role : 'student';
  const [selectedCopilot, setSelectedCopilot] = useState<CopilotRoleKey>(initialRole);
  const [goal, setGoal] = useState<string>(COPILOT_MODES[initialRole].defaultGoal);
  const [isLoading, setIsLoading] = useState(false);
  const [workflow, setWorkflow] = useState<AgentWorkflowState | null>(null);
  const [roster, setRoster] = useState<any[]>([]);
  const [activeStepTab, setActiveStepTab] = useState<number>(0);

  // Sync copilot when user role changes
  useEffect(() => {
    if (user?.role && (user.role === 'student' || user.role === 'alumni' || user.role === 'faculty')) {
      setSelectedCopilot(user.role);
      setGoal(COPILOT_MODES[user.role].defaultGoal);
    }
  }, [user?.role]);

  useEffect(() => {
    api.getAgentRoster().then(setRoster).catch(() => {});
  }, []);

  const handleSelectCopilot = (mode: CopilotRoleKey) => {
    setSelectedCopilot(mode);
    setGoal(COPILOT_MODES[mode].defaultGoal);
  };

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

  const activeCopilotConfig = COPILOT_MODES[selectedCopilot];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 05 • Central MSGI Intelligence
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            MSGI Intelligence: Personalized Institutional Copilots
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          One central Agentic AI orchestration engine powering three tailored copilots with 12 specialized autonomous agents.
        </p>
      </div>

      {/* Three Personalised Copilot Switcher Tabs (Section 7) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {(Object.keys(COPILOT_MODES) as CopilotRoleKey[]).map((key) => {
          const cfg = COPILOT_MODES[key];
          const Icon = cfg.icon;
          const isSelected = selectedCopilot === key;
          return (
            <button
              key={key}
              onClick={() => handleSelectCopilot(key)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-400/10 border-amber-400/50 shadow-lg shadow-amber-400/10 ring-1 ring-amber-400/30'
                  : 'glass-panel border-white/[0.08] hover:border-white/[0.18]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[9.5px] uppercase font-mono font-bold px-2 py-0.5 rounded-full border ${cfg.accent}`}>
                  {cfg.badge}
                </span>
                <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`} />
              </div>
              <h3 className="text-xs font-bold text-white">{cfg.title}</h3>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">{cfg.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Goal Formulation Console */}
      <div className="glass-card-elevated rounded-2xl p-6 text-white space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-sm font-bold text-white">{activeCopilotConfig.title}</h3>
              <p className="text-[10px] text-slate-400">Persona Context: {activeCopilotConfig.personaName} • Least-Privilege Execution</p>
            </div>
          </div>
          <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Central Engine Online
          </span>
        </div>

        {/* Suggested Prompts */}
        <div className="space-y-1.5">
          <span className="text-[10.5px] font-semibold text-amber-300 uppercase tracking-wider">Suggested Copilot Missions:</span>
          <div className="flex flex-wrap gap-2">
            {activeCopilotConfig.suggestions.map((sug, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setGoal(sug)}
                className="text-[11px] text-left px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-amber-400/40 text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                💡 {sug}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 pt-1">
          <label className="text-xs font-semibold text-amber-300">Natural-Language Mission Description</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder={`e.g. ${activeCopilotConfig.defaultGoal}`}
              className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
            />
            <button
              onClick={handleRunWorkflow}
              disabled={isLoading || !goal.trim()}
              className="px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs disabled:opacity-50 transition-all flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-amber-400/20 cursor-pointer"
            >
              {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Dispatch Multi-Agent Swarm
            </button>
          </div>
        </div>
      </div>

      {/* Autonomous Workflow Execution Inspector */}
      {workflow && (
        <div className="glass-panel rounded-2xl p-6 space-y-5 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                Workflow ID: {workflow.workflow_id}
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">{goal}</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                workflow.status === 'completed'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : workflow.status === 'awaiting_approval'
                  ? 'bg-amber-400/15 text-amber-300 border border-amber-400/40 animate-pulse'
                  : 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
              }`}>
                {workflow.status.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Stepper Graph Visualizer */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              Multi-Agent DAG Execution Graph
            </div>
            <div className="flex items-center gap-2 overflow-x-auto py-2">
              {workflow.plan.map((st, idx) => (
                <React.Fragment key={idx}>
                  <button
                    onClick={() => setActiveStepTab(idx)}
                    className={`p-3 rounded-xl border text-xs text-left transition-all shrink-0 min-w-[170px] ${
                      activeStepTab === idx
                        ? 'bg-amber-400/15 border-amber-400/60 shadow-md ring-1 ring-amber-400/40'
                        : 'glass-inner border-white/[0.06] hover:border-white/[0.12]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                      <span>Step {idx + 1}</span>
                      <span className="capitalize font-semibold text-amber-300">{st.status}</span>
                    </div>
                    <div className="font-bold text-white truncate">{st.agent_name.replace('_', ' ')}</div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">{st.tool || 'Autonomous Reasoning'}</div>
                  </button>
                  {idx < workflow.plan.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Human in the loop action block */}
          {workflow.requires_approval && workflow.status === 'awaiting_approval' && (
            <div className="p-5 rounded-xl border border-amber-400/40 bg-amber-400/[0.06] backdrop-blur-md space-y-3">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-amber-400" /> Human-in-the-Loop Governance Gate Active
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {workflow.approval_details ||
                  'The Master Orchestrator generated an actionable career roadmap and matching verified Tokyo mentors. Administrative confirmation is required before broadcasting introductions.'}
              </p>
              <div className="flex gap-2.5 pt-1">
                <button
                  onClick={() => handleApproval(true)}
                  disabled={isLoading}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve & Execute Actions
                </button>
                <button
                  onClick={() => handleApproval(false)}
                  disabled={isLoading}
                  className="px-4 py-2 rounded-xl glass-inner text-rose-300 hover:text-rose-200 border border-rose-500/30 text-xs font-semibold transition-all"
                >
                  Reject Plan
                </button>
              </div>
            </div>
          )}

          {/* Active Step Details */}
          {workflow.plan[activeStepTab] && (
            <div className="glass-inner rounded-xl p-5 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 border-b border-white/[0.06] pb-2">
                <span className="flex items-center gap-2 text-white font-bold">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  Agent Execution Log: {workflow.plan[activeStepTab].agent_name}
                </span>
                <span className="text-[10px] text-emerald-400">Tool: {workflow.plan[activeStepTab].tool || 'Internal Reasoning'}</span>
              </div>
              <div className="space-y-2 text-slate-300">
                <div>
                  <span className="text-slate-500">Task Description:</span>
                  <p className="text-slate-200 font-sans mt-1 leading-relaxed bg-black/30 p-3 rounded-lg border border-white/[0.05]">
                    {workflow.plan[activeStepTab].description}
                  </p>
                </div>
                {workflow.plan[activeStepTab].output_data && (
                  <div>
                    <span className="text-slate-500">Tool Result Data:</span>
                    <pre className="bg-black/40 p-3 rounded-lg overflow-x-auto text-[11px] text-amber-300/90 mt-1 border border-white/[0.05]">
                      {JSON.stringify(workflow.plan[activeStepTab].output_data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 12 Specialized Agent Roster */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            12 Autonomous Specialized Agents (Active Fleet)
          </h3>
          <span className="text-xs text-slate-400">Strict Least-Privilege Tool Execution</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roster.map((ag) => (
            <div key={ag.name} className="glass-panel rounded-2xl p-4.5 space-y-3 hover:border-amber-400/30 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">{ag.name.replace('_', ' ')}</h4>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50"></span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{ag.description}</p>
              </div>

              <div className="pt-2 border-t border-white/[0.06] space-y-1.5">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Allowlisted Tools:</span>
                <div className="flex flex-wrap gap-1">
                  {ag.tools.map((t: string, i: number) => (
                    <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] text-amber-300/90 border border-white/[0.06]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
