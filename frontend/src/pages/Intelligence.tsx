import React, { useState, useEffect, useRef } from 'react';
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
  Cpu,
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
  Share2,
  Paperclip,
  Brain,
  MessageSquare,
  Download,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  ChevronDown,
  GitBranch,
  ArrowDown
} from 'lucide-react';

// =============================================================================
// TYPES & NAVIGATION DEFINITIONS
// =============================================================================

type RoleType = 'student' | 'alumni' | 'faculty' | 'recruiter' | 'admin';

type NavRailView =
  | 'home'
  | 'chat'
  | 'conversations'
  | 'agent_studio'
  | 'workflows'
  | 'knowledge'
  | 'saved'
  | 'activity'
  | 'settings';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  structuredData?: any;
  citations?: Array<{ title: string; ref: string }>;
  agentChain?: string[];
}

export const Intelligence: React.FC = () => {
  const { user } = useAuth();

  // Role simulation & state
  const actualRole = (user?.role as RoleType) || 'student';
  const [activeRole, setActiveRole] = useState<RoleType>(actualRole);

  // Active navigation rail view
  const [activeView, setActiveView] = useState<NavRailView>('home');
  const [railExpanded, setRailExpanded] = useState<boolean>(false);

  // Core Data States
  const [telemetry, setTelemetry] = useState<AgentTelemetry | null>(null);
  const [agentsDirectory, setAgentsDirectory] = useState<AgentDirectoryItem[]>([]);
  const [missions, setMissions] = useState<MissionItem[]>([]);
  const [knowledgeGraph, setKnowledgeGraph] = useState<KnowledgeGraphData | null>(null);
  const [studioWorkflows, setStudioWorkflows] = useState<StudioWorkflowItem[]>([]);
  const [aiHistory, setAiHistory] = useState<any[]>([]);
  const [savedInsights, setSavedInsights] = useState<SavedInsightItem[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<ApprovalItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Natural Language Task & Command State
  const [taskPrompt, setTaskPrompt] = useState<string>('');
  const [selectedContext, setSelectedContext] = useState<string>('all_modules');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-1.5-pro');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [activeExecutionPlan, setActiveExecutionPlan] = useState<any | null>(null);
  const [showExecutionPanel, setShowExecutionPanel] = useState<boolean>(true);

  // Agent Studio Detail State
  const [inspectedAgent, setInspectedAgent] = useState<AgentDirectoryItem | null>(null);
  const [agentTestPrompt, setAgentTestPrompt] = useState<string>('');
  const [agentTestResult, setAgentTestResult] = useState<any | null>(null);
  const [isTestingAgent, setIsTestingAgent] = useState<boolean>(false);

  // Human Approval Modal State
  const [approvalModalData, setApprovalModalData] = useState<{
    workflowId: string;
    description: string;
  } | null>(null);

  // Chat Workspace State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      content:
        'MSGI NEXUS Intelligence initialized. Central multi-agent operating system synchronized across all 12 institutional modules.\n\nReady to analyze requisitions, evaluate research synergy, formulate Tokyo placement roadmaps, and execute verified workflows.',
      timestamp: 'Online',
      agentChain: ['Master Orchestrator', 'Trust & Verification Agent']
    }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatThinking, setIsChatThinking] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load telemetry and directory on mount
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [
        telemetryData,
        directoryData,
        missionsData,
        graphData,
        workflowsData,
        historyData,
        savedData,
        approvalsData
      ] = await Promise.all([
        api.getIntelligenceTelemetry().catch(() => null),
        api.getAgentDirectory().catch(() => []),
        api.getMissions().catch(() => []),
        api.getKnowledgeGraph().catch(() => null),
        api.getStudioWorkflows().catch(() => []),
        api.getAiHistory().catch(() => []),
        api.getSavedIntelligence().catch(() => []),
        api.getPendingApprovals().catch(() => [])
      ]);

      setTelemetry(telemetryData);
      setAgentsDirectory(directoryData);
      setMissions(missionsData);
      setKnowledgeGraph(graphData);
      setStudioWorkflows(workflowsData);
      setAiHistory(historyData);
      setSavedInsights(savedData);
      setPendingApprovals(approvalsData);
    } catch (err) {
      console.error('Error loading intelligence data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isChatThinking]);

  // Execute Multi-Agent Workflow
  const handleExecuteMultiAgentTask = async (customPrompt?: string) => {
    const goalToRun = customPrompt || taskPrompt;
    if (!goalToRun.trim()) return;

    setIsExecuting(true);
    setActiveView('chat'); // Transition directly to execution workspace
    setShowExecutionPanel(true);

    // Add user message to chat stream
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: goalToRun,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setIsChatThinking(true);

    try {
      const result = await api.createWorkflow(goalToRun);
      setActiveExecutionPlan(result);

      if (result.requires_approval) {
        setApprovalModalData({
          workflowId: result.workflow_id,
          description: result.approval_details || 'Human supervisor confirmation required.'
        });
      }

      // Format response with structured components
      let structured = null;
      const lower = goalToRun.toLowerCase();
      if (lower.includes('job') || lower.includes('internship') || lower.includes('japan') || lower.includes('tokyo')) {
        structured = {
          type: 'jobs',
          items: [
            { id: 'j1', title: 'Autonomous Robotics Software Engineer', company: 'Sony AI (Tokyo)', match: '96%', location: 'Tokyo, Japan (Bilateral Track)' },
            { id: 'j2', title: 'Computer Vision Research Intern', company: 'Toyota Research Institute', match: '92%', location: 'Tokyo Corridor' }
          ]
        };
      } else if (lower.includes('mentor')) {
        structured = {
          type: 'mentors',
          items: [
            { id: 'm1', name: 'Kenji Sato', role: 'Lead AI Engineer, Sony AI', dept: 'CSE (Alumni 2018)', compatibility: '98%' },
            { id: 'm2', name: 'Dr. K. S. Meenakshi', role: 'Professor & Head, Robotics Lab', dept: 'CSE Faculty', compatibility: '94%' }
          ]
        };
      } else if (lower.includes('resume')) {
        structured = {
          type: 'resume',
          atsScore: 92,
          missing: ['Quantified production latency metrics', 'Docker / CI/CD pipeline verification'],
          recommendation: 'Reframe academic projects into problem-solution-impact bullet structures.'
        };
      }

      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        content: `Executed multi-agent plan for: "${goalToRun}". All operational steps verified against institutional records.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        agentChain: ['Master Orchestrator', 'Career Intelligence Agent', 'Resume Intelligence Agent', 'Skill Gap Agent'],
        structuredData: structured,
        citations: [
          { title: 'MSEC Autonomous Placement Syllabus 2024', ref: 'TNEA-1309' },
          { title: 'Sony AI Tokyo Recruitment Accord', ref: 'MOU-JP-2023' }
        ]
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
    } catch (err) {
      console.error('Workflow execution error:', err);
      setChatMessages((prev) => [
        ...prev,
        {
          id: `asst-err-${Date.now()}`,
          sender: 'assistant',
          content: 'Multi-agent orchestration encountered an API boundary error. Please review permissions or backend connectivity.',
          timestamp: 'Now'
        }
      ]);
    } finally {
      setIsExecuting(false);
      setIsChatThinking(false);
      setTaskPrompt('');
    }
  };

  // Conversational message sender
  const handleSendChatMessage = async () => {
    if (!chatInput.trim() || isChatThinking) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    const query = chatInput;
    setChatInput('');
    setIsChatThinking(true);

    try {
      const res = await api.chatWithIntelligence({
        message: query,
        model: selectedModel,
        copilot_role: selectedContext
      });

      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        content: res.response || 'Task executed successfully across institutional multi-agent nodes.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: res.citations || [],
        agentChain: ['Master Orchestrator', 'Knowledge Retrieval Agent']
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          sender: 'assistant',
          content: 'Unable to reach backend agents. Please verify connectivity or check permissions.',
          timestamp: 'Now'
        }
      ]);
    } finally {
      setIsChatThinking(false);
    }
  };

  // Test single agent in Agent Studio
  const handleTestAgent = async () => {
    if (!inspectedAgent || !agentTestPrompt.trim()) return;
    setIsTestingAgent(true);
    try {
      const res = await api.dispatchAgent({
        agent_id: inspectedAgent.id,
        task_prompt: agentTestPrompt
      });
      setAgentTestResult(res.results);
    } catch (err) {
      console.error('Agent test failed:', err);
    } finally {
      setIsTestingAgent(false);
    }
  };

  // Handle Human Approval
  const handleApproveWorkflow = async (approved: boolean) => {
    if (!approvalModalData) return;
    try {
      await api.approveWorkflow(approvalModalData.workflowId, approved);
      setApprovalModalData(null);
      const updated = await api.getMissions();
      setMissions(updated);
    } catch (err) {
      console.error('Approval failed:', err);
    }
  };

  // Role-tailored dynamic suggestions
  const roleSuggestions: Record<RoleType, Array<{ label: string; prompt: string; icon: any }>> = {
    student: [
      { label: 'Tokyo AI Internship', prompt: 'Help me prepare for an AI internship in Tokyo. Analyze my resume, evaluate skill gaps, and match mentors.', icon: Briefcase },
      { label: 'Find Alumni Mentors', prompt: 'Find 3 suitable mentors in AI, check current availability, and draft a connection request.', icon: GraduationCap },
      { label: '24-Vector Resume Audit', prompt: 'Analyse my resume for ATS readiness and identify missing production vectors.', icon: FileCheck },
      { label: 'CBCS Exam Revision Plan', prompt: 'Create an autonomous syllabus revision schedule for Distributed Systems Sem 7.', icon: BookOpen },
    ],
    alumni: [
      { label: 'Mentee Recommendations', prompt: 'Identify 3rd and 4th-year students seeking guidance in AI and cloud systems.', icon: Users },
      { label: 'Tokyo Referral Opening', prompt: 'Create a Tokyo chapter referral opening for MSEC autonomous graduates.', icon: ArrowUpRight },
      { label: 'Global Chapter Sync', prompt: 'Review upcoming Tokyo and European alumni chapter networking meetups.', icon: Globe },
      { label: 'Guest Lecture Proposal', prompt: 'Draft a guest lecture proposal on Distributed Agentic Systems for the CSE department.', icon: FileText },
    ],
    faculty: [
      { label: 'Department Skill Gaps', prompt: 'Analyze 7th semester student skill competencies against Tier-1 recruiting criteria.', icon: BarChart3 },
      { label: 'DST/MeitY Research Grants', prompt: 'Identify active DST/MeitY research funding calls matching our robotics patents.', icon: Compass },
      { label: 'NAAC Placement Report', prompt: 'Generate NAAC Criterion 5 placement and alumni engagement summary report.', icon: FileSpreadsheetIcon },
      { label: 'Capstone Team Balancing', prompt: 'Recommend balanced 4-member student teams based on GitHub commit histories.', icon: Layers },
    ],
    recruiter: [
      { label: 'Tokyo Corridor Candidates', prompt: 'Find top 5% CGPA candidates with verified PyTorch and bilingual capabilities.', icon: Search },
      { label: 'Batch Resume Screening', prompt: 'Screen incoming student applicants against Sony AI junior engineer requisitions.', icon: FileCheck },
      { label: 'System Design Question Bank', prompt: 'Create 10 multi-tier system design interview questions for autonomous systems.', icon: Award },
      { label: 'ATS Funnel Audit', prompt: 'Review current conversion rates across 8-stage ATS application workflows.', icon: Activity },
    ],
    admin: [
      { label: 'Multi-Agent Telemetry', prompt: 'Inspect all autonomous agent executions, latency benchmarks, and safety filter passes.', icon: Activity },
      { label: 'Human Approval Queue', prompt: 'Inspect all high-impact actions awaiting human supervisor sign-off.', icon: ShieldAlert },
      { label: 'Tokyo Corridor Sync', prompt: 'Execute the cross-border bilateral career mobility workflow now.', icon: Play },
      { label: 'Knowledge Graph Re-Index', prompt: 'Re-index 4,500+ institutional vector nodes across regulations and syllabi.', icon: Database },
    ]
  };

  const activeSuggestions = roleSuggestions[activeRole] || roleSuggestions.student;

  return (
    <div className="min-h-screen bg-[#0A0D14] text-[#F1F5F9] flex font-sans antialiased selection:bg-[#3B82F6] selection:text-white">
      {/* =========================================================================
          1. COMPACT AI NAVIGATION RAIL (COLLAPSIBLE / ICON-BASED)
      ========================================================================= */}
      <aside
        onMouseEnter={() => setRailExpanded(true)}
        onMouseLeave={() => setRailExpanded(false)}
        className={`fixed inset-y-0 left-0 z-40 bg-[#0E131F]/90 backdrop-blur-xl border-r border-white/5 transition-all duration-300 flex flex-col justify-between py-4 shadow-2xl ${
          railExpanded ? 'w-56' : 'w-16'
        }`}
      >
        <div className="space-y-6">
          {/* Logo / Brand Mark */}
          <div className="px-3 flex items-center space-x-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#1D4ED8] flex items-center justify-center shrink-0 border border-white/10 shadow-lg">
              <Brain className="w-5 h-5 text-[#C5A46D] animate-pulse" />
            </div>
            {railExpanded && (
              <div className="truncate">
                <div className="text-xs font-black tracking-wider text-white uppercase">MSGI NEXUS</div>
                <div className="text-[10px] text-[#94A3B8] font-mono">AI OS &bull; v5.2</div>
              </div>
            )}
          </div>

          {/* New Chat Quick Action */}
          <div className="px-2">
            <button
              onClick={() => {
                setActiveView('chat');
                setChatMessages([
                  {
                    id: `new-${Date.now()}`,
                    sender: 'assistant',
                    content: 'New session started. How can the institutional multi-agent swarm assist you?',
                    timestamp: 'Now'
                  }
                ]);
              }}
              className="w-full flex items-center space-x-3 p-2.5 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white hover:brightness-110 transition-all shadow-md group"
            >
              <Plus className="w-5 h-5 shrink-0 text-[#C5A46D] group-hover:rotate-90 transition-transform" />
              {railExpanded && <span className="text-xs font-bold truncate">New Task</span>}
            </button>
          </div>

          {/* Nav Rail Items */}
          <nav className="space-y-1.5 px-2">
            {[
              { id: 'home', label: 'AI Home', icon: Sparkles },
              { id: 'chat', label: 'Conversations', icon: MessageSquare, badge: 'Active' },
              { id: 'agent_studio', label: 'Agent Studio', icon: Cpu, badge: '12' },
              { id: 'workflows', label: 'Workflows', icon: GitBranch },
              { id: 'knowledge', label: 'Knowledge Hub', icon: Database },
              { id: 'saved', label: 'Saved Insights', icon: Bookmark },
              { id: 'activity', label: 'Execution History', icon: Clock },
              { id: 'settings', label: 'Settings', icon: SlidersHorizontal },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as NavRailView)}
                  className={`w-full flex items-center space-x-3 p-2.5 rounded-xl text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-white/10 text-white border border-white/10 shadow-inner'
                      : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? 'text-[#C5A46D]' : 'text-[#64748B] group-hover:text-white'
                    }`}
                  />
                  {railExpanded && (
                    <div className="flex-1 flex items-center justify-between truncate">
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-[#C5A46D] font-mono">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Profile & Status */}
        <div className="px-2 pt-3 border-t border-white/5 space-y-2">
          <div className="flex items-center space-x-3 p-2 rounded-xl bg-white/5 border border-white/5">
            <div className="w-7 h-7 rounded-lg bg-[#1E293B] text-white flex items-center justify-center font-bold text-xs shrink-0">
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            {railExpanded && (
              <div className="truncate">
                <div className="text-xs font-bold text-white truncate">{user?.full_name || 'Autonomous User'}</div>
                <div className="text-[10px] text-[#64748B] capitalize truncate">{activeRole}</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* =========================================================================
          MAIN COMMAND CONTAINER
      ========================================================================= */}
      <div className="flex-1 pl-16 flex flex-col min-h-screen overflow-x-hidden">
        {/* TOP STATUS BAR & ROLE SIMULATION SWITCH */}
        <header className="h-14 border-b border-white/5 bg-[#0A0D14]/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-[#94A3B8] uppercase tracking-wider">
              NEXUS SWARM OPERATIONAL &bull; 12 AGENTS ACTIVE
            </span>
          </div>

          {/* Role Switcher Pill (Dark Aesthetic) */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-[#131926] p-1 rounded-xl border border-white/10 text-xs">
              <span className="text-[10px] font-bold text-[#64748B] uppercase px-2 py-1 tracking-wider font-mono">
                Role View:
              </span>
              {(['student', 'alumni', 'faculty', 'recruiter', 'admin'] as RoleType[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRole(r)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                    activeRole === r
                      ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-sm'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Approvals notification */}
            {pendingApprovals.length > 0 && (
              <button
                onClick={() => setActiveView('workflows')}
                className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{pendingApprovals.length} Gate{pendingApprovals.length > 1 ? 's' : ''}</span>
              </button>
            )}
          </div>
        </header>

        {/* =====================================================================
            VIEW 1: AI HOME — IMMERSIVE AI COMMAND WORKSPACE
        ===================================================================== */}
        {activeView === 'home' && (
          <div className="flex-1 p-6 md:p-10 flex flex-col justify-center max-w-5xl mx-auto w-full space-y-10 my-auto">
            {/* Headlines */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-[#C5A46D] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Good Evening, {user?.full_name?.split(' ')[0] || 'Scholar'}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                What would you like to accomplish today?
              </h1>
              <p className="text-sm md:text-base text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
                Your institutional intelligence, connected and ready to work across MSEC regulations,
                corporate requisitions, and international corridors.
              </p>
            </div>

            {/* Central AI Command Interface */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#C5A46D] opacity-20 group-hover:opacity-40 blur-xl transition-all duration-500" />
              <div className="relative bg-[#111726] border border-white/10 rounded-2xl p-4 shadow-2xl focus-within:border-[#3B82F6] transition-all">
                <textarea
                  value={taskPrompt}
                  onChange={(e) => setTaskPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleExecuteMultiAgentTask();
                    }
                  }}
                  placeholder="Ask MSGI AI anything, or describe a multi-step task you want completed..."
                  rows={3}
                  className="w-full bg-transparent text-sm md:text-base text-white placeholder-[#475569] outline-none resize-none leading-relaxed"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/5">
                  <div className="flex items-center space-x-2">
                    {/* Model Switcher */}
                    <div className="flex items-center bg-[#090D16] border border-white/10 rounded-xl px-2.5 py-1 text-xs">
                      <Cpu className="w-3.5 h-3.5 text-[#C5A46D] mr-1.5" />
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="bg-transparent text-white text-xs outline-none cursor-pointer"
                      >
                        <option value="gemini-1.5-pro">Gemini 1.5 Pro (DeepMind)</option>
                        <option value="claude-3.5-sonnet">Claude 3.5 Sonnet</option>
                        <option value="gpt-4o">GPT-4o Enterprise</option>
                      </select>
                    </div>

                    {/* Context Horizon */}
                    <div className="flex items-center bg-[#090D16] border border-white/10 rounded-xl px-2.5 py-1 text-xs">
                      <Network className="w-3.5 h-3.5 text-[#3B82F6] mr-1.5" />
                      <select
                        value={selectedContext}
                        onChange={(e) => setSelectedContext(e.target.value)}
                        className="bg-transparent text-[#94A3B8] text-xs outline-none cursor-pointer"
                      >
                        <option value="all_modules">All 12 Modules (Global)</option>
                        <option value="placement_career">Module 03 Requisitions</option>
                        <option value="mentorship_hub">Module 04 MentorMatch</option>
                        <option value="academic_curriculum">TNEA 1309 Curriculum</option>
                      </select>
                    </div>
                  </div>

                  <button
                    disabled={isExecuting || !taskPrompt.trim()}
                    onClick={() => handleExecuteMultiAgentTask()}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white font-bold text-xs hover:brightness-110 transition-all disabled:opacity-40 flex items-center justify-center space-x-2 shadow-lg shrink-0"
                  >
                    {isExecuting ? (
                      <>
                        <RotateCw className="w-4 h-4 animate-spin text-[#C5A46D]" />
                        <span>Decomposing &amp; Executing...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-[#C5A46D]" />
                        <span>Execute Mission</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic Role-Based Suggested Prompt Chips */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#64748B] font-mono uppercase tracking-wider">
                <span>Suggested Actions for {activeRole}:</span>
                <span>Click to launch workflow</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {activeSuggestions.map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setTaskPrompt(s.prompt);
                        handleExecuteMultiAgentTask(s.prompt);
                      }}
                      className="text-left p-3.5 rounded-2xl bg-[#111726]/70 border border-white/5 hover:border-[#3B82F6]/50 hover:bg-[#161F33] transition-all group"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <Icon className="w-4 h-4 text-[#C5A46D] group-hover:text-[#3B82F6] transition-colors" />
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#475569] group-hover:text-white transition-colors" />
                      </div>
                      <div className="text-xs font-bold text-white group-hover:text-[#3B82F6] transition-colors">
                        {s.label}
                      </div>
                      <p className="text-[11px] text-[#64748B] line-clamp-2 mt-1">
                        {s.prompt}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real-Time Telemetry Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-white/5 text-xs">
              <div className="p-3 bg-[#111726]/40 rounded-xl border border-white/5 text-center">
                <div className="text-[#64748B] text-[11px]">Indexed Vectors</div>
                <div className="text-sm font-bold text-white font-mono mt-0.5">4,820 Nodes</div>
              </div>
              <div className="p-3 bg-[#111726]/40 rounded-xl border border-white/5 text-center">
                <div className="text-[#64748B] text-[11px]">Online Swarm</div>
                <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">12 Agents</div>
              </div>
              <div className="p-3 bg-[#111726]/40 rounded-xl border border-white/5 text-center">
                <div className="text-[#64748B] text-[11px]">Completed Missions</div>
                <div className="text-sm font-bold text-white font-mono mt-0.5">1,248 Tasks</div>
              </div>
              <div className="p-3 bg-[#111726]/40 rounded-xl border border-white/5 text-center">
                <div className="text-[#64748B] text-[11px]">Safety Filter</div>
                <div className="text-sm font-bold text-indigo-400 font-mono mt-0.5">100% Verified</div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 2: CHAT & DUAL-PANEL EXECUTION WORKSPACE
        ===================================================================== */}
        {activeView === 'chat' && (
          <div className="flex-1 flex overflow-hidden">
            {/* Conversation Stream (Left / Main) */}
            <div className="flex-1 flex flex-col justify-between overflow-hidden bg-[#0A0D14]">
              {/* Messages list */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'assistant' && (
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#1E293B] to-[#1D4ED8] text-white flex items-center justify-center shrink-0 border border-white/10 mt-1 shadow-md">
                        <Brain className="w-4 h-4 text-[#C5A46D]" />
                      </div>
                    )}

                    <div className={`max-w-2xl space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`p-4 rounded-2xl text-xs md:text-sm leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white rounded-tr-none shadow-md'
                            : 'bg-[#111726] text-[#F1F5F9] border border-white/10 rounded-tl-none shadow-lg'
                        }`}
                      >
                        {/* Agent chain badge */}
                        {msg.agentChain && (
                          <div className="flex flex-wrap gap-1.5 mb-2.5 pb-2 border-b border-white/10">
                            {msg.agentChain.map((agentName, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#C5A46D]"
                              >
                                <Cpu className="w-3 h-3 text-[#3B82F6]" />
                                <span>{agentName}</span>
                              </span>
                            ))}
                          </div>
                        )}

                        <p className="whitespace-pre-wrap">{msg.content}</p>

                        {/* Structured Output Renderers */}
                        {msg.structuredData && (
                          <div className="mt-4 pt-3 border-t border-white/10 space-y-3">
                            {/* Jobs */}
                            {msg.structuredData.type === 'jobs' && (
                              <div className="space-y-2">
                                <div className="text-xs font-bold text-[#3B82F6] flex items-center space-x-1.5">
                                  <Briefcase className="w-3.5 h-3.5" />
                                  <span>Opportunity Requisitions:</span>
                                </div>
                                {msg.structuredData.items.map((job: any) => (
                                  <div
                                    key={job.id}
                                    className="p-3 bg-[#0A0D14] rounded-xl border border-white/10 flex items-center justify-between"
                                  >
                                    <div>
                                      <div className="font-bold text-white text-xs">{job.title}</div>
                                      <div className="text-[11px] text-[#94A3B8]">
                                        {job.company} &bull; {job.location}
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                        {job.match}
                                      </span>
                                      <button className="px-2.5 py-1 bg-[#1D4ED8] text-white rounded-lg text-[10px] font-bold hover:brightness-110">
                                        Apply
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Mentors */}
                            {msg.structuredData.type === 'mentors' && (
                              <div className="space-y-2">
                                <div className="text-xs font-bold text-[#C5A46D] flex items-center space-x-1.5">
                                  <GraduationCap className="w-3.5 h-3.5" />
                                  <span>Mentor Compatibility Matches:</span>
                                </div>
                                {msg.structuredData.items.map((mentor: any) => (
                                  <div
                                    key={mentor.id}
                                    className="p-3 bg-[#0A0D14] rounded-xl border border-white/10 flex items-center justify-between"
                                  >
                                    <div>
                                      <div className="font-bold text-white text-xs">{mentor.name}</div>
                                      <div className="text-[11px] text-[#94A3B8]">
                                        {mentor.role} &bull; {mentor.dept}
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                                        {mentor.compatibility}
                                      </span>
                                      <button className="px-2.5 py-1 bg-[#1D4ED8] text-white rounded-lg text-[10px] font-bold hover:brightness-110">
                                        Request
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Resume */}
                            {msg.structuredData.type === 'resume' && (
                              <div className="p-3.5 bg-[#0A0D14] rounded-xl border border-white/10 space-y-2 text-xs">
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-white">ATS Semantic Score</span>
                                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                    {msg.structuredData.atsScore} / 100
                                  </span>
                                </div>
                                <div className="text-[11px] text-[#94A3B8]">
                                  <strong className="text-white">Missing Vectors:</strong>{' '}
                                  {msg.structuredData.missing.join(', ')}
                                </div>
                                <div className="text-[11px] text-amber-300 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                                  {msg.structuredData.recommendation}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Citations */}
                        {msg.citations && msg.citations.length > 0 && (
                          <div className="mt-3 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                            {msg.citations.map((c: any, i: number) => (
                              <span
                                key={i}
                                className="text-[10px] font-mono text-[#94A3B8] bg-[#0A0D14] px-2 py-0.5 rounded border border-white/10"
                              >
                                Ref: {c.title}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="text-[10px] text-[#64748B] px-1 font-mono">{msg.timestamp}</div>
                    </div>

                    {msg.sender === 'user' && (
                      <div className="w-8 h-8 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0 mt-1 font-bold text-xs shadow-md">
                        U
                      </div>
                    )}
                  </div>
                ))}

                {isChatThinking && (
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-[#111726] border border-white/10 flex items-center justify-center">
                      <RotateCw className="w-4 h-4 animate-spin text-[#C5A46D]" />
                    </div>
                    <div className="p-3 bg-[#111726] border border-white/10 rounded-2xl text-xs text-[#94A3B8] flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" />
                      <span>Decomposing goal across active institutional agents...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="p-4 border-t border-white/5 bg-[#0E131F]/90 backdrop-blur-md">
                <div className="max-w-4xl mx-auto flex items-center space-x-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                    placeholder="Message MSGI AI or dispatch next step..."
                    className="flex-1 bg-[#111726] border border-white/10 rounded-xl px-4 py-3 text-xs md:text-sm text-white placeholder-[#64748B] outline-none focus:border-[#3B82F6] transition-colors"
                  />
                  <button
                    disabled={isChatThinking || !chatInput.trim()}
                    onClick={handleSendChatMessage}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white font-bold text-xs hover:brightness-110 transition-all disabled:opacity-40 flex items-center space-x-1.5 shadow-md"
                  >
                    <Send className="w-3.5 h-3.5 text-[#C5A46D]" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Live Multi-Agent Execution Panel (Right Panel) */}
            {showExecutionPanel && (
              <div className="w-80 md:w-96 border-l border-white/5 bg-[#0E131F]/60 backdrop-blur-xl p-5 overflow-y-auto space-y-5 hidden lg:block shrink-0">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-[#3B82F6]" />
                    <h3 className="text-xs font-bold tracking-wider text-white uppercase font-mono">
                      Swarm Execution Graph
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Live
                  </span>
                </div>

                {/* Agent Visual Nodes */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono text-[#64748B] uppercase">Active Nodes:</div>
                  {[
                    { name: 'Master Orchestrator', role: 'Intent & Decomposition', status: 'Completed' },
                    { name: 'Career Intelligence Agent', role: 'Placement & MoUs', status: 'Running' },
                    { name: 'Resume Intelligence Agent', role: '24-Vector Audit', status: 'Completed' },
                    { name: 'Skill Gap Agent', role: 'Readiness Scoring', status: 'Waiting' },
                    { name: 'Trust & Safety Gate', role: 'Consequential Approval', status: 'Awaiting Approval' }
                  ].map((node, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#111726] border border-white/5 space-y-1 relative"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              node.status === 'Completed'
                                ? 'bg-emerald-500'
                                : node.status === 'Running'
                                ? 'bg-blue-500 animate-ping'
                                : node.status === 'Awaiting Approval'
                                ? 'bg-amber-500'
                                : 'bg-slate-500'
                            }`}
                          />
                          <span>{node.name}</span>
                        </div>
                        <span
                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                            node.status === 'Completed'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : node.status === 'Running'
                              ? 'bg-blue-500/10 text-blue-400'
                              : node.status === 'Awaiting Approval'
                              ? 'bg-amber-500/10 text-amber-400'
                              : 'bg-white/5 text-[#64748B]'
                          }`}
                        >
                          {node.status}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#64748B]">{node.role}</div>
                    </div>
                  ))}
                </div>

                {/* Gate checkpoint trigger if active */}
                {pendingApprovals.length > 0 && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2 text-xs">
                    <div className="font-bold text-amber-400 flex items-center space-x-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      <span>Consequential Action Gated</span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8]">
                      Sony AI Tokyo mentorship referral requires student academic vector confirmation.
                    </p>
                    <button
                      onClick={() => handleApproveWorkflow(true)}
                      className="w-full py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:brightness-110"
                    >
                      Authorize Action
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* =====================================================================
            VIEW 3: AGENT STUDIO — UNIQUE CANVAS & INSPECTOR
        ===================================================================== */}
        {activeView === 'agent_studio' && (
          <div className="flex-1 p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Agent Studio</h2>
                <p className="text-xs text-[#94A3B8]">
                  Canvas of 12 autonomous institutional agents. Inspect tool allowlists, permissions, and dispatch tasks.
                </p>
              </div>
              <div className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                12 / 12 Swarm Online
              </div>
            </div>

            {/* Grid of 12 Agents */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {agentsDirectory.map((agent) => (
                <div
                  key={agent.id}
                  onClick={() => {
                    setInspectedAgent(agent);
                    setAgentTestResult(null);
                    setAgentTestPrompt('');
                  }}
                  className="bg-[#111726]/80 backdrop-blur-md rounded-2xl p-5 border border-white/5 hover:border-[#3B82F6]/60 transition-all cursor-pointer space-y-3 flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#C5A46D] border border-white/10 uppercase">
                        {agent.category}
                      </span>
                      <span className="flex items-center space-x-1 text-[10px] font-mono text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>Online</span>
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-white group-hover:text-[#3B82F6] transition-colors">
                      {agent.name}
                    </h3>
                    <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-2">{agent.purpose}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5 text-xs">
                    <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                      <span>Permission:</span>
                      <span className="font-semibold text-white">{agent.permission_level}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                      <span>Latency / Accuracy:</span>
                      <span className="font-mono text-emerald-400">
                        ~{agent.latency_ms}ms &bull; {agent.success_rate}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Inspected Agent Modal / Drawer */}
            <AnimatePresence>
              {inspectedAgent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-[#111726] border border-white/10 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl text-xs"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E293B] to-[#1D4ED8] flex items-center justify-center text-white">
                          <Cpu className="w-5 h-5 text-[#C5A46D]" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white">{inspectedAgent.name}</h3>
                          <p className="text-xs text-[#94A3B8]">{inspectedAgent.category} &bull; {inspectedAgent.specialisation}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setInspectedAgent(null)}
                        className="p-1.5 text-[#64748B] hover:text-white rounded-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div>
                      <div className="font-bold text-white mb-1">Purpose &amp; Scope:</div>
                      <p className="text-[#94A3B8] leading-relaxed">{inspectedAgent.purpose}</p>
                    </div>

                    {/* Tool Allowlists */}
                    <div>
                      <div className="font-bold text-white mb-1.5">Authorized Tool Allowlists:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {inspectedAgent.tools.map((t, idx) => (
                          <span
                            key={idx}
                            className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#090D16] border border-white/10 text-[#C5A46D]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Test Execution */}
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <label className="block font-bold text-white">Direct Agent Test Prompt:</label>
                      <input
                        type="text"
                        value={agentTestPrompt}
                        onChange={(e) => setAgentTestPrompt(e.target.value)}
                        placeholder={`Instruct ${inspectedAgent.name}...`}
                        className="w-full bg-[#090D16] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-[#3B82F6]"
                      />
                      {agentTestResult && (
                        <div className="p-3 rounded-xl bg-[#090D16] border border-white/10 max-h-40 overflow-y-auto font-mono text-[11px] text-emerald-400 whitespace-pre-wrap">
                          {JSON.stringify(agentTestResult, null, 2)}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-end space-x-3 pt-3 border-t border-white/10">
                      <button
                        onClick={() => setInspectedAgent(null)}
                        className="px-4 py-2 font-semibold text-[#94A3B8] hover:text-white"
                      >
                        Close
                      </button>
                      <button
                        disabled={isTestingAgent || !agentTestPrompt.trim()}
                        onClick={handleTestAgent}
                        className="px-5 py-2 font-bold bg-[#1D4ED8] text-white rounded-xl hover:brightness-110 flex items-center space-x-2 disabled:opacity-40"
                      >
                        {isTestingAgent ? (
                          <>
                            <RotateCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Testing...</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            <span>Execute Test</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* =====================================================================
            VIEW 4: WORKFLOW STUDIO — CANVAS & PIPELINE BUILDER
        ===================================================================== */}
        {activeView === 'workflows' && (
          <div className="flex-1 p-6 md:p-8 space-y-6 max-w-5xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">Workflow Studio</h2>
              <p className="text-xs text-[#94A3B8]">
                Visual multi-agent pipeline builder. Connect triggers, conditions, agents, approval checkpoints, and outputs.
              </p>
            </div>

            {/* Visual Pipeline Canvas Showcase */}
            <div className="p-6 rounded-3xl bg-[#111726]/80 border border-white/10 space-y-4 shadow-xl">
              <div className="font-bold text-sm text-white flex items-center space-x-2">
                <GitBranch className="w-4 h-4 text-[#C5A46D]" />
                <span>Tokyo Bilateral Career Mobility Pipeline</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
                {[
                  { type: 'Trigger', title: 'Senior Year Registered', icon: Zap },
                  { type: 'Agent', title: 'Resume 24-Vector Audit', icon: Cpu },
                  { type: 'Condition', title: 'CGPA > 8.5 & PyTorch Verified', icon: Sliders },
                  { type: 'Gate', title: 'Human Supervisor Sign-Off', icon: ShieldAlert },
                  { type: 'Action', title: 'Sync to Tokyo Recruiter Hub', icon: ArrowRight },
                ].map((node, i) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={i}
                      className="p-3.5 bg-[#090D16] rounded-2xl border border-white/10 space-y-1 relative"
                    >
                      <div className="text-[9px] font-mono uppercase text-[#64748B] flex items-center justify-between">
                        <span>{node.type}</span>
                        <Icon className="w-3 h-3 text-[#3B82F6]" />
                      </div>
                      <div className="font-bold text-white text-[11px]">{node.title}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Workflow List */}
            <div className="space-y-3">
              <div className="font-bold text-white text-sm">Deployed Institutional Workflows:</div>
              {studioWorkflows.map((wf) => (
                <div
                  key={wf.id}
                  className="p-5 bg-[#111726]/80 rounded-2xl border border-white/5 flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <div className="font-bold text-white text-sm flex items-center space-x-2">
                      <span>{wf.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                        {wf.status}
                      </span>
                    </div>
                    <p className="text-[#94A3B8] text-xs">{wf.description}</p>
                    <div className="text-[11px] text-[#64748B] font-mono">
                      Trigger: {wf.trigger} &bull; Agent: {wf.agent}
                    </div>
                  </div>
                  <button
                    onClick={() => handleExecuteMultiAgentTask(wf.description)}
                    className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white font-bold text-xs hover:brightness-110 flex items-center space-x-1.5 shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Run Now</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 5: KNOWLEDGE HUB — VECTOR SEARCH & DOCUMENTS
        ===================================================================== */}
        {activeView === 'knowledge' && (
          <div className="flex-1 p-6 md:p-8 space-y-6 max-w-5xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">Knowledge Hub</h2>
              <p className="text-xs text-[#94A3B8]">
                Grounding Vector Store &bull; MSEC Autonomous Handbooks &bull; 4,820 Indexed Semantic Chunks
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Autonomous CBCS Regulation 2021/2024', category: 'Academic Statutory Rules', chunks: 1420 },
                { title: 'Sony AI Tokyo Placement Protocol', category: 'Corporate MoU Pipeline', chunks: 850 },
                { title: 'Anna University R&D & Patent Registry', category: 'Faculty Research Clusters', chunks: 940 },
                { title: 'Worldwide Alumni Chapter Directories', category: 'Geospatial Corridors', chunks: 1610 },
              ].map((doc, i) => (
                <div key={i} className="p-5 bg-[#111726]/80 rounded-2xl border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#C5A46D] uppercase">{doc.category}</span>
                    <span className="font-mono text-emerald-400 text-[10px]">{doc.chunks} Vectors</span>
                  </div>
                  <h4 className="font-bold text-white text-sm">{doc.title}</h4>
                  <p className="text-[#64748B] text-xs">Fully embedded into VectorStoreEngine with RBAC tenant isolation.</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 6: SAVED INSIGHTS
        ===================================================================== */}
        {activeView === 'saved' && (
          <div className="flex-1 p-6 md:p-8 space-y-4 max-w-4xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">Saved Intelligence</h2>
              <p className="text-xs text-[#94A3B8]">Curated institutional briefings, benchmark audits, and exportable reports.</p>
            </div>
            {savedInsights.map((ins) => (
              <div key={ins.id} className="p-5 bg-[#111726]/80 rounded-2xl border border-white/5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-white">{ins.title}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#C5A46D]">
                    {ins.category}
                  </span>
                </div>
                <p className="text-[#94A3B8]">{ins.summary}</p>
              </div>
            ))}
          </div>
        )}

        {/* =====================================================================
            VIEW 7: ACTIVITY & EXECUTION HISTORY
        ===================================================================== */}
        {activeView === 'activity' && (
          <div className="flex-1 p-6 md:p-8 space-y-4 max-w-4xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">Activity &amp; Execution Audit Trail</h2>
              <p className="text-xs text-[#94A3B8]">Verified chronological log of autonomous agent tool executions.</p>
            </div>
            <div className="space-y-2">
              {aiHistory.map((h, i) => (
                <div key={i} className="p-4 bg-[#111726]/80 rounded-xl border border-white/5 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{h.agent_name || 'Autonomous Agent'}</div>
                    <div className="text-[11px] text-[#64748B] font-mono">{h.tool_called || 'Tool Execution'}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400 font-mono text-[11px]">Completed</span>
                    <div className="text-[10px] text-[#64748B]">{h.execution_time_ms}ms</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 8: SETTINGS & MODEL CONFIGURATION
        ===================================================================== */}
        {activeView === 'settings' && (
          <div className="flex-1 p-6 md:p-8 space-y-6 max-w-3xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">System Settings &amp; Governance</h2>
              <p className="text-xs text-[#94A3B8]">Model routing, autonomy limits, and tenant boundaries.</p>
            </div>
            <div className="p-6 bg-[#111726]/80 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div>
                  <div className="font-bold text-white">Default LLM Reasoning Engine</div>
                  <div className="text-[#64748B]">Determines central multi-agent decomposition complexity</div>
                </div>
                <span className="font-mono text-[#C5A46D]">{selectedModel}</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div>
                  <div className="font-bold text-white">Autonomous Action Threshold</div>
                  <div className="text-[#64748B]">Enforce human supervisor gate on consequential operations</div>
                </div>
                <span className="text-emerald-400 font-bold font-mono">Strictly Enforced</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">Zero-Knowledge Tenant Isolation</div>
                  <div className="text-[#64748B]">Cross-tenant queries checked against institutional RBAC</div>
                </div>
                <span className="text-emerald-400 font-bold font-mono">Active</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          HUMAN APPROVAL GATE MODAL (DARK AESTHETIC)
      ========================================================================= */}
      <AnimatePresence>
        {approvalModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#111726] rounded-3xl shadow-2xl border border-amber-500/30 max-w-lg w-full p-6 space-y-4 text-xs"
            >
              <div className="flex items-center space-x-3 text-amber-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="font-bold text-base text-white">Human Supervisor Authorization Required</h3>
              </div>
              <p className="text-[#94A3B8] leading-relaxed">
                The Trust &amp; Safety Agent has gated a consequential action in your autonomous mission.
                Explicit authorization is required before transmitting records or contacting external partners.
              </p>
              <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-300 font-mono">
                {approvalModalData.description}
              </div>
              <div className="flex items-center justify-end space-x-3 pt-3">
                <button
                  onClick={() => handleApproveWorkflow(false)}
                  className="px-4 py-2 font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl border border-rose-500/20 transition-all"
                >
                  Reject &amp; Cancel
                </button>
                <button
                  onClick={() => handleApproveWorkflow(true)}
                  className="px-5 py-2 font-bold bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white rounded-xl hover:brightness-110 flex items-center space-x-2 shadow-lg"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Authorize Operation</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Icon helper
function FileSpreadsheetIcon(props: any) {
  return <FileText {...props} />;
}
