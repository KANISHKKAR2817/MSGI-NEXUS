import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  AgentDirectoryItem,
  MissionItem,
  KnowledgeGraphData,
  KnowledgeGraphNode,
  StudioWorkflowItem,
  SavedInsightItem,
  AgentTelemetry
} from '../types';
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
  BookOpen,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  Bot,
  User,
  Zap,
  Code2,
  FileCheck,
  ExternalLink,
  MessageSquare,
  Search,
  Filter,
  Play,
  Pause,
  RotateCw,
  X,
  AlertTriangle,
  Database,
  Network,
  Compass,
  Sliders,
  Settings,
  Bookmark,
  Eye,
  RefreshCw,
  BarChart3,
  Users,
  Briefcase,
  Award,
  Building,
  Share2,
  SlidersHorizontal,
  Flame,
  Key,
  FolderLock
} from 'lucide-react';

// Navigation Views
type NavigationTab =
  | 'home'
  | 'workspace'
  | 'directory'
  | 'missions'
  | 'knowledge'
  | 'workflows'
  | 'history'
  | 'saved'
  | 'settings';

export const Intelligence: React.FC = () => {
  const { user } = useAuth();
  const currentRole = (user?.role as any) || 'student';

  // Navigation State
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [railCollapsed, setRailCollapsed] = useState<boolean>(false);

  // Core Data States
  const [telemetry, setTelemetry] = useState<AgentTelemetry | null>(null);
  const [agentsDirectory, setAgentsDirectory] = useState<AgentDirectoryItem[]>([]);
  const [missions, setMissions] = useState<MissionItem[]>([]);
  const [selectedMission, setSelectedMission] = useState<any | null>(null);
  const [knowledgeGraph, setKnowledgeGraph] = useState<KnowledgeGraphData | null>(null);
  const [studioWorkflows, setStudioWorkflows] = useState<StudioWorkflowItem[]>([]);
  const [aiHistory, setAiHistory] = useState<any[]>([]);
  const [savedInsights, setSavedInsights] = useState<SavedInsightItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Command & Natural Language Query State
  const [commandPrompt, setCommandPrompt] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeExecutionPlan, setActiveExecutionPlan] = useState<any | null>(null);
  const [selectedAgentForDispatch, setSelectedAgentForDispatch] = useState<AgentDirectoryItem | null>(null);
  const [dispatchTaskInput, setDispatchTaskInput] = useState<string>('');
  const [dispatchResult, setDispatchResult] = useState<any | null>(null);

  // Knowledge Explorer State
  const [graphSearchQuery, setGraphSearchQuery] = useState<string>('');
  const [selectedGraphCategory, setSelectedGraphCategory] = useState<string>('all');
  const [inspectedEntity, setInspectedEntity] = useState<KnowledgeGraphNode | null>(null);

  // Directory Filter State
  const [directoryCategory, setDirectoryCategory] = useState<string>('all');
  const [directorySearch, setDirectorySearch] = useState<string>('');

  // Human Approval Modal State
  const [approvalModalData, setApprovalModalData] = useState<{
    workflowId: string;
    description: string;
  } | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3800);
  };

  // 1. Initial Load of Command Centre Telemetry & Directory
  const fetchTelemetryAndData = async () => {
    setIsLoading(true);
    try {
      const [telem, dir, miss, graph, flows, hist, saved] = await Promise.all([
        api.getIntelligenceTelemetry().catch(() => null),
        api.getAgentDirectory().catch(() => []),
        api.getMissions().catch(() => []),
        api.getKnowledgeGraph().catch(() => null),
        api.getStudioWorkflows().catch(() => []),
        api.getAiHistory().catch(() => []),
        api.getSavedIntelligence().catch(() => [])
      ]);

      setTelemetry(telem);
      setAgentsDirectory(dir);
      setMissions(miss);
      setKnowledgeGraph(graph);
      setStudioWorkflows(flows);
      setAiHistory(hist);
      setSavedInsights(saved);

      // Default inspected entity for graph
      if (graph && graph.nodes && graph.nodes.length > 0) {
        setInspectedEntity(graph.nodes[0]);
      }
    } catch (err) {
      console.error('Failed to load MSGI Intelligence data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetryAndData();
  }, []);

  // 2. Launch Natural-Language Autonomous Multi-Agent Mission
  const handleExecuteMission = async (goalToRun?: string) => {
    const goal = (goalToRun || commandPrompt).trim();
    if (!goal) return;

    setIsProcessing(true);
    showToast(`Master Orchestrator analyzing intent: "${goal.slice(0, 40)}..."`);

    try {
      const result = await api.createMission(goal);
      setActiveExecutionPlan(result);
      setActiveTab('workspace');

      // Check if human approval is immediately required
      if (result.requires_approval) {
        setApprovalModalData({
          workflowId: result.workflow_id,
          description: result.approval_details || 'Sensitive cross-module institutional action staged for review.'
        });
      }

      // Refresh missions list
      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
      setCommandPrompt('');
    } catch (err: any) {
      showToast(err.message || 'Failed to initialize autonomous mission.');
    } finally {
      setIsProcessing(false);
    }
  };

  // 3. Human Approval Gate Resolution
  const handleResolveApproval = async (approved: boolean) => {
    if (!approvalModalData) return;
    try {
      const res = await api.approveMission(approvalModalData.workflowId, approved);
      showToast(approved ? 'Action verified & dispatched to target module!' : 'Action cancelled by user.');
      setApprovalModalData(null);

      // Refresh active plan
      if (activeExecutionPlan && activeExecutionPlan.workflow_id === approvalModalData.workflowId) {
        setActiveExecutionPlan(res);
      }
      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
    } catch (err: any) {
      showToast(err.message || 'Approval action failed.');
    }
  };

  // 4. Mission Action (Pause / Cancel / Retry)
  const handleMissionAction = async (missionId: string, action: string) => {
    try {
      await api.performMissionAction(missionId, action);
      showToast(`Mission ${missionId.slice(0, 8)}: ${action} executed.`);
      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
      if (selectedMission && selectedMission.id === missionId) {
        const detail = await api.getMission(missionId);
        setSelectedMission(detail);
      }
    } catch (err: any) {
      showToast(err.message || `Failed to ${action} mission.`);
    }
  };

  // 5. Open Mission Details
  const handleInspectMission = async (missionId: string) => {
    try {
      const detail = await api.getMission(missionId);
      setSelectedMission(detail);
      setActiveTab('missions');
    } catch (err: any) {
      showToast(err.message || 'Failed to inspect mission details.');
    }
  };

  // 6. Dispatch Single Specialized Agent
  const handleDispatchAgentDirect = async () => {
    if (!selectedAgentForDispatch || !dispatchTaskInput.trim()) return;
    setIsProcessing(true);
    try {
      const res = await api.dispatchAgent({
        agent_id: selectedAgentForDispatch.id,
        task_prompt: dispatchTaskInput
      });
      setDispatchResult(res);
      showToast(`${selectedAgentForDispatch.name} executed successfully (${res.latency_ms}ms)`);
    } catch (err: any) {
      showToast(err.message || 'Agent dispatch failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  // 7. Run Studio Workflow
  const handleRunStudioWorkflow = async (workflowId: string) => {
    try {
      const res = await api.runStudioWorkflow(workflowId);
      showToast(`Workflow executed: ${res.message}`);
    } catch (err: any) {
      showToast(err.message || 'Studio workflow run failed.');
    }
  };

  // Filtered Agent Directory
  const filteredAgents = useMemo(() => {
    return agentsDirectory.filter(agent => {
      const matchesCat = directoryCategory === 'all' || agent.category.toLowerCase().includes(directoryCategory.toLowerCase());
      const matchesSearch = !directorySearch ||
        agent.name.toLowerCase().includes(directorySearch.toLowerCase()) ||
        agent.purpose.toLowerCase().includes(directorySearch.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [agentsDirectory, directoryCategory, directorySearch]);

  // Filtered Knowledge Graph Nodes
  const filteredGraphNodes = useMemo(() => {
    if (!knowledgeGraph) return [];
    return knowledgeGraph.nodes.filter(node => {
      const matchesCat = selectedGraphCategory === 'all' || node.type === selectedGraphCategory;
      const matchesSearch = !graphSearchQuery || node.label.toLowerCase().includes(graphSearchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [knowledgeGraph, selectedGraphCategory, graphSearchQuery]);

  // Role-Specific Quick Suggested Missions
  const roleSuggestedMissions = useMemo(() => {
    if (currentRole === 'faculty') {
      return [
        {
          title: 'Find CSE Alumni for Edge Robotics Collaboration',
          prompt: 'Find senior alumni working in computer vision and robotics for DST grant co-investigation.',
          category: 'Research Syndication',
          icon: BookOpen
        },
        {
          title: 'Audit Department Placement Alignment',
          prompt: 'Analyze current semester placement clearance across Tier-1 Tokyo recruitment requisitions.',
          category: 'Accreditation',
          icon: BarChart3
        },
        {
          title: 'Identify Students for Capstone Patent Filing',
          prompt: 'Identify final-year student capstones with high patentability novelty scores.',
          category: 'Innovation',
          icon: Award
        }
      ];
    } else if (currentRole === 'alumni') {
      return [
        {
          title: 'Discover High-Potential Mentees in Tokyo AI',
          prompt: 'Recommend final-year students with high distinction interested in Tokyo AI internships.',
          category: 'Mentorship',
          icon: GraduationCap
        },
        {
          title: 'Submit Company Referral Requisition',
          prompt: 'Stage an internal alumni referral requisition for Sony AI Tokyo engineering team.',
          category: 'Career Referral',
          icon: Briefcase
        },
        {
          title: 'Check Robotics Lab Endowment Milestones',
          prompt: 'Show Tokyo Chapter fundraising status for Autonomous Robotics Lab expansion.',
          category: 'Social Impact',
          icon: Globe
        }
      ];
    } else {
      // Student defaults
      return [
        {
          title: 'Tokyo AI Engineering Career Accelerator',
          prompt: 'I am an IT student. I want to become an AI engineer in Japan. Help me prepare.',
          category: 'Global Mobility',
          icon: Globe
        },
        {
          title: 'Diagnose Skill Gap against Sony AI Standards',
          prompt: 'Analyze my skill gaps against Tokyo senior AI engineer job specs and create a study plan.',
          category: 'Skill Diagnostics',
          icon: TargetIcon
        },
        {
          title: 'Find Verified Alumni Mentors in Tokyo',
          prompt: 'Find me verified alumni mentors in Sony AI Tokyo willing to refer.',
          category: 'Mentorship',
          icon: Users
        }
      ];
    }
  }, [currentRole]);

  return (
    <div className="relative min-h-[92vh] -mx-4 -my-6 p-4 sm:p-6 bg-[#060609] text-[#F1F5F9] font-sans overflow-x-hidden selection:bg-[#8B5CF6]/30 selection:text-white">
      {/* Dynamic Background Atmospheric Lighting */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[15%] left-[20%] w-[500px] h-[500px] bg-gradient-to-br from-[#8B5CF6]/12 to-[#06B6D4]/5 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[450px] h-[450px] bg-gradient-to-br from-[#06B6D4]/10 to-[#8B5CF6]/5 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1A1B2610_1px,transparent_1px),linear-gradient(to_bottom,#1A1B2610_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-6 z-50 px-4 py-3 rounded-2xl bg-[#0F0F17]/95 border border-[#8B5CF6]/50 text-[#F1F5F9] shadow-[0_10px_35px_rgba(0,0,0,0.85)] backdrop-blur-2xl flex items-center gap-3 text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 text-[#06B6D4] shrink-0 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Human Approval Gate Modal */}
      <AnimatePresence>
        {approvalModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              className="w-full max-w-lg p-6 rounded-3xl bg-[#0F0F17] border border-[#8B5CF6]/60 shadow-[0_20px_60px_rgba(139,92,246,0.3)] space-y-5 text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B5CF6]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/50 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-6 h-6 text-[#A78BFA]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#06B6D4] bg-[#06B6D4]/10 px-2 py-0.5 rounded-full border border-[#06B6D4]/30">
                    Human-in-the-Loop Approval Required
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">Consequential Cross-Module Action</h3>
                  <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                    The autonomous agent has planned an action with real-world institutional consequences. Confirm authorization before execution.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                <span className="text-[10px] font-mono text-[#8B5CF6] uppercase block">Action Proposed:</span>
                <p className="text-xs text-[#E2E8F0] font-mono leading-relaxed">
                  {approvalModalData.description}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleResolveApproval(false)}
                  className="px-4 py-2.5 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 text-xs font-semibold cursor-pointer transition-all"
                >
                  Reject & Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleResolveApproval(true)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#06B6D4] text-white text-xs font-bold hover:brightness-110 active:scale-95 cursor-pointer shadow-lg transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Authorize Execution</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main AI Command Centre Layout */}
      <div className="relative z-10 flex gap-4 max-w-[1720px] mx-auto min-h-[86vh]">
        {/* =========================================================================
         * AREA A: COMPACT COLLAPSIBLE INTELLIGENCE NAVIGATION RAIL
         * ========================================================================= */}
        <aside
          className={`shrink-0 transition-all duration-300 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 backdrop-blur-2xl flex flex-col justify-between p-3 shadow-2xl relative ${
            railCollapsed ? 'w-16' : 'w-56'
          }`}
        >
          <div className="space-y-6">
            {/* Header Brand */}
            <div className="flex items-center justify-between px-2 pt-1">
              {!railCollapsed && (
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#06B6D4] block leading-none">
                      OS 5.0
                    </span>
                    <h2 className="text-xs font-bold text-white tracking-wide uppercase font-mono mt-0.5">
                      INTELLIGENCE
                    </h2>
                  </div>
                </div>
              )}
              {railCollapsed && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center mx-auto shadow-md">
                  <Zap className="w-4 h-4 text-white" />
                </div>
              )}

              <button
                type="button"
                onClick={() => setRailCollapsed(!railCollapsed)}
                className={`p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/5 transition-all cursor-pointer ${
                  railCollapsed ? 'mx-auto mt-2' : ''
                }`}
                title={railCollapsed ? 'Expand Rail' : 'Collapse Rail'}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Navigation Items */}
            <nav className="space-y-1">
              {[
                { id: 'home', label: 'Intelligence Home', icon: Flame, badge: 'Live' },
                { id: 'workspace', label: 'AI Workspace', icon: Terminal, badge: activeExecutionPlan ? 'Active' : undefined },
                { id: 'directory', label: 'Agent Directory', icon: Bot, count: 12 },
                { id: 'missions', label: 'Active Missions', icon: Activity, count: missions.length },
                { id: 'knowledge', label: 'Knowledge Explorer', icon: Network },
                { id: 'workflows', label: 'Workflow Studio', icon: Sliders },
                { id: 'history', label: 'AI History', icon: Clock },
                { id: 'saved', label: 'Saved Intelligence', icon: Bookmark, count: savedInsights.length },
                { id: 'settings', label: 'Settings & Trust', icon: ShieldCheck }
              ].map(item => {
                const Icon = item.icon;
                const isCurrent = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id as NavigationTab)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer group relative ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#8B5CF6]/25 to-[#06B6D4]/10 text-white border border-[#8B5CF6]/40 shadow-[0_0_20px_rgba(139,92,246,0.25)]'
                        : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                        isCurrent ? 'text-[#06B6D4]' : 'text-[#64748B]'
                      }`}
                    />
                    {!railCollapsed && (
                      <div className="flex-1 flex items-center justify-between text-left truncate">
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-[#06B6D4]/20 text-[#06B6D4] border border-[#06B6D4]/40 font-bold uppercase">
                            {item.badge}
                          </span>
                        )}
                        {item.count !== undefined && (
                          <span className="text-[10px] font-mono text-[#64748B] group-hover:text-white">
                            {item.count}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Persona & Clearance Footer */}
          <div className="pt-4 border-t border-white/5 px-1">
            {!railCollapsed ? (
              <div className="flex items-center gap-2.5 p-2 rounded-2xl bg-black/40 border border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[#A78BFA]" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold text-white truncate block">
                    {user?.full_name || 'Aryan Sen'}
                  </span>
                  <span className="text-[9.5px] font-mono text-[#06B6D4] uppercase font-semibold">
                    {currentRole} Clearance
                  </span>
                </div>
              </div>
            ) : (
              <div className="w-8 h-8 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center mx-auto" title={user?.full_name || 'User'}>
                <User className="w-4 h-4 text-[#A78BFA]" />
              </div>
            )}
          </div>
        </aside>

        {/* =========================================================================
         * MAIN COMMAND WORKSPACE CONTENT AREA
         * ========================================================================= */}
        <main className="flex-1 min-w-0 space-y-5">
          {/* TOP HUD SYSTEM BAR */}
          <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 backdrop-blur-2xl shadow-xl">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#06B6D4]" />
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F1F5F9]">
                  MSGI INTELLIGENCE OS 5.0
                </span>
              </div>
              <span className="text-[#334155]">•</span>
              <span className="text-xs font-serif italic text-[#A78BFA]">
                "Beyond Answers. Into Action."
              </span>
            </div>

            {/* Live Telemetry Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <div className="px-2.5 py-1 rounded-xl bg-black/50 border border-white/10 flex items-center gap-1.5 text-[#94A3B8]">
                <Activity className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>Orchestrator:</span>
                <span className="text-white font-bold">12/12 Agents Online</span>
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-black/50 border border-white/10 flex items-center gap-1.5 text-[#94A3B8]">
                <Zap className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>Latency:</span>
                <span className="text-emerald-400 font-bold">{telemetry?.latency_avg_ms || 195}ms</span>
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-black/50 border border-white/10 flex items-center gap-1.5 text-[#94A3B8]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Trust:</span>
                <span className="text-emerald-400 font-bold">100% RBAC Gated</span>
              </div>
            </div>
          </header>

          {/* =======================================================================
           * TAB 1: INTELLIGENCE HOME (CENTRAL AI COMMAND CENTRE)
           * ======================================================================= */}
          {activeTab === 'home' && (
            <div className="space-y-6">
              {/* AREA B: CENTRAL AI INTELLIGENCE SPACE */}
              <div className="relative p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-[#0F101A]/95 via-[#0C0D14]/90 to-[#07070B] border border-[#8B5CF6]/30 shadow-2xl backdrop-blur-2xl overflow-hidden flex flex-col items-center text-center">
                {/* Central AI Matrix Visualizer */}
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 my-2 flex items-center justify-center">
                  {/* Rotating Quantum Outer Rings */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border border-dashed border-[#8B5CF6]/30 pointer-events-none"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-3 rounded-full border border-dotted border-[#06B6D4]/40 pointer-events-none"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#06B6D4]/15 to-transparent blur-xl pointer-events-none"
                  />

                  {/* Core Autonomous Pulse Node */}
                  <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#121324] via-[#0C0D17] to-[#06060A] border border-[#8B5CF6]/60 shadow-[0_0_50px_rgba(139,92,246,0.45)] flex flex-col items-center justify-center">
                    <Cpu className="w-8 h-8 text-[#06B6D4] animate-pulse" />
                    <span className="text-[9px] font-mono text-white/80 font-bold uppercase tracking-wider mt-1">
                      MSGI CORE
                    </span>
                  </div>

                  {/* Orbiting Satellite Agent Nodes */}
                  {[
                    { label: 'Alumni', color: '#8B5CF6', angle: 0 },
                    { label: 'Career', color: '#06B6D4', angle: 60 },
                    { label: 'Mentor', color: '#A78BFA', angle: 120 },
                    { label: 'Research', color: '#22D3EE', angle: 180 },
                    { label: 'Global', color: '#8B5CF6', angle: 240 },
                    { label: 'Trust', color: '#34D399', angle: 300 }
                  ].map((node, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        x: Math.cos((node.angle * Math.PI) / 180) * 110,
                        y: Math.sin((node.angle * Math.PI) / 180) * 110
                      }}
                      className="absolute w-7 h-7 rounded-full bg-[#0F101A] border border-[#8B5CF6]/50 flex items-center justify-center shadow-lg text-[8px] font-mono text-[#E2E8F0] font-bold"
                      style={{ borderColor: node.color }}
                    >
                      {node.label[0]}
                    </motion.div>
                  ))}
                </div>

                {/* Command Title & Mission Intent Input */}
                <div className="w-full max-w-3xl space-y-3 mt-4">
                  <h1 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                    Institutional Autonomous Command Centre
                  </h1>
                  <p className="text-xs sm:text-sm text-[#94A3B8] max-w-xl mx-auto">
                    Direct 12 specialized agents grounded in MSEC Autonomous Regulations, Global Chapter Networks, and Placement Syllabi.
                  </p>

                  {/* Natural Language Command Bar */}
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      handleExecuteMission();
                    }}
                    className="relative w-full max-w-2xl mx-auto mt-4 group"
                  >
                    <input
                      type="text"
                      placeholder={`Enter mission goal (e.g. "Find alumni in AI companies in Tokyo willing to mentor me")...`}
                      value={commandPrompt}
                      onChange={e => setCommandPrompt(e.target.value)}
                      className="w-full pl-5 pr-28 py-4 rounded-2xl bg-[#090A12]/90 border border-[#8B5CF6]/40 text-xs sm:text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/20 shadow-[0_10px_35px_rgba(0,0,0,0.7)] transition-all font-mono"
                    />
                    <button
                      type="submit"
                      disabled={isProcessing || !commandPrompt.trim()}
                      className="absolute right-2 top-2 bottom-2 px-5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#06B6D4] text-white text-xs font-bold hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer shadow-md font-mono"
                    >
                      <Zap className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
                      <span>{isProcessing ? 'Orchestrating...' : 'Execute'}</span>
                    </button>
                  </form>
                </div>

                {/* Role-Aware Suggested Mission Action Pills */}
                <div className="w-full max-w-3xl mt-6">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#64748B] tracking-wider block mb-2">
                    Suggested Missions for Your Profile ({currentRole.toUpperCase()})
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {roleSuggestedMissions.map((sug, i) => {
                      const Icon = sug.icon;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleExecuteMission(sug.prompt)}
                          className="p-3 rounded-2xl bg-black/40 border border-[#8B5CF6]/20 hover:border-[#06B6D4]/50 hover:bg-[#8B5CF6]/5 transition-all text-left cursor-pointer group"
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono text-[#06B6D4] mb-1">
                            <span>{sug.category}</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </div>
                          <h4 className="text-xs font-semibold text-white group-hover:text-[#A78BFA] transition-colors line-clamp-1">
                            {sug.title}
                          </h4>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* AREA C & D: AGENT ACTIVITY RADAR & RECENT MISSIONS ROW */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Real-Time Agent Activity Panel */}
                <div className="lg:col-span-1 p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-white flex items-center gap-2">
                      <Activity className="w-4 h-4 text-[#06B6D4]" />
                      Active Agent Activity
                    </h3>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      12 ONLINE
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {agentsDirectory.slice(0, 6).map(agent => (
                      <div
                        key={agent.id}
                        onClick={() => {
                          setSelectedAgentForDispatch(agent);
                          setActiveTab('directory');
                        }}
                        className="p-3 rounded-2xl bg-black/40 border border-white/5 hover:border-[#8B5CF6]/40 transition-all cursor-pointer flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 text-[#A78BFA]" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-semibold text-white group-hover:text-[#06B6D4] transition-colors truncate">
                              {agent.name}
                            </h4>
                            <p className="text-[10px] text-[#94A3B8] font-mono truncate">{agent.category}</p>
                          </div>
                        </div>

                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold uppercase border shrink-0 ${
                          agent.status === 'running'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : 'bg-slate-800/40 text-slate-400 border-slate-700/30'
                        }`}>
                          {agent.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('directory')}
                    className="w-full py-2 rounded-xl border border-[#8B5CF6]/30 text-[#A78BFA] hover:bg-[#8B5CF6]/10 text-xs font-mono font-semibold transition-all cursor-pointer text-center block"
                  >
                    View All 12 Agents in Directory →
                  </button>
                </div>

                {/* Active Missions Stream */}
                <div className="lg:col-span-2 p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-white flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-[#8B5CF6]" />
                        Active Institutional Missions ({missions.length})
                      </h3>
                      <p className="text-[11px] text-[#94A3B8] mt-0.5">
                        Track multi-step goals, agent execution logs, and human approval gates.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('missions')}
                      className="text-xs font-mono text-[#06B6D4] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Mission Control</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {missions.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-black/40 border border-white/5 text-center text-xs text-[#94A3B8] space-y-2">
                      <Activity className="w-7 h-7 text-[#64748B] mx-auto opacity-40" />
                      <p>No active missions yet. Enter a goal in the command bar above to begin.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {missions.slice(0, 3).map(m => (
                        <div
                          key={m.id}
                          className="p-4 rounded-2xl bg-black/50 border border-white/5 hover:border-[#8B5CF6]/40 transition-all space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="text-xs font-bold text-white line-clamp-1">{m.title}</h4>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-[#94A3B8] mt-1">
                                <span>Steps: {m.completed_steps}/{m.total_steps}</span>
                                <span>•</span>
                                <span>Agents: {m.agents_assigned.join(', ') || 'Multi-Agent Core'}</span>
                              </div>
                            </div>

                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border shrink-0 ${
                              m.status === 'completed'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                : m.status === 'awaiting_approval'
                                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
                                  : 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                            }`}>
                              {m.status}
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] rounded-full transition-all duration-500"
                              style={{ width: `${Math.max(10, m.progress_pct)}%` }}
                            />
                          </div>

                          <div className="flex items-center justify-between pt-1 text-xs">
                            <span className="text-[10px] font-mono text-[#64748B]">
                              Created: {m.created_at ? new Date(m.created_at).toLocaleDateString() : 'Recent'}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleInspectMission(m.id)}
                              className="text-xs font-mono text-[#06B6D4] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                            >
                              <span>View Execution Plan</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* =======================================================================
           * TAB 2: AI WORKSPACE (MULTI-AGENT EXECUTION & STRUCTURED OUTPUTS)
           * ======================================================================= */}
          {activeTab === 'workspace' && (
            <div className="space-y-6">
              {/* Mission Input Header */}
              <div className="p-6 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-[#06B6D4] tracking-wider">
                      Interactive Agent Workspace
                    </span>
                    <h2 className="text-base font-bold text-white mt-0.5">
                      Autonomous Mission Formulation & Execution
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-[#A78BFA] px-3 py-1 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/25">
                    Zero Hallucination Constraints
                  </span>
                </div>

                <form
                  onSubmit={e => {
                    e.preventDefault();
                    handleExecuteMission();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="Enter multi-step institutional mission goal..."
                    value={commandPrompt}
                    onChange={e => setCommandPrompt(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-xl bg-black/50 border border-[#8B5CF6]/30 text-xs text-white placeholder-[#64748B] focus:outline-none focus:border-[#06B6D4] font-mono"
                  />
                  <button
                    type="submit"
                    disabled={isProcessing || !commandPrompt.trim()}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#06B6D4] text-white text-xs font-bold hover:brightness-110 active:scale-95 disabled:opacity-50 cursor-pointer font-mono shadow-md flex items-center gap-2"
                  >
                    <Send className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
                    <span>Dispatch</span>
                  </button>
                </form>
              </div>

              {/* Active Plan Timeline & Structured Results */}
              {activeExecutionPlan ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Mission Step Timeline */}
                  <div className="lg:col-span-1 p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-white flex items-center gap-2">
                        <Activity className="w-4 h-4 text-[#06B6D4]" />
                        Execution Timeline
                      </h3>
                      <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full font-bold border ${
                        activeExecutionPlan.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : activeExecutionPlan.status === 'awaiting_approval'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
                            : 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                      }`}>
                        {activeExecutionPlan.status}
                      </span>
                    </div>

                    <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                      {activeExecutionPlan.plan.map((step: any, idx: number) => (
                        <div key={idx} className="relative pl-7 space-y-1">
                          <div className={`absolute left-1.5 top-1 w-3.5 h-3.5 rounded-full border-2 bg-[#0C0D14] ${
                            step.status === 'completed'
                              ? 'border-emerald-400 text-emerald-400'
                              : step.status === 'awaiting_approval'
                                ? 'border-amber-400 text-amber-400 animate-pulse'
                                : 'border-[#64748B]'
                          }`} />
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono text-[#06B6D4] font-bold">
                              {step.agent_name}
                            </span>
                            <span className="text-[9px] font-mono text-[#64748B] uppercase">
                              {step.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#E2E8F0]">{step.description}</p>
                          {step.requires_approval && step.status === 'awaiting_approval' && (
                            <button
                              type="button"
                              onClick={() => setApprovalModalData({
                                workflowId: activeExecutionPlan.workflow_id,
                                description: step.description
                              })}
                              className="mt-2 px-3 py-1 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-mono font-bold hover:bg-amber-500/30 cursor-pointer block"
                            >
                              Action Required: Review Gate →
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AREA E: STRUCTURED CONTEXT WORKSPACE OUTPUTS */}
                  <div className="lg:col-span-2 p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-white flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#8B5CF6]" />
                        Structured Agent Output Payloads
                      </h3>
                      <span className="text-[10px] font-mono text-[#64748B]">
                        Verified DB Context
                      </span>
                    </div>

                    {/* Results Container */}
                    <div className="space-y-4">
                      {Object.entries(activeExecutionPlan.results || {}).map(([agentName, data]: any, i) => (
                        <div key={i} className="p-4 rounded-2xl bg-black/50 border border-white/5 space-y-3">
                          <div className="flex items-center justify-between border-b border-white/5 pb-2">
                            <span className="text-xs font-bold text-[#A78BFA] font-mono">
                              {agentName} Result
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                              VERIFIED
                            </span>
                          </div>

                          {/* Render structured cards based on data type */}
                          {data.alumni && (
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono text-[#64748B] block">Alumni Nodes Discovered:</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {data.alumni.slice(0, 4).map((al: any, idx: number) => (
                                  <div key={idx} className="p-2.5 rounded-xl bg-[#090A12] border border-[#8B5CF6]/20 space-y-1">
                                    <h5 className="text-xs font-bold text-white">{al.name}</h5>
                                    <p className="text-[11px] text-[#94A3B8]">{al.designation} at {al.company}</p>
                                    <p className="text-[10px] text-[#06B6D4] font-mono">{al.location}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {data.jobs && (
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono text-[#64748B] block">Matched Career Requisitions:</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {data.jobs.slice(0, 4).map((jb: any, idx: number) => (
                                  <div key={idx} className="p-2.5 rounded-xl bg-[#090A12] border border-[#8B5CF6]/20 space-y-1">
                                    <div className="flex items-center justify-between">
                                      <h5 className="text-xs font-bold text-white">{jb.title}</h5>
                                      <span className="text-[10px] font-mono text-emerald-400 font-bold">{jb.match_score}%</span>
                                    </div>
                                    <p className="text-[11px] text-[#94A3B8]">{jb.company} • {jb.location}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {data.milestones && (
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono text-[#64748B] block">{data.pathway_title || 'Roadmap'}:</span>
                              <div className="space-y-1.5">
                                {data.milestones.map((ms: any, idx: number) => (
                                  <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-[#090A12] border border-white/5 text-xs">
                                    <span className="text-[#E2E8F0]">Phase {ms.order}: {ms.topic}</span>
                                    <span className="text-[10px] font-mono text-[#06B6D4]">{ms.duration}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {data.readiness_score !== undefined && (
                            <div className="p-3 rounded-xl bg-[#090A12] border border-white/5 space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-white">Target Role: {data.target_role}</span>
                                <span className="text-emerald-400 font-bold font-mono">{data.readiness_score}% Readiness</span>
                              </div>
                              <div className="text-[11px] text-[#94A3B8]">
                                Missing Skills to Acquire: <span className="text-amber-400">{data.skills_missing?.join(', ')}</span>
                              </div>
                            </div>
                          )}

                          {data.details && (
                            <p className="text-xs text-[#E2E8F0] font-mono bg-[#090A12] p-2.5 rounded-xl border border-white/5">
                              {data.details}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-12 rounded-3xl bg-[#0C0D14]/90 border border-white/5 text-center text-xs text-[#94A3B8] space-y-3">
                  <Terminal className="w-10 h-10 text-[#64748B] mx-auto opacity-40" />
                  <p>No active mission formulation currently selected.</p>
                  <p className="text-[11px] text-[#64748B]">
                    Type a goal in the bar above or select from the suggested missions on Intelligence Home.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* =======================================================================
           * TAB 3: AGENT DIRECTORY (12 SPECIALIZED INSTITUTIONAL AGENTS)
           * ======================================================================= */}
          {activeTab === 'directory' && (
            <div className="space-y-6">
              {/* Directory Filter Bar */}
              <div className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Institutional Agent Directory (12 Online)
                    </h2>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      Explore agent capabilities, data sources, and dispatch targeted institutional tasks.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search agents by task or tool..."
                      value={directorySearch}
                      onChange={e => setDirectorySearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                  {['all', 'Career & Placement', 'Network & Outreach', 'Mentorship & Guidance', 'Academic & Innovation', 'Governance & Analytics', 'Security & Governance'].map((cat, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setDirectoryCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                        directoryCategory === cat
                          ? 'bg-[#8B5CF6] text-white font-bold shadow-md'
                          : 'bg-black/40 text-[#94A3B8] hover:text-white border border-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Agents Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredAgents.map(agent => (
                  <div
                    key={agent.id}
                    className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 hover:border-[#8B5CF6]/50 shadow-xl transition-all space-y-4 flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/10 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                            <Bot className="w-5 h-5 text-[#A78BFA]" />
                          </div>
                          <div>
                            <h3 className="text-xs font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                              {agent.name}
                            </h3>
                            <span className="text-[10px] font-mono text-[#06B6D4]">{agent.category}</span>
                          </div>
                        </div>

                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border shrink-0 ${
                          agent.status === 'running'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : 'bg-slate-800/40 text-slate-400 border-slate-700/30'
                        }`}>
                          {agent.status}
                        </span>
                      </div>

                      <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-2">
                        {agent.purpose}
                      </p>

                      <div className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-2 text-[10.5px] font-mono">
                        <div className="flex items-center justify-between text-[#64748B]">
                          <span>Latency: <strong className="text-white">{agent.latency_ms}ms</strong></span>
                          <span>Success: <strong className="text-emerald-400">{agent.success_rate}%</strong></span>
                        </div>
                        <div className="text-[#94A3B8]">
                          Tools: <span className="text-[#A78BFA]">{agent.tools.slice(0, 2).join(', ')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
                      <span className="text-[9.5px] font-mono text-[#64748B] truncate">
                        {agent.permission_level}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAgentForDispatch(agent);
                          setDispatchTaskInput(`Analyze institutional context using ${agent.name}`);
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white text-xs font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer font-mono"
                      >
                        Dispatch Agent
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Agent Dispatch Modal */}
              <AnimatePresence>
                {selectedAgentForDispatch && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full max-w-lg p-6 rounded-3xl bg-[#0F101A] border border-[#8B5CF6]/50 shadow-2xl space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Bot className="w-5 h-5 text-[#06B6D4]" />
                          <h3 className="text-sm font-bold text-white">
                            Dispatch: {selectedAgentForDispatch.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAgentForDispatch(null);
                            setDispatchResult(null);
                          }}
                          className="p-1 rounded-lg text-[#64748B] hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-mono text-[#94A3B8]">Target Task Specification:</label>
                        <textarea
                          rows={3}
                          value={dispatchTaskInput}
                          onChange={e => setDispatchTaskInput(e.target.value)}
                          className="w-full p-3 rounded-2xl bg-black/50 border border-white/10 text-xs text-white placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6] font-mono"
                        />
                      </div>

                      {dispatchResult && (
                        <div className="p-3 rounded-2xl bg-black/60 border border-emerald-500/30 text-xs font-mono space-y-1">
                          <span className="text-emerald-400 font-bold block">Execution Complete ({dispatchResult.latency_ms}ms)</span>
                          <pre className="text-[10px] text-[#CBD5E1] overflow-x-auto max-h-36">
                            {JSON.stringify(dispatchResult.results, null, 2)}
                          </pre>
                        </div>
                      )}

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAgentForDispatch(null);
                            setDispatchResult(null);
                          }}
                          className="px-4 py-2 rounded-xl text-xs text-[#94A3B8] hover:text-white"
                        >
                          Close
                        </button>
                        <button
                          type="button"
                          onClick={handleDispatchAgentDirect}
                          disabled={isProcessing}
                          className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white text-xs font-bold font-mono hover:brightness-110 cursor-pointer"
                        >
                          {isProcessing ? 'Executing...' : 'Run Agent'}
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* =======================================================================
           * TAB 4: ACTIVE MISSIONS (MISSION MANAGER & LOG AUDITOR)
           * ======================================================================= */}
          {activeTab === 'missions' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl">
                <div>
                  <h2 className="text-base font-bold text-white">Active Institutional Missions</h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    Monitor state machines, execution durations, approval requirements, and cancel/resume tasks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('workspace')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white text-xs font-bold font-mono hover:brightness-110 flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>New Mission</span>
                </button>
              </div>

              {/* Missions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {missions.map(m => (
                  <div
                    key={m.id}
                    className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-xs font-bold text-white line-clamp-2">{m.title}</h4>
                          <span className="text-[10px] font-mono text-[#64748B]">ID: {m.id.slice(0, 12)}...</span>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border shrink-0 ${
                          m.status === 'completed'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : m.status === 'awaiting_approval'
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
                              : m.status === 'paused'
                                ? 'bg-slate-700/30 text-slate-400 border-slate-600/30'
                                : 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                        }`}>
                          {m.status}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10.5px] font-mono text-[#94A3B8]">
                          <span>Progress: {m.completed_steps}/{m.total_steps} Steps</span>
                          <span className="text-[#06B6D4] font-bold">{m.progress_pct}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] rounded-full"
                            style={{ width: `${Math.max(8, m.progress_pct)}%` }}
                          />
                        </div>
                      </div>

                      {m.requires_approval && (
                        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-mono">
                          Approval Pending: {m.approval_details || 'Action gate waiting for review.'}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {m.status === 'running' && (
                          <button
                            type="button"
                            onClick={() => handleMissionAction(m.id, 'pause')}
                            className="px-2.5 py-1 rounded-lg border border-white/10 text-xs text-[#94A3B8] hover:text-white cursor-pointer"
                          >
                            <Pause className="w-3 h-3 inline mr-1" /> Pause
                          </button>
                        )}
                        {m.status === 'paused' && (
                          <button
                            type="button"
                            onClick={() => handleMissionAction(m.id, 'resume')}
                            className="px-2.5 py-1 rounded-lg border border-white/10 text-xs text-emerald-400 hover:text-white cursor-pointer"
                          >
                            <Play className="w-3 h-3 inline mr-1" /> Resume
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleMissionAction(m.id, 'cancel')}
                          className="px-2.5 py-1 rounded-lg border border-white/10 text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleInspectMission(m.id)}
                        className="px-3.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono font-bold text-white cursor-pointer"
                      >
                        Inspect Timeline →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Inspected Mission Details View */}
              {selectedMission && (
                <div className="p-6 rounded-3xl bg-[#0C0D14]/95 border border-[#8B5CF6]/30 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="text-sm font-bold text-white font-mono">
                      Mission Execution Logs: {selectedMission.id}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelectedMission(null)}
                      className="text-xs text-[#94A3B8] hover:text-white cursor-pointer font-mono"
                    >
                      Close Inspector ✕
                    </button>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold text-[#06B6D4] uppercase">Audit Trail & Tool Invocations:</h4>
                    <div className="space-y-2">
                      {(selectedMission.logs || []).map((l: any, idx: number) => (
                        <div key={idx} className="p-3 rounded-2xl bg-black/40 border border-white/5 text-xs font-mono flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Bot className="w-4 h-4 text-[#A78BFA]" />
                            <div>
                              <span className="text-white font-bold">{l.agent_name}</span>
                              <span className="text-[#64748B] block text-[10px]">Tool: {l.tool_called}</span>
                            </div>
                          </div>
                          <span className="text-emerald-400 font-bold">{l.execution_time_ms}ms</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =======================================================================
           * TAB 5: KNOWLEDGE EXPLORER (RELATIONSHIP GRAPH & ENTITY INSPECTOR)
           * ======================================================================= */}
          {activeTab === 'knowledge' && (
            <div className="space-y-6">
              {/* Explorer Controls */}
              <div className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Network className="w-4 h-4 text-[#06B6D4]" />
                      Institutional Knowledge & Relationship Explorer
                    </h2>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      Explore multi-hop relationships: Departments → Alumni → Companies → Skills → Mentorship Opportunities.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search knowledge graph nodes..."
                      value={graphSearchQuery}
                      onChange={e => setGraphSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white placeholder-[#64748B] focus:outline-none focus:border-[#06B6D4]"
                    />
                  </div>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs font-mono">
                  {['all', 'department', 'alumni', 'company', 'chapter', 'skill', 'opportunity', 'research'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedGraphCategory(cat)}
                      className={`px-3 py-1 rounded-xl uppercase transition-all cursor-pointer ${
                        selectedGraphCategory === cat
                          ? 'bg-[#06B6D4] text-slate-950 font-bold shadow-md'
                          : 'bg-black/40 text-[#94A3B8] hover:text-white border border-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Visual Graph & Entity Inspector Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Visual Relationship Canvas */}
                <div className="lg:col-span-2 p-6 rounded-3xl bg-[#090A12]/95 border border-[#8B5CF6]/25 shadow-2xl relative min-h-[460px] flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-3 left-4 text-[10px] font-mono text-[#64748B] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-ping" />
                    <span>SYNAPSE TOPOLOGY: {filteredGraphNodes.length} NODES RENDERED</span>
                  </div>

                  {/* SVG Relationship Topology Simulation */}
                  <div className="relative flex-1 w-full flex items-center justify-center p-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
                      {filteredGraphNodes.map((node, idx) => (
                        <div
                          key={idx}
                          onClick={() => setInspectedEntity(node)}
                          className={`p-3 rounded-2xl border transition-all cursor-pointer space-y-1.5 select-none ${
                            inspectedEntity?.id === node.id
                              ? 'bg-gradient-to-br from-[#8B5CF6]/25 to-[#06B6D4]/20 border-[#06B6D4] shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                              : 'bg-black/50 border-white/5 hover:border-[#8B5CF6]/40 hover:bg-white/[0.03]'
                          }`}
                        >
                          <span className={`text-[8.5px] font-mono uppercase px-1.5 py-0.2 rounded-full border ${
                            node.type === 'company' ? 'text-sky-400 border-sky-500/30'
                              : node.type === 'alumni' ? 'text-[#A78BFA] border-[#8B5CF6]/30'
                                : node.type === 'skill' ? 'text-emerald-400 border-emerald-500/30'
                                  : 'text-amber-400 border-amber-500/30'
                          }`}>
                            {node.type}
                          </span>
                          <h4 className="text-xs font-bold text-white truncate">{node.label}</h4>
                          <span className="text-[9.5px] font-mono text-[#64748B] block">Weight: {node.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-[10px] font-mono text-[#64748B] text-center pt-2 border-t border-white/5">
                    Click any node to inspect institutional links and cross-module deep link.
                  </div>
                </div>

                {/* Entity Inspector Panel */}
                <div className="lg:col-span-1 p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-white">
                      Entity Inspector
                    </h3>
                    <span className="text-[10px] font-mono text-[#06B6D4]">Verified Node</span>
                  </div>

                  {inspectedEntity ? (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-[#A78BFA] bg-[#8B5CF6]/15 px-2 py-0.5 rounded-full border border-[#8B5CF6]/30">
                          {inspectedEntity.type}
                        </span>
                        <h4 className="text-base font-bold text-white mt-2">{inspectedEntity.label}</h4>
                        <p className="text-xs text-[#94A3B8]">Entity Identifier: {inspectedEntity.id}</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-2 text-xs font-mono">
                        <span className="text-[#64748B] block text-[10.5px]">CONNECTED GRAPH EDGES:</span>
                        <ul className="space-y-1 text-[#CBD5E1] text-[11px]">
                          <li>• Connected to Department: Computer Science & Engineering</li>
                          <li>• Bilateral Corridor MoU: Tokyo AI Technology Forum</li>
                          <li>• Placement Requisition Active: Sony AI & Google DeepMind</li>
                        </ul>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (inspectedEntity.type === 'alumni') window.location.href = '/network';
                            else if (inspectedEntity.type === 'opportunity') window.location.href = '/career';
                            else if (inspectedEntity.type === 'chapter') window.location.href = '/global';
                            else window.location.href = '/mentorship';
                          }}
                          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white text-xs font-bold font-mono hover:brightness-110 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <span>Open in Corresponding Module</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-[#64748B]">Select a node on the left to inspect its graph connections.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* =======================================================================
           * TAB 6: WORKFLOW STUDIO (VISUAL TRIGGER-ACTION PIPELINES)
           * ======================================================================= */}
          {activeTab === 'workflows' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#8B5CF6]" />
                    Workflow Studio & Autonomous Triggers
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    Configure institutional triggers, conditions, assigned agents, and human approval checkpoints.
                  </p>
                </div>
              </div>

              {/* Studio Workflows Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {studioWorkflows.map(wf => (
                  <div
                    key={wf.id}
                    className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 hover:border-[#8B5CF6]/50 shadow-xl transition-all space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xs font-bold text-white">{wf.name}</h3>
                          <span className="text-[10px] font-mono text-[#06B6D4]">{wf.agent}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shrink-0">
                          {wf.status}
                        </span>
                      </div>

                      <p className="text-xs text-[#94A3B8] leading-relaxed">{wf.description}</p>

                      {/* Visual Pipeline Stages */}
                      <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-2 text-[10.5px] font-mono">
                        <div className="flex items-center gap-2 text-[#CBD5E1]">
                          <span className="text-[#8B5CF6] font-bold">TRIGGER:</span>
                          <span className="truncate">{wf.trigger}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#CBD5E1]">
                          <span className="text-[#06B6D4] font-bold">CONDITION:</span>
                          <span className="truncate">{wf.condition}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#CBD5E1]">
                          <span className="text-emerald-400 font-bold">ACTION:</span>
                          <span className="truncate">{wf.action}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-[#64748B]">
                        Runs: {wf.runs_count} • Last: {wf.last_run}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRunStudioWorkflow(wf.id)}
                        className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white text-xs font-bold font-mono hover:brightness-110 active:scale-95 cursor-pointer shadow-md flex items-center gap-1.5"
                      >
                        <Play className="w-3 h-3" />
                        <span>Run Now</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =======================================================================
           * TAB 7: AI HISTORY (AUDIT TRAILS & EXECUTION LOGS)
           * ======================================================================= */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#06B6D4]" />
                  AI Audit Trails & Execution History
                </h2>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  Chronological records of all autonomous agent invocations, tool arguments, and execution runtimes.
                </p>
              </div>

              <div className="space-y-3">
                {aiHistory.length === 0 ? (
                  <div className="p-10 rounded-2xl bg-[#0C0D14]/50 border border-white/5 text-center text-xs text-[#94A3B8]">
                    No previous execution logs found.
                  </div>
                ) : (
                  aiHistory.map((h, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-[#0C0D14]/90 border border-white/5 hover:border-[#8B5CF6]/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                          <Terminal className="w-4 h-4 text-[#A78BFA]" />
                        </div>
                        <div>
                          <span className="text-white font-bold">{h.agent_name}</span>
                          <span className="text-[#64748B] block text-[10.5px]">Tool Invoked: {h.tool_called}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-[10.5px] text-[#94A3B8]">
                        <span>Latency: <strong className="text-emerald-400">{h.execution_time_ms}ms</strong></span>
                        <span>•</span>
                        <span>{h.timestamp ? new Date(h.timestamp).toLocaleTimeString() : 'Recent'}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-bold text-[9px]">
                          {h.status || 'OK'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* =======================================================================
           * TAB 8: SAVED INTELLIGENCE (BOOKMARKS & ROADMAP VAULT)
           * ======================================================================= */}
          {activeTab === 'saved' && (
            <div className="space-y-6">
              <div className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-[#8B5CF6]" />
                  Saved Institutional Intelligence Vault
                </h2>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  Bookmarked career roadmaps, accreditation briefs, and research syndication summaries.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedInsights.map(item => (
                  <div
                    key={item.id}
                    className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-mono text-[#06B6D4] bg-[#06B6D4]/10 px-2.5 py-0.5 rounded-full border border-[#06B6D4]/20 font-bold uppercase">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-mono text-[#64748B]">{item.timestamp}</span>
                    </div>

                    <h3 className="text-xs font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{item.summary}</p>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">Encrypted in Vault</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(item.summary);
                          showToast('Intelligence copied to clipboard!');
                        }}
                        className="text-xs font-mono text-[#A78BFA] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =======================================================================
           * TAB 9: SETTINGS & TRUST CONTROLS
           * ======================================================================= */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-[#8B5CF6]/20 shadow-xl">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Autonomous Governance, Trust & Safety Settings
                </h2>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  Configure human-in-the-loop approval thresholds, permission boundaries, and LLM reasoning profiles.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-white/10 space-y-4">
                  <h3 className="text-xs font-bold font-mono uppercase text-white flex items-center gap-2">
                    <Key className="w-4 h-4 text-[#8B5CF6]" />
                    Role Clearance & Boundary Gates
                  </h3>
                  <div className="space-y-3 text-xs font-mono">
                    <div className="flex items-center justify-between p-3 rounded-2xl bg-black/40 border border-white/5">
                      <span>Authenticated Persona</span>
                      <strong className="text-[#06B6D4] uppercase">{currentRole}</strong>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-2xl bg-black/40 border border-white/5">
                      <span>Human Approval Checkpoint</span>
                      <strong className="text-emerald-400">Strictly Enforced</strong>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-2xl bg-black/40 border border-white/5">
                      <span>Data Isolation Boundary</span>
                      <strong className="text-emerald-400">TNEA 1309 RBAC</strong>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-[#0C0D14]/90 border border-white/10 space-y-4">
                  <h3 className="text-xs font-bold font-mono uppercase text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#06B6D4]" />
                    Reasoning Engine Configuration
                  </h3>
                  <div className="space-y-2.5">
                    {telemetry?.active_models.map(m => (
                      <div key={m.id} className="p-3 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between text-xs font-mono">
                        <div>
                          <span className="text-white font-bold block">{m.name}</span>
                          <span className="text-[10px] text-[#64748B]">Latency: {m.latency_ms}ms</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold uppercase">
                          {m.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// TargetIcon component helper
function TargetIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
