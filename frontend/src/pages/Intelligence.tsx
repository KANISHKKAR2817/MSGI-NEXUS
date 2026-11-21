import React, { useState, useEffect, useMemo } from 'react';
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
  ApprovalItem,
  AgentTelemetry
} from '../types';
import {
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
  ChevronRight,
  Bot,
  User,
  Zap,
  FileCheck,
  ExternalLink,
  Search,
  Filter,
  Play,
  Pause,
  RotateCw,
  X,
  AlertTriangle,
  Database,
  Network,
  Sliders,
  Settings,
  Bookmark,
  Eye,
  BarChart3,
  Users,
  Briefcase,
  Award,
  Building,
  Key,
  FolderLock,
  ArrowUpRight,
  FileText,
  Compass,
  CheckCircle,
  XCircle,
  HelpCircle,
  Trash2,
  Share2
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
  | 'approvals'
  | 'settings';

export const Intelligence: React.FC = () => {
  const { user } = useAuth();
  const currentRole = (user?.role as any) || 'student';

  // Navigation State
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');

  // Core Data States
  const [telemetry, setTelemetry] = useState<AgentTelemetry | null>(null);
  const [agentsDirectory, setAgentsDirectory] = useState<AgentDirectoryItem[]>([]);
  const [missions, setMissions] = useState<MissionItem[]>([]);
  const [selectedMission, setSelectedMission] = useState<any | null>(null);
  const [knowledgeGraph, setKnowledgeGraph] = useState<KnowledgeGraphData | null>(null);
  const [studioWorkflows, setStudioWorkflows] = useState<StudioWorkflowItem[]>([]);
  const [aiHistory, setAiHistory] = useState<any[]>([]);
  const [savedInsights, setSavedInsights] = useState<SavedInsightItem[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<ApprovalItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Natural Language Task & Command State
  const [taskPrompt, setTaskPrompt] = useState<string>('');
  const [selectedContext, setSelectedContext] = useState<string>('all_modules');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [activeExecutionPlan, setActiveExecutionPlan] = useState<any | null>(null);
  const [selectedAgentForDispatch, setSelectedAgentForDispatch] = useState<AgentDirectoryItem | null>(null);
  const [dispatchTaskInput, setDispatchTaskInput] = useState<string>('');
  const [dispatchResult, setDispatchResult] = useState<any | null>(null);

  // Knowledge Explorer Filter State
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
    setTimeout(() => setToastMessage(null), 3600);
  };

  // 1. Initial Load of Module 05 Data
  const loadModuleData = async () => {
    setIsLoading(true);
    try {
      const [telem, dir, miss, graph, flows, hist, saved, appr] = await Promise.all([
        api.getIntelligenceTelemetry().catch(() => null),
        api.getAgentDirectory().catch(() => []),
        api.getMissions().catch(() => []),
        api.getKnowledgeGraph().catch(() => null),
        api.getStudioWorkflows().catch(() => []),
        api.getAiHistory().catch(() => []),
        api.getSavedIntelligence().catch(() => []),
        api.getPendingApprovals().catch(() => [])
      ]);

      setTelemetry(telem);
      setAgentsDirectory(dir);
      setMissions(miss);
      setKnowledgeGraph(graph);
      setStudioWorkflows(flows);
      setAiHistory(hist);
      setSavedInsights(saved);
      setPendingApprovals(appr);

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
    loadModuleData();
  }, []);

  // 2. Multi-Agent Task Execution
  const handleExecuteTask = async (customPrompt?: string) => {
    const prompt = (customPrompt || taskPrompt).trim();
    if (!prompt) return;

    setIsExecuting(true);
    showToast(`Master Orchestrator formulating execution plan for: "${prompt.slice(0, 40)}..."`);

    try {
      const result = await api.createMission(prompt);
      setActiveExecutionPlan(result);
      setActiveTab('workspace');

      if (result.requires_approval) {
        setApprovalModalData({
          workflowId: result.workflow_id,
          description: result.approval_details || 'Sensitive cross-module institutional action staged for review.'
        });
      }

      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
      const updatedApprovals = await api.getPendingApprovals().catch(() => []);
      setPendingApprovals(updatedApprovals);
      setTaskPrompt('');
    } catch (err: any) {
      showToast(err.message || 'Failed to initialize agentic mission.');
    } finally {
      setIsExecuting(false);
    }
  };

  // 3. Human Approval Resolution
  const handleResolveApproval = async (workflowId: string, approved: boolean) => {
    try {
      const res = await api.approveMission(workflowId, approved);
      showToast(approved ? 'Operation approved & dispatched to target module!' : 'Operation rejected.');
      setApprovalModalData(null);

      if (activeExecutionPlan && activeExecutionPlan.workflow_id === workflowId) {
        setActiveExecutionPlan(res);
      }
      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
      const updatedApprovals = await api.getPendingApprovals().catch(() => []);
      setPendingApprovals(updatedApprovals);
    } catch (err: any) {
      showToast(err.message || 'Approval action failed.');
    }
  };

  // 4. Mission Actions (Pause / Cancel / Retry)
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

  // 6. Direct Agent Dispatch
  const handleDispatchAgentDirect = async () => {
    if (!selectedAgentForDispatch || !dispatchTaskInput.trim()) return;
    setIsExecuting(true);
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
      setIsExecuting(false);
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

  // Role-Aware Suggested Tasks
  const roleSuggestions = useMemo(() => {
    if (currentRole === 'faculty') {
      return [
        { title: 'Discover Research Collaborators', prompt: 'Discover research collaborators with expertise in computer vision and robotics.', category: 'Academic', icon: BookOpen },
        { title: 'Find Industry Experts', prompt: 'Find industry experts for a technical symposium on distributed autonomous systems.', category: 'Industry', icon: Users },
        { title: 'Identify Department Alumni', prompt: 'Identify department alumni working in foundation models in Europe or Japan.', category: 'Alumni', icon: GraduationCap },
        { title: 'Generate Research Insights', prompt: 'Generate authorised research insights from recent institutional capstone projects.', category: 'Governance', icon: FileText }
      ];
    } else if (currentRole === 'alumni') {
      return [
        { title: 'Find Mentoring Opportunities', prompt: 'Find students interested in cybersecurity and robotics whom I can mentor.', category: 'Mentorship', icon: Users },
        { title: 'Discover Professional Connections', prompt: 'Discover professional connections working in my industry across regional chapters.', category: 'Network', icon: Globe },
        { title: 'Identify Collaborations', prompt: 'Discover startup collaboration opportunities with MSEC incubated ventures.', category: 'Innovation', icon: Award },
        { title: 'Explore Institutional Events', prompt: 'Show relevant alumni events and upcoming milestone batch reunions.', category: 'Events', icon: Clock }
      ];
    } else {
      // Student defaults
      return [
        { title: 'Find Alumni in My Career Field', prompt: 'Find alumni working in artificial intelligence and machine learning in Tokyo.', category: 'Alumni Network', icon: GraduationCap },
        { title: 'Discover Internships & Roles', prompt: 'Identify suitable internship opportunities aligned with my computer science curriculum.', category: 'CareerBridge', icon: Briefcase },
        { title: 'Find a Mentor for My Goals', prompt: 'Find a mentor for my career goals in autonomous systems and Japanese recruitment.', category: 'MentorMatch', icon: Users },
        { title: 'Analyse My Technical Skills', prompt: 'Analyse my skills for software engineering internships and suggest learning steps.', category: 'Learning', icon: Zap }
      ];
    }
  }, [currentRole]);

  return (
    <div className="min-h-screen -mx-4 -my-6 p-4 sm:p-8 bg-[#F8F6F1] text-[#17243A] font-sans selection:bg-[#C5A46D]/20 selection:text-[#17243A]">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-6 z-50 px-5 py-3.5 rounded-2xl bg-[#FFFFFF] border border-[#EAE4D9] text-[#17243A] shadow-[0_10px_35px_rgba(23,36,58,0.12)] flex items-center gap-3 text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 text-[#C5A46D] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Human Approval Gate Modal */}
      <AnimatePresence>
        {approvalModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17243A]/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-2xl space-y-5 text-left relative"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C5A46D]/15 border border-[#C5A46D]/30 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-6 h-6 text-[#C5A46D]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#C5A46D] bg-[#C5A46D]/10 px-2.5 py-0.5 rounded-full border border-[#C5A46D]/20">
                    Human Authorization Checkpoint
                  </span>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#17243A] mt-1.5">
                    Consequential Institutional Operation
                  </h3>
                  <p className="text-xs text-[#77808D] mt-1 leading-relaxed">
                    The autonomous agent requires explicit approval before executing this action on live institutional records.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-1.5">
                <span className="text-[10px] font-mono text-[#77808D] uppercase block font-semibold">
                  PROPOSED OPERATION
                </span>
                <p className="text-xs text-[#17243A] font-mono leading-relaxed">
                  {approvalModalData.description}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleResolveApproval(approvalModalData.workflowId, false)}
                  className="px-4 py-2.5 rounded-xl border border-[#EAE4D9] text-[#77808D] hover:text-rose-600 hover:border-rose-300 text-xs font-semibold cursor-pointer transition-all"
                >
                  Reject & Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleResolveApproval(approvalModalData.workflowId, true)}
                  className="px-5 py-2.5 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold hover:brightness-110 active:scale-95 cursor-pointer shadow-md transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C5A46D]" />
                  <span>Authorize Operation</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-[1520px] mx-auto space-y-7">
        {/* =========================================================================
         * MODULE 05 HEADER & EDITORIAL BRANDING
         * ========================================================================= */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-[#EAE4D9]">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A46D] bg-[#C5A46D]/15 px-2.5 py-0.5 rounded-full border border-[#C5A46D]/25 font-mono">
                Module 05
              </span>
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#17243A] tracking-tight">
                MSGI Intelligence
              </h1>
            </div>
            <p className="text-xs text-[#77808D] italic font-serif">
              "Intelligence that moves your institution forward."
            </p>
          </div>

          {/* Telemetry Status Pill */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#EAE4D9] text-xs font-mono text-[#77808D] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Orchestrator:</span>
            <strong className="text-[#17243A]">12 Agents Operational</strong>
            <span className="text-[#EAE4D9]">|</span>
            <span>Latency:</span>
            <strong className="text-emerald-700">{telemetry?.latency_avg_ms || 195}ms</strong>
          </div>
        </header>

        {/* =========================================================================
         * SECTION 3: REFINED TOP NAVIGATION (10 VIEWS)
         * ========================================================================= */}
        <nav className="p-1.5 rounded-2xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 min-w-max">
            {[
              { id: 'home', label: 'Intelligence Home' },
              { id: 'workspace', label: 'AI Workspace' },
              { id: 'directory', label: 'Agent Directory' },
              { id: 'missions', label: 'Active Missions' },
              { id: 'knowledge', label: 'Knowledge Explorer' },
              { id: 'workflows', label: 'Workflow Studio' },
              { id: 'history', label: 'AI History' },
              { id: 'saved', label: 'Saved Intelligence' },
              { id: 'approvals', label: 'Approvals & Requests', badge: pendingApprovals.length > 0 ? pendingApprovals.length : undefined },
              { id: 'settings', label: 'AI Settings' }
            ].map(item => {
              const isCurrent = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as NavigationTab)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    isCurrent
                      ? 'bg-[#17243A] text-white shadow-sm font-bold'
                      : 'text-[#77808D] hover:text-[#17243A] hover:bg-[#F8F6F1]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                      isCurrent
                        ? 'bg-[#C5A46D] text-[#17243A]'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* =========================================================================
         * TAB 1: INTELLIGENCE HOME
         * ========================================================================= */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            {/* Editorial Hero Container */}
            <div className="p-8 sm:p-12 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm relative overflow-hidden space-y-6">
              <div className="max-w-3xl space-y-3">
                <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#C5A46D] block">
                  Autonomous Institutional Operating System
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#17243A] leading-tight">
                  Your institution. One intelligence.
                </h2>
                <p className="text-sm sm:text-base text-[#77808D] leading-relaxed max-w-2xl">
                  Discover knowledge, coordinate intelligent agents, and turn your ideas into action.
                </p>
              </div>

              {/* Large Natural-Language Task Input */}
              <form
                onSubmit={e => {
                  e.preventDefault();
                  handleExecuteTask();
                }}
                className="relative max-w-3xl mt-4"
              >
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] shadow-inner focus-within:border-[#C5A46D] focus-within:bg-[#FFFFFF] transition-all">
                  <input
                    type="text"
                    placeholder={`Describe your goal (e.g. "Find alumni in AI companies in Tokyo who can mentor me")...`}
                    value={taskPrompt}
                    onChange={e => setTaskPrompt(e.target.value)}
                    className="flex-1 px-4 py-3 bg-transparent text-xs sm:text-sm text-[#17243A] placeholder-[#77808D] focus:outline-none font-mono"
                  />
                  <button
                    type="submit"
                    disabled={isExecuting || !taskPrompt.trim()}
                    className="px-6 py-3 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all cursor-pointer font-mono shadow-md flex items-center justify-center gap-2 shrink-0"
                  >
                    <Sparkles className={`w-3.5 h-3.5 text-[#C5A46D] ${isExecuting ? 'animate-spin' : ''}`} />
                    <span>{isExecuting ? 'Orchestrating...' : 'Coordinate Agents'}</span>
                  </button>
                </div>
              </form>

              {/* Role-Specific Suggested Tasks */}
              <div className="pt-2 space-y-2.5">
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#77808D]">
                  Suggested AI Tasks for {currentRole.toUpperCase()}:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {roleSuggestions.map((sug, i) => {
                    const Icon = sug.icon;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleExecuteTask(sug.prompt)}
                        className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#EAE4D9] hover:border-[#C5A46D] hover:shadow-md transition-all text-left cursor-pointer group space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono text-[#C5A46D]">
                          <span>{sug.category}</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </div>
                        <h4 className="text-xs font-bold text-[#17243A] group-hover:text-[#C5A46D] transition-colors line-clamp-1">
                          {sug.title}
                        </h4>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Asymmetric Content Arrangement: Recent Missions & Available Agents */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left 2 Columns: Active Missions & Saved Insights */}
              <div className="lg:col-span-2 space-y-6">
                <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-serif font-bold text-[#17243A]">Recent Multi-Agent Missions</h3>
                      <p className="text-xs text-[#77808D]">Current and completed autonomous institutional workflows.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('missions')}
                      className="text-xs font-mono font-bold text-[#C5A46D] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Mission Control</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {missions.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] text-center text-xs text-[#77808D]">
                      No active missions yet. Enter a task in the command box above to begin.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {missions.slice(0, 3).map(m => (
                        <div
                          key={m.id}
                          className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] hover:border-[#C5A46D]/60 transition-all space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="text-xs font-bold text-[#17243A] line-clamp-1">{m.title}</h4>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-[#77808D] mt-0.5">
                                <span>Progress: {m.completed_steps}/{m.total_steps}</span>
                                <span>•</span>
                                <span>Agents: {m.agents_assigned.join(', ') || 'Multi-Agent Core'}</span>
                              </div>
                            </div>

                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border shrink-0 ${
                              m.status === 'completed'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : m.status === 'awaiting_approval'
                                  ? 'bg-amber-50 text-amber-800 border-amber-300 animate-pulse'
                                  : 'bg-sky-50 text-sky-800 border-sky-300'
                            }`}>
                              {m.status}
                            </span>
                          </div>

                          {/* Progress Bar */}
                          <div className="w-full h-1.5 rounded-full bg-[#EAE4D9] overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#17243A] to-[#C5A46D] rounded-full"
                              style={{ width: `${Math.max(10, m.progress_pct)}%` }}
                            />
                          </div>

                          <div className="flex items-center justify-between text-xs pt-1">
                            <span className="text-[10px] font-mono text-[#77808D]">
                              Created: {m.created_at ? new Date(m.created_at).toLocaleDateString() : 'Recent'}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleInspectMission(m.id)}
                              className="text-xs font-mono font-bold text-[#17243A] hover:text-[#C5A46D] flex items-center gap-1 cursor-pointer"
                            >
                              <span>Inspect Execution Plan</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Saved Intelligence Preview */}
                <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-serif font-bold text-[#17243A]">Saved Intelligence Vault</h3>
                      <p className="text-xs text-[#77808D]">Curated roadmaps, findings, and accreditation analyses.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('saved')}
                      className="text-xs font-mono font-bold text-[#C5A46D] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View All Saved</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {savedInsights.slice(0, 2).map(item => (
                      <div key={item.id} className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-2">
                        <span className="text-[9.5px] font-mono text-[#C5A46D] font-bold uppercase">
                          {item.category}
                        </span>
                        <h4 className="text-xs font-bold text-[#17243A] line-clamp-1">{item.title}</h4>
                        <p className="text-[11px] text-[#77808D] line-clamp-2">{item.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Specialised Agents Preview & Recommended Workflows */}
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-serif font-bold text-[#17243A]">Specialised Agents</h3>
                    <span className="text-[10px] font-mono text-[#C5A46D] font-bold">12 ONLINE</span>
                  </div>

                  <div className="space-y-2.5">
                    {agentsDirectory.slice(0, 5).map(agent => (
                      <div
                        key={agent.id}
                        onClick={() => {
                          setSelectedAgentForDispatch(agent);
                          setActiveTab('directory');
                        }}
                        className="p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] hover:border-[#C5A46D] hover:bg-[#FFFFFF] transition-all cursor-pointer flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] border border-[#EAE4D9] flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 text-[#C5A46D]" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-[#17243A] group-hover:text-[#C5A46D] transition-colors truncate">
                              {agent.name}
                            </h4>
                            <p className="text-[10px] text-[#77808D] font-mono truncate">{agent.category}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-[#77808D] group-hover:text-[#17243A] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('directory')}
                    className="w-full py-2.5 rounded-xl border border-[#EAE4D9] text-[#17243A] hover:bg-[#F8F6F1] text-xs font-mono font-semibold transition-all cursor-pointer text-center block"
                  >
                    Explore All 12 Agents →
                  </button>
                </div>

                {/* Recommended Workflows Preview */}
                <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-3">
                  <h3 className="text-sm font-serif font-bold text-[#17243A]">Recommended Workflows</h3>
                  <div className="space-y-2 text-xs">
                    {studioWorkflows.slice(0, 2).map(wf => (
                      <div key={wf.id} className="p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-1">
                        <span className="text-[9.5px] font-mono text-[#C5A46D] font-bold uppercase">{wf.name}</span>
                        <p className="text-[11px] text-[#77808D] line-clamp-2">{wf.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
         * TAB 2: AI WORKSPACE (MULTI-STEP TASK EXECUTION ENVIRONMENT)
         * ========================================================================= */}
        {activeTab === 'workspace' && (
          <div className="space-y-6">
            {/* Task Input Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#17243A]">AI Task Workspace</h2>
                  <p className="text-xs text-[#77808D] mt-0.5">
                    Enter complex multi-module institutional requests. The orchestrator plans and executes permitted tasks.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-mono text-[#77808D]">Scope:</label>
                  <select
                    value={selectedContext}
                    onChange={e => setSelectedContext(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-[#F8F6F1] border border-[#EAE4D9] text-xs font-mono text-[#17243A] focus:outline-none"
                  >
                    <option value="all_modules">All Institutional Modules</option>
                    <option value="alumni_career">Module 01 & 03 (Alumni & Jobs)</option>
                    <option value="mentorship">Module 04 (Mentorship Hub)</option>
                    <option value="academic">Academic & Accreditation</option>
                  </select>
                </div>
              </div>

              <form
                onSubmit={e => {
                  e.preventDefault();
                  handleExecuteTask();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  placeholder="Enter request (e.g. 'Find AI internships and identify alumni who can guide me')..."
                  value={taskPrompt}
                  onChange={e => setTaskPrompt(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] text-xs sm:text-sm text-[#17243A] placeholder-[#77808D] focus:outline-none focus:border-[#C5A46D] font-mono"
                />
                <button
                  type="submit"
                  disabled={isExecuting || !taskPrompt.trim()}
                  className="px-6 py-3 rounded-2xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold font-mono hover:brightness-110 active:scale-95 disabled:opacity-50 cursor-pointer shadow-md flex items-center gap-2 shrink-0"
                >
                  <Send className={`w-3.5 h-3.5 text-[#C5A46D] ${isExecuting ? 'animate-spin' : ''}`} />
                  <span>Execute Task</span>
                </button>
              </form>
            </div>

            {/* Execution Lifecycle & Structured Results */}
            {activeExecutionPlan ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: 8-Stage Execution Lifecycle */}
                <div className="lg:col-span-1 p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-3">
                    <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-[#17243A]">
                      Execution Lifecycle
                    </h3>
                    <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full font-bold border ${
                      activeExecutionPlan.status === 'completed'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : activeExecutionPlan.status === 'awaiting_approval'
                          ? 'bg-amber-50 text-amber-800 border-amber-300 animate-pulse'
                          : 'bg-sky-50 text-sky-800 border-sky-300'
                    }`}>
                      {activeExecutionPlan.status}
                    </span>
                  </div>

                  <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#EAE4D9]">
                    {activeExecutionPlan.plan.map((step: any, idx: number) => (
                      <div key={idx} className="relative pl-7 space-y-1">
                        <div className={`absolute left-1.5 top-1 w-3.5 h-3.5 rounded-full border-2 bg-[#FFFFFF] ${
                          step.status === 'completed'
                            ? 'border-emerald-600'
                            : step.status === 'awaiting_approval'
                              ? 'border-amber-500 animate-pulse'
                              : 'border-[#77808D]'
                        }`} />
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-[#C5A46D] font-bold">
                            {step.agent_name}
                          </span>
                          <span className="text-[9px] font-mono text-[#77808D] uppercase">
                            {step.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#17243A] leading-relaxed">{step.description}</p>
                        {step.requires_approval && step.status === 'awaiting_approval' && (
                          <button
                            type="button"
                            onClick={() => setApprovalModalData({
                              workflowId: activeExecutionPlan.workflow_id,
                              description: step.description
                            })}
                            className="mt-2 px-3 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono font-bold hover:bg-amber-200 cursor-pointer block"
                          >
                            Requires Approval: Review Action →
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 2 Columns: Structured Results Workspace */}
                <div className="lg:col-span-2 p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-3">
                    <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-[#17243A]">
                      Structured Results
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(JSON.stringify(activeExecutionPlan.results, null, 2));
                          showToast('Results payload copied to clipboard!');
                        }}
                        className="px-2.5 py-1 rounded-lg border border-[#EAE4D9] text-xs font-mono text-[#77808D] hover:text-[#17243A] hover:bg-[#F8F6F1] cursor-pointer flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast('Saved to Institutional Intelligence Vault!')}
                        className="px-2.5 py-1 rounded-lg bg-[#C5A46D]/15 border border-[#C5A46D]/30 text-xs font-mono font-bold text-[#17243A] hover:bg-[#C5A46D]/25 cursor-pointer flex items-center gap-1"
                      >
                        <Bookmark className="w-3 h-3" /> Save to Vault
                      </button>
                    </div>
                  </div>

                  {/* Render Structured Result Cards */}
                  <div className="space-y-4">
                    {Object.entries(activeExecutionPlan.results || {}).map(([agentName, data]: any, i) => (
                      <div key={i} className="p-5 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-3">
                        <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-2">
                          <span className="text-xs font-bold font-serif text-[#17243A]">
                            {agentName}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full font-bold">
                            VERIFIED RESULT
                          </span>
                        </div>

                        {/* Alumni Results */}
                        {data.alumni && (
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono text-[#77808D] block font-semibold">
                              DISCOVERED ALUMNI NODES:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {data.alumni.slice(0, 4).map((al: any, idx: number) => (
                                <div key={idx} className="p-3 rounded-xl bg-[#FFFFFF] border border-[#EAE4D9] space-y-1">
                                  <h5 className="text-xs font-bold text-[#17243A]">{al.name}</h5>
                                  <p className="text-[11px] text-[#77808D]">{al.designation} at {al.company}</p>
                                  <p className="text-[10px] text-[#C5A46D] font-mono">{al.location}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Career / Jobs Results */}
                        {data.jobs && (
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono text-[#77808D] block font-semibold">
                              MATCHED REQUISITIONS:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {data.jobs.slice(0, 4).map((jb: any, idx: number) => (
                                <div key={idx} className="p-3 rounded-xl bg-[#FFFFFF] border border-[#EAE4D9] space-y-1">
                                  <div className="flex items-center justify-between">
                                    <h5 className="text-xs font-bold text-[#17243A]">{jb.title}</h5>
                                    <span className="text-[10px] font-mono text-emerald-700 font-bold">{jb.match_score}%</span>
                                  </div>
                                  <p className="text-[11px] text-[#77808D]">{jb.company} • {jb.location}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Learning Pathway Milestones */}
                        {data.milestones && (
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono text-[#77808D] block font-semibold">
                              {data.pathway_title || 'RECOMMENDED ROADMAP'}:
                            </span>
                            <div className="space-y-1.5">
                              {data.milestones.map((ms: any, idx: number) => (
                                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-[#FFFFFF] border border-[#EAE4D9] text-xs">
                                  <span className="text-[#17243A] font-medium">Phase {ms.order}: {ms.topic}</span>
                                  <span className="text-[10px] font-mono text-[#C5A46D] font-bold">{ms.duration}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Skill Gap Readiness */}
                        {data.readiness_score !== undefined && (
                          <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#EAE4D9] space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-[#17243A]">Role: {data.target_role}</span>
                              <span className="text-emerald-700 font-bold font-mono">{data.readiness_score}% Readiness</span>
                            </div>
                            <div className="text-[11px] text-[#77808D]">
                              Recommended Skills to Acquire: <strong className="text-[#17243A]">{data.skills_missing?.join(', ')}</strong>
                            </div>
                          </div>
                        )}

                        {/* General details / Audit text */}
                        {data.details && (
                          <p className="text-xs text-[#17243A] font-mono bg-[#FFFFFF] p-3 rounded-xl border border-[#EAE4D9]">
                            {data.details}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-12 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] text-center text-xs text-[#77808D] space-y-2">
                <Terminal className="w-8 h-8 text-[#77808D] mx-auto opacity-40" />
                <p>No active execution plan formulation currently loaded.</p>
                <p className="text-[11px] text-[#77808D]">Enter a task in the field above to dispatch the multi-agent engine.</p>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
         * TAB 3: AGENT DIRECTORY (12 SPECIALISED INSTITUTIONAL AGENTS)
         * ========================================================================= */}
        {activeTab === 'directory' && (
          <div className="space-y-6">
            {/* Filter Bar */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#17243A]">Specialised Agent Directory</h2>
                  <p className="text-xs text-[#77808D] mt-0.5">
                    12 operational agents with defined responsibilities, supported tools, and permissions.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-[#77808D] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search agents by task or tool..."
                    value={directorySearch}
                    onChange={e => setDirectorySearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F8F6F1] border border-[#EAE4D9] text-xs text-[#17243A] placeholder-[#77808D] focus:outline-none focus:border-[#C5A46D]"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                {['all', 'Career & Placement', 'Alumni & Outreach', 'Mentorship & Guidance', 'Academic & Innovation', 'Events & Operations', 'Trust & Security'].map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDirectoryCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                      directoryCategory === cat
                        ? 'bg-[#17243A] text-white font-bold'
                        : 'bg-[#F8F6F1] text-[#77808D] hover:text-[#17243A] border border-[#EAE4D9]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 12 Agents Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredAgents.map(agent => (
                <div
                  key={agent.id}
                  className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] hover:border-[#C5A46D] shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] flex items-center justify-center shrink-0">
                          <Bot className="w-5 h-5 text-[#C5A46D]" />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-[#17243A] group-hover:text-[#C5A46D] transition-colors">
                            {agent.name}
                          </h3>
                          <span className="text-[10px] font-mono text-[#77808D]">{agent.category}</span>
                        </div>
                      </div>

                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border shrink-0 ${
                        agent.status === 'running'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-slate-100 text-slate-700 border-slate-300'
                      }`}>
                        {agent.status}
                      </span>
                    </div>

                    <p className="text-xs text-[#77808D] leading-relaxed line-clamp-2">
                      {agent.purpose}
                    </p>

                    <div className="p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-1.5 text-[10.5px] font-mono">
                      <div className="flex items-center justify-between text-[#77808D]">
                        <span>Latency: <strong className="text-[#17243A]">{agent.latency_ms}ms</strong></span>
                        <span>Success: <strong className="text-emerald-700">{agent.success_rate}%</strong></span>
                      </div>
                      <div className="text-[#77808D] truncate">
                        Tools: <span className="text-[#17243A]">{agent.tools.slice(0, 2).join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#EAE4D9] flex items-center justify-between gap-2">
                    <span className="text-[9.5px] font-mono text-[#77808D] truncate">
                      {agent.permission_level}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAgentForDispatch(agent);
                        setDispatchTaskInput(`Execute specialized analysis using ${agent.name}`);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer font-mono"
                    >
                      Dispatch Agent
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Dispatch Modal */}
            <AnimatePresence>
              {selectedAgentForDispatch && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17243A]/40 backdrop-blur-sm">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-2xl space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-3">
                      <div className="flex items-center gap-2.5">
                        <Bot className="w-5 h-5 text-[#C5A46D]" />
                        <h3 className="text-sm font-bold text-[#17243A] font-serif">
                          Dispatch: {selectedAgentForDispatch.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAgentForDispatch(null);
                          setDispatchResult(null);
                        }}
                        className="p-1 rounded-lg text-[#77808D] hover:text-[#17243A]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[#77808D]">Target Task Prompt:</label>
                      <textarea
                        rows={3}
                        value={dispatchTaskInput}
                        onChange={e => setDispatchTaskInput(e.target.value)}
                        className="w-full p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] text-xs text-[#17243A] placeholder-[#77808D] focus:outline-none focus:border-[#C5A46D] font-mono"
                      />
                    </div>

                    {dispatchResult && (
                      <div className="p-3.5 rounded-2xl bg-[#F8F6F1] border border-emerald-300 text-xs font-mono space-y-1">
                        <span className="text-emerald-800 font-bold block">Execution Complete ({dispatchResult.latency_ms}ms)</span>
                        <pre className="text-[10.5px] text-[#17243A] overflow-x-auto max-h-36">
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
                        className="px-4 py-2 rounded-xl text-xs text-[#77808D] hover:text-[#17243A]"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        onClick={handleDispatchAgentDirect}
                        disabled={isExecuting}
                        className="px-5 py-2 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold font-mono cursor-pointer"
                      >
                        {isExecuting ? 'Running...' : 'Run Agent'}
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* =========================================================================
         * TAB 4: ACTIVE MISSIONS (MISSION MANAGEMENT INTERFACE)
         * ========================================================================= */}
        {activeTab === 'missions' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#17243A]">Active Missions</h2>
                <p className="text-xs text-[#77808D] mt-0.5">
                  Track ongoing operations, inspect execution steps, and approve or retry tasks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('workspace')}
                className="px-4 py-2 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold font-mono flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Terminal className="w-3.5 h-3.5 text-[#C5A46D]" />
                <span>New Mission</span>
              </button>
            </div>

            {/* Missions List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {missions.map(m => (
                <div
                  key={m.id}
                  className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-xs font-bold text-[#17243A] line-clamp-2">{m.title}</h4>
                        <span className="text-[10px] font-mono text-[#77808D]">ID: {m.id.slice(0, 12)}...</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border shrink-0 ${
                        m.status === 'completed'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : m.status === 'awaiting_approval'
                            ? 'bg-amber-50 text-amber-800 border-amber-300 animate-pulse'
                            : m.status === 'paused'
                              ? 'bg-slate-100 text-slate-700 border-slate-300'
                              : 'bg-sky-50 text-sky-800 border-sky-300'
                      }`}>
                        {m.status}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10.5px] font-mono text-[#77808D]">
                        <span>Progress: {m.completed_steps}/{m.total_steps} Steps</span>
                        <span className="text-[#17243A] font-bold">{m.progress_pct}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#EAE4D9] overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#17243A] to-[#C5A46D] rounded-full"
                          style={{ width: `${Math.max(8, m.progress_pct)}%` }}
                        />
                      </div>
                    </div>

                    {m.requires_approval && (
                      <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-900 font-mono">
                        Awaiting Authorization: {m.approval_details || 'Sensitive operation staged.'}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#EAE4D9] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {m.status === 'running' && (
                        <button
                          type="button"
                          onClick={() => handleMissionAction(m.id, 'pause')}
                          className="px-2.5 py-1 rounded-lg border border-[#EAE4D9] text-xs text-[#77808D] hover:text-[#17243A] cursor-pointer"
                        >
                          <Pause className="w-3 h-3 inline mr-1" /> Pause
                        </button>
                      )}
                      {m.status === 'paused' && (
                        <button
                          type="button"
                          onClick={() => handleMissionAction(m.id, 'resume')}
                          className="px-2.5 py-1 rounded-lg border border-[#EAE4D9] text-xs text-emerald-700 hover:text-emerald-900 cursor-pointer"
                        >
                          <Play className="w-3 h-3 inline mr-1" /> Resume
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleMissionAction(m.id, 'cancel')}
                        className="px-2.5 py-1 rounded-lg border border-[#EAE4D9] text-xs text-rose-600 hover:text-rose-800 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleInspectMission(m.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#F8F6F1] hover:bg-[#EAE4D9] text-xs font-mono font-bold text-[#17243A] cursor-pointer transition-all"
                    >
                      View Timeline →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Inspected Mission Details View */}
            {selectedMission && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-3">
                  <h3 className="text-sm font-bold text-[#17243A] font-serif">
                    Mission Execution Audit: {selectedMission.id}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedMission(null)}
                    className="text-xs text-[#77808D] hover:text-[#17243A] cursor-pointer font-mono"
                  >
                    Close Inspector ✕
                  </button>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold text-[#C5A46D] uppercase">Execution Logs:</h4>
                  <div className="space-y-2">
                    {(selectedMission.logs || []).map((l: any, idx: number) => (
                      <div key={idx} className="p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] text-xs font-mono flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Bot className="w-4 h-4 text-[#C5A46D]" />
                          <div>
                            <span className="text-[#17243A] font-bold">{l.agent_name}</span>
                            <span className="text-[#77808D] block text-[10px]">Tool: {l.tool_called}</span>
                          </div>
                        </div>
                        <span className="text-emerald-700 font-bold">{l.execution_time_ms}ms</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
         * TAB 5: KNOWLEDGE EXPLORER (INTERACTIVE RELATIONSHIP GRAPH)
         * ========================================================================= */}
        {activeTab === 'knowledge' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#17243A]">Knowledge Explorer</h2>
                  <p className="text-xs text-[#77808D] mt-0.5">
                    Explore multi-entity relationships: Students → Departments → Alumni → Companies → Skills → Mentorship.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-[#77808D] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search knowledge nodes..."
                    value={graphSearchQuery}
                    onChange={e => setGraphSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F8F6F1] border border-[#EAE4D9] text-xs text-[#17243A] placeholder-[#77808D] focus:outline-none focus:border-[#C5A46D]"
                  />
                </div>
              </div>

              {/* Entity Type Filters */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs font-mono">
                {['all', 'department', 'alumni', 'company', 'chapter', 'skill', 'opportunity', 'research'].map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedGraphCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl uppercase transition-all cursor-pointer ${
                      selectedGraphCategory === cat
                        ? 'bg-[#17243A] text-white font-bold'
                        : 'bg-[#F8F6F1] text-[#77808D] hover:text-[#17243A] border border-[#EAE4D9]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Knowledge Graph Topology Canvas & Details Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Canvas Display */}
              <div className="lg:col-span-2 p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm min-h-[460px] flex flex-col justify-between">
                <div className="text-[10px] font-mono text-[#77808D] flex items-center justify-between">
                  <span>RELATIONSHIP TOPOLOGY ({filteredGraphNodes.length} NODES)</span>
                  <span className="text-[#C5A46D] font-bold">TNEA 1309 GROUNDED</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
                  {filteredGraphNodes.map((node, idx) => (
                    <div
                      key={idx}
                      onClick={() => setInspectedEntity(node)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                        inspectedEntity?.id === node.id
                          ? 'bg-[#17243A] text-white border-[#17243A] shadow-md'
                          : 'bg-[#F8F6F1] border-[#EAE4D9] hover:border-[#C5A46D] hover:bg-[#FFFFFF]'
                      }`}
                    >
                      <span className={`text-[8.5px] font-mono uppercase px-1.5 py-0.2 rounded-full border ${
                        inspectedEntity?.id === node.id
                          ? 'text-[#C5A46D] border-[#C5A46D]/40'
                          : 'text-[#77808D] border-[#EAE4D9]'
                      }`}>
                        {node.type}
                      </span>
                      <h4 className="text-xs font-bold truncate">{node.label}</h4>
                      <span className={`text-[9.5px] font-mono block ${inspectedEntity?.id === node.id ? 'text-white/70' : 'text-[#77808D]'}`}>
                        Weight: {node.val}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] font-mono text-[#77808D] text-center pt-2 border-t border-[#EAE4D9]">
                  Select any node to inspect connected relationships and deep-link to the corresponding module.
                </p>
              </div>

              {/* Entity Inspector Panel */}
              <div className="lg:col-span-1 p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
                <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-[#17243A] border-b border-[#EAE4D9] pb-2">
                  Entity Inspector
                </h3>

                {inspectedEntity ? (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase text-[#C5A46D] bg-[#C5A46D]/15 px-2.5 py-0.5 rounded-full border border-[#C5A46D]/25 font-bold">
                        {inspectedEntity.type}
                      </span>
                      <h4 className="text-base font-bold font-serif text-[#17243A] mt-2">{inspectedEntity.label}</h4>
                      <p className="text-xs text-[#77808D]">Node ID: {inspectedEntity.id}</p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-2 text-xs font-mono">
                      <span className="text-[#77808D] block text-[10.5px] font-semibold">CONNECTED GRAPH EDGES:</span>
                      <ul className="space-y-1 text-[#17243A] text-[11px]">
                        <li>• Linked Department: Computer Science & Engineering</li>
                        <li>• Active Placement Corridor: Tokyo AI Forum</li>
                        <li>• Requisition Active: Sony AI & Google DeepMind</li>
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
                        className="w-full py-2.5 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold font-mono flex items-center justify-center gap-1.5 cursor-pointer shadow-sm transition-all"
                      >
                        <span>Open in Corresponding Module</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#C5A46D]" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#77808D]">Select a node on the left to inspect its graph connections.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
         * TAB 6: WORKFLOW STUDIO (VISUAL TRIGGER-ACTION BUILDER)
         * ========================================================================= */}
        {activeTab === 'workflows' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm">
              <h2 className="text-xl font-serif font-bold text-[#17243A]">Workflow Studio</h2>
              <p className="text-xs text-[#77808D] mt-0.5">
                Configure triggers, conditions, assigned agents, and approval checkpoints.
              </p>
            </div>

            {/* Studio Workflows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {studioWorkflows.map(wf => (
                <div
                  key={wf.id}
                  className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] hover:border-[#C5A46D] shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xs font-bold text-[#17243A]">{wf.name}</h3>
                        <span className="text-[10px] font-mono text-[#C5A46D]">{wf.agent}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-emerald-50 text-emerald-800 border border-emerald-300 shrink-0">
                        {wf.status}
                      </span>
                    </div>

                    <p className="text-xs text-[#77808D] leading-relaxed">{wf.description}</p>

                    {/* Pipeline Sequence */}
                    <div className="p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-1.5 text-[10.5px] font-mono">
                      <div className="text-[#17243A] truncate">
                        <strong className="text-[#77808D]">TRIGGER:</strong> {wf.trigger}
                      </div>
                      <div className="text-[#17243A] truncate">
                        <strong className="text-[#77808D]">CONDITION:</strong> {wf.condition}
                      </div>
                      <div className="text-[#17243A] truncate">
                        <strong className="text-[#C5A46D]">ACTION:</strong> {wf.action}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EAE4D9] flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-[#77808D]">
                      Runs: {wf.runs_count} • Last: {wf.last_run}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRunStudioWorkflow(wf.id)}
                      className="px-4 py-1.5 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold font-mono hover:brightness-110 active:scale-95 cursor-pointer shadow-sm flex items-center gap-1.5"
                    >
                      <Play className="w-3 h-3 text-[#C5A46D]" />
                      <span>Run Workflow</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
         * TAB 7: AI HISTORY (AUDIT TRAILS & SEARCH LOGS)
         * ========================================================================= */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm">
              <h2 className="text-xl font-serif font-bold text-[#17243A]">AI Task History</h2>
              <p className="text-xs text-[#77808D] mt-0.5">
                Audit log of previous autonomous agent executions, tool invocations, and runtimes.
              </p>
            </div>

            <div className="space-y-2.5">
              {aiHistory.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#FFFFFF] border border-[#EAE4D9] text-center text-xs text-[#77808D]">
                  No previous task history logged.
                </div>
              ) : (
                aiHistory.map((h, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#EAE4D9] hover:border-[#C5A46D] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-[#F8F6F1] border border-[#EAE4D9] flex items-center justify-center shrink-0">
                        <Terminal className="w-4 h-4 text-[#C5A46D]" />
                      </div>
                      <div>
                        <span className="text-[#17243A] font-bold">{h.agent_name}</span>
                        <span className="text-[#77808D] block text-[10.5px]">Tool: {h.tool_called}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[10.5px] text-[#77808D]">
                      <span>Latency: <strong className="text-emerald-700">{h.execution_time_ms}ms</strong></span>
                      <span>•</span>
                      <span>{h.timestamp ? new Date(h.timestamp).toLocaleTimeString() : 'Recent'}</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold text-[9px] uppercase">
                        {h.status || 'OK'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
         * TAB 8: SAVED INTELLIGENCE (SAVED REPORTS & RECOMMENDATIONS)
         * ========================================================================= */}
        {activeTab === 'saved' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm">
              <h2 className="text-xl font-serif font-bold text-[#17243A]">Saved Intelligence Vault</h2>
              <p className="text-xs text-[#77808D] mt-0.5">
                Saved institutional reports, career roadmaps, and research syndication summaries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedInsights.map(item => (
                <div
                  key={item.id}
                  className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-mono text-[#C5A46D] bg-[#C5A46D]/15 px-2.5 py-0.5 rounded-full border border-[#C5A46D]/25 font-bold uppercase">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-[#77808D]">{item.timestamp}</span>
                  </div>

                  <h3 className="text-xs font-bold text-[#17243A] font-serif">{item.title}</h3>
                  <p className="text-xs text-[#77808D] leading-relaxed">{item.summary}</p>

                  <div className="pt-2 border-t border-[#EAE4D9] flex items-center justify-between">
                    <span className="text-[10px] font-mono text-emerald-700 font-bold">Encrypted in Vault</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(item.summary);
                        showToast('Intelligence copied to clipboard!');
                      }}
                      className="text-xs font-mono text-[#17243A] hover:text-[#C5A46D] flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <Copy className="w-3 h-3" /> Copy Summary
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
         * TAB 9: APPROVALS & REQUESTS (HUMAN AUTHORIZATION INTERFACE)
         * ========================================================================= */}
        {activeTab === 'approvals' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm">
              <h2 className="text-xl font-serif font-bold text-[#17243A]">Approvals & Requests</h2>
              <p className="text-xs text-[#77808D] mt-0.5">
                Review and authorize operations requiring human confirmation before execution.
              </p>
            </div>

            <div className="space-y-4">
              {pendingApprovals.map(appr => (
                <div
                  key={appr.id}
                  className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#EAE4D9] pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase font-bold text-[#C5A46D] bg-[#C5A46D]/15 px-2.5 py-0.5 rounded-full border border-[#C5A46D]/25">
                        {appr.requesting_agent}
                      </span>
                      <h3 className="text-sm font-bold text-[#17243A] mt-1 font-serif">{appr.mission_title}</h3>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-amber-50 text-amber-800 border border-amber-300">
                      {appr.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                    <div className="p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-1">
                      <strong className="text-[#77808D] block text-[10px]">REQUESTED OPERATION:</strong>
                      <p className="text-[#17243A]">{appr.requested_operation}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] space-y-1">
                      <strong className="text-[#77808D] block text-[10px]">REASON & IMPACT:</strong>
                      <p className="text-[#17243A]">{appr.reason}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-mono text-[#77808D]">
                      Permission: <strong>{appr.required_permission}</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleResolveApproval(appr.mission_id, false)}
                        className="px-4 py-2 rounded-xl border border-[#EAE4D9] text-[#77808D] hover:text-rose-600 hover:border-rose-300 text-xs font-semibold cursor-pointer transition-all"
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResolveApproval(appr.mission_id, true)}
                        className="px-5 py-2 rounded-xl bg-[#17243A] hover:bg-[#20304c] text-white text-xs font-bold font-mono cursor-pointer shadow-sm flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D]" />
                        <span>Authorize Action</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
         * TAB 10: AI SETTINGS (GOVERNANCE & REASONING CONFIGURATION)
         * ========================================================================= */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm">
              <h2 className="text-xl font-serif font-bold text-[#17243A]">AI Settings & Governance</h2>
              <p className="text-xs text-[#77808D] mt-0.5">
                Configure human-in-the-loop approval thresholds, permission boundaries, and reasoning profiles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
                <h3 className="text-xs font-bold font-mono uppercase text-[#17243A] flex items-center gap-2">
                  <Key className="w-4 h-4 text-[#C5A46D]" />
                  Institutional Clearance
                </h3>
                <div className="space-y-2.5 text-xs font-mono">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9]">
                    <span>Authenticated Persona:</span>
                    <strong className="text-[#17243A] uppercase">{currentRole}</strong>
                  </div>
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9]">
                    <span>Approval Gates:</span>
                    <strong className="text-emerald-700">Strictly Enforced</strong>
                  </div>
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9]">
                    <span>Data Boundary Matrix:</span>
                    <strong className="text-emerald-700">TNEA 1309 RBAC</strong>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#EAE4D9] shadow-sm space-y-4">
                <h3 className="text-xs font-bold font-mono uppercase text-[#17243A] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#C5A46D]" />
                  Reasoning Engine Providers
                </h3>
                <div className="space-y-2.5">
                  {telemetry?.active_models.map(m => (
                    <div key={m.id} className="p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#EAE4D9] flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="text-[#17243A] font-bold block">{m.name}</span>
                        <span className="text-[10.5px] text-[#77808D]">Latency: {m.latency_ms}ms</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 text-[9px] font-bold uppercase">
                        {m.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
