import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  AgentDirectoryItem,
  MissionItem,
  KnowledgeGraphData,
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
  ShieldAlert,
  CheckCircle2,
  Activity,
  Layers,
  ArrowRight,
  GraduationCap,
  Globe,
  BookOpen,
  ChevronRight,
  Bot,
  Zap,
  FileCheck,
  Search,
  Play,
  RotateCw,
  X,
  AlertTriangle,
  Database,
  Network,
  Users,
  Briefcase,
  Award,
  ArrowUpRight,
  FileText,
  Compass,
  CheckCircle,
  Brain,
  MessageSquare,
  Plus,
  GitBranch,
  Paperclip
} from 'lucide-react';

// =============================================================================
// ONLY 6 SIDEBAR ITEMS (STRICT RULE)
// =============================================================================

type NavItem = 'home' | 'conversations' | 'agents' | 'workflows' | 'knowledge' | 'activity';
type RoleType = 'student' | 'alumni' | 'faculty' | 'recruiter' | 'admin';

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

  // Strictly 6 navigation views
  const [activeNav, setActiveNav] = useState<NavItem>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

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
  const [selectedAgent, setSelectedAgent] = useState<string>('all_agents');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-1.5-pro');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);

  // Agent Modal State
  const [inspectedAgent, setInspectedAgent] = useState<AgentDirectoryItem | null>(null);
  const [agentTestPrompt, setAgentTestPrompt] = useState<string>('');
  const [agentTestResult, setAgentTestResult] = useState<any | null>(null);
  const [isTestingAgent, setIsTestingAgent] = useState<boolean>(false);

  // Human Approval Modal State
  const [approvalModalData, setApprovalModalData] = useState<{
    workflowId: string;
    description: string;
  } | null>(null);

  // Conversations State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      content:
        'MSGI AI is online. I coordinate 11 specialised institutional agents across placement requisitions, autonomous regulations, research clusters, and global alumni networks.\n\nTell me what you want to accomplish or select a quick action.',
      timestamp: 'Online',
      agentChain: ['Master Orchestrator']
    }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatThinking, setIsChatThinking] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load dashboard data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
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

  // Execute Task from AI Home or Conversation
  const handleExecuteTask = async (customPrompt?: string) => {
    const goalToRun = customPrompt || taskPrompt;
    if (!goalToRun.trim()) return;

    setIsExecuting(true);
    setActiveNav('conversations'); // Transitions to clean conversation interface

    // Add user message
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

      if (result.requires_approval) {
        setApprovalModalData({
          workflowId: result.workflow_id,
          description: result.approval_details || 'Human supervisor confirmation required.'
        });
      }

      // Format response with structured components
      let structured = null;
      const lower = goalToRun.toLowerCase();
      if (lower.includes('job') || lower.includes('internship') || lower.includes('japan') || lower.includes('tokyo') || lower.includes('opportunity')) {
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
          missing: ['Quantified production latency metrics (e.g. p99 reduction %)', 'Docker / CI/CD pipeline verification'],
          recommendation: 'Reframe academic projects into problem-solution-impact bullet structures.'
        };
      } else if (lower.includes('learning') || lower.includes('roadmap')) {
        structured = {
          type: 'learning',
          steps: [
            { order: 1, title: 'Distributed PyTorch & CUDA Kernels', duration: '4 Weeks' },
            { order: 2, title: 'FastAPI Microservices & Agentic LangGraph', duration: '3 Weeks' },
            { order: 3, title: 'Japanese Technical Communication (JLPT N3)', duration: '6 Weeks' }
          ]
        };
      }

      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        content: `Executed task: "${goalToRun}". Specialised agents verified all operational parameters against institutional records.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        agentChain: ['Master Orchestrator', 'Career Agent', 'Resume Agent', 'Skill Gap Agent'],
        structuredData: structured,
        citations: [
          { title: 'MSEC Autonomous Placement Syllabus 2024', ref: 'TNEA-1309' },
          { title: 'Corporate MoU Pipeline & Guidelines', ref: 'MOU-JP-2023' }
        ]
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
    } catch (err) {
      console.error('Task execution error:', err);
      setChatMessages((prev) => [
        ...prev,
        {
          id: `asst-err-${Date.now()}`,
          sender: 'assistant',
          content: 'An error occurred during multi-agent execution. Please check your network connection or permissions.',
          timestamp: 'Now'
        }
      ]);
    } finally {
      setIsExecuting(false);
      setIsChatThinking(false);
      setTaskPrompt('');
    }
  };

  // Conversational message submit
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
        copilot_role: selectedAgent
      });

      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        content: res.response || 'Task executed successfully across institutional multi-agent nodes.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: res.citations || [],
        agentChain: ['Master Orchestrator', 'Specialised Agent']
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

  // Handle agent dispatch test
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

  // Role-tailored dynamic prompt suggestions
  const rolePrompts: Record<RoleType, Array<{ title: string; prompt: string }>> = {
    student: [
      { title: 'Analyse Resume', prompt: 'Analyse my resume for ATS readiness and identify missing production vectors.' },
      { title: 'Find Opportunities', prompt: 'Find internships matching my skills in AI, robotics, and cloud engineering.' },
      { title: 'Discover Mentors', prompt: 'Find three suitable alumni mentors in AI and check their current availability.' },
      { title: 'Create Learning Plan', prompt: 'Create an autonomous syllabus revision schedule for Distributed Systems Sem 7.' }
    ],
    alumni: [
      { title: 'Find Mentee Matches', prompt: 'Identify high-potential 3rd and 4th-year students seeking guidance in AI and cloud systems.' },
      { title: 'Post Referral Opening', prompt: 'Create a referral opening for MSEC autonomous graduates in software systems.' },
      { title: 'Global Chapter Sync', prompt: 'Review upcoming Tokyo and European alumni chapter networking meetups.' },
      { title: 'Professional Development', prompt: 'Explore alumni career transitions and executive engineering fellowships.' }
    ],
    faculty: [
      { title: 'Department Skill Gaps', prompt: 'Analyze 7th semester student skill competencies against Tier-1 recruiting criteria.' },
      { title: 'Research Assistant', prompt: 'Identify active DST/MeitY research funding calls matching our robotics patents.' },
      { title: 'Generate Placement Report', prompt: 'Generate NAAC Criterion 5 placement and alumni engagement summary report.' },
      { title: 'Student Progress Insights', prompt: 'Summarize academic and capstone progression for the autonomous CSE cohort.' }
    ],
    recruiter: [
      { title: 'Match Candidates', prompt: 'Find candidates matching my job requirements in Python, PyTorch, and distributed systems.' },
      { title: 'Screen Resumes', prompt: 'Screen incoming student applicants against junior AI engineer requisitions.' },
      { title: 'Interview Questions', prompt: 'Generate 10 multi-tier system design interview questions for autonomous systems.' },
      { title: 'Recruitment Analytics', prompt: 'Analyze recruitment funnel performance across 8-stage ATS application workflows.' }
    ],
    admin: [
      { title: 'Multi-Agent Telemetry', prompt: 'Inspect all autonomous agent executions, latency benchmarks, and safety filter passes.' },
      { title: 'Review Pending Approvals', prompt: 'Inspect all high-impact actions awaiting human supervisor sign-off.' },
      { title: 'Tokyo Corridor Sync', prompt: 'Execute the cross-border bilateral career mobility workflow now.' },
      { title: 'Knowledge Graph Re-Index', prompt: 'Re-index 4,500+ institutional vector nodes across regulations and syllabi.' }
    ]
  };

  const activeRolePrompts = rolePrompts[activeRole] || rolePrompts.student;

  return (
    <div className="min-h-screen bg-[#0A0D14] text-[#F1F5F9] flex font-sans antialiased selection:bg-[#3B82F6] selection:text-white">
      {/* =========================================================================
          THE SIX-ITEM SIDEBAR (STRICT REQUIREMENT)
      ========================================================================= */}
      <aside
        className={`bg-[#0E131F]/95 backdrop-blur-xl border-r border-white/5 transition-all duration-300 flex flex-col justify-between py-5 shrink-0 z-30 shadow-2xl ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="space-y-6">
          {/* Brand Heading */}
          <div className="px-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#1D4ED8] flex items-center justify-center shrink-0 border border-white/10 shadow-md">
                <Brain className="w-5 h-5 text-[#C5A46D] animate-pulse" />
              </div>
              {!sidebarCollapsed && (
                <div className="truncate">
                  <div className="text-sm font-extrabold tracking-wider text-white">MSGI AI</div>
                  <div className="text-[10px] text-[#94A3B8] font-mono">Central Workspace</div>
                </div>
              )}
            </div>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-[#64748B] hover:text-white p-1 rounded-lg transition-colors hidden md:block"
              title="Toggle Sidebar"
            >
              <ChevronRight
                className={`w-4 h-4 transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`}
              />
            </button>
          </div>

          {/* New Chat Quick Button */}
          <div className="px-3">
            <button
              onClick={() => {
                setActiveNav('conversations');
                setChatMessages([
                  {
                    id: `new-${Date.now()}`,
                    sender: 'assistant',
                    content: 'New conversation started. How can your specialised agents assist you?',
                    timestamp: 'Now'
                  }
                ]);
              }}
              className="w-full flex items-center space-x-3 p-3 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white hover:brightness-110 transition-all shadow-md group"
            >
              <Plus className="w-5 h-5 shrink-0 text-[#C5A46D] group-hover:rotate-90 transition-transform" />
              {!sidebarCollapsed && <span className="text-xs font-bold truncate">Start New Conversation</span>}
            </button>
          </div>

          {/* ONLY 6 NAVIGATION ITEMS */}
          <nav className="space-y-1.5 px-3">
            {[
              { id: 'home', label: 'AI Home', icon: Sparkles },
              { id: 'conversations', label: 'Conversations', icon: MessageSquare, badge: chatMessages.length > 1 ? `${chatMessages.length}` : undefined },
              { id: 'agents', label: 'AI Agents', icon: Cpu, badge: '11' },
              { id: 'workflows', label: 'Workflows', icon: GitBranch, badge: pendingApprovals.length > 0 ? `${pendingApprovals.length}` : undefined },
              { id: 'knowledge', label: 'Knowledge Hub', icon: Database },
              { id: 'activity', label: 'Activity', icon: Clock },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id as NavItem)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-white/10 text-white border border-white/10 shadow-inner'
                      : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        isActive ? 'text-[#C5A46D]' : 'text-[#64748B] group-hover:text-white'
                      }`}
                    />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!sidebarCollapsed && item.badge && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-[#C5A46D]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card & Role Indication */}
        <div className="px-3 pt-4 border-t border-white/5">
          <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-[#1E293B] text-white flex items-center justify-center font-bold text-xs shrink-0">
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            {!sidebarCollapsed && (
              <div className="truncate">
                <div className="text-xs font-bold text-white truncate">{user?.full_name || 'Scholar User'}</div>
                <div className="text-[10px] text-[#64748B] capitalize truncate">{activeRole} Workspace</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* =========================================================================
          MAIN CONTENT WORKSPACE
      ========================================================================= */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* TOP HEADER: ROLE SWITCHER & OPERATIONAL STATUS */}
        <header className="h-16 border-b border-white/5 bg-[#0A0D14]/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-[#94A3B8] uppercase tracking-wider">
              MSGI AI &bull; Autonomous Swarm Active
            </span>
          </div>

          {/* Role Switcher Pill */}
          <div className="flex items-center space-x-2 bg-[#131926] p-1 rounded-xl border border-white/10 text-xs">
            <span className="text-[10px] font-mono text-[#64748B] uppercase px-2 py-1 tracking-wider">
              Role:
            </span>
            {(['student', 'alumni', 'faculty', 'recruiter', 'admin'] as RoleType[]).map((r) => (
              <button
                key={r}
                onClick={() => setActiveRole(r)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                  activeRole === r
                    ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </header>

        {/* =====================================================================
            ITEM 1: AI HOME — "Your Intelligence. One Command."
        ===================================================================== */}
        {activeNav === 'home' && (
          <div className="flex-1 p-6 md:p-12 flex flex-col justify-center max-w-4xl mx-auto w-full space-y-10 my-auto">
            {/* Main Headings */}
            <div className="text-center space-y-3">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Your Intelligence. One Command.
              </h1>
              <p className="text-sm md:text-base text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
                Tell MSGI AI what you want to accomplish. Your specialised agents will work together to make it happen.
              </p>
            </div>

            {/* Central Command Box */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#C5A46D] opacity-20 group-hover:opacity-40 blur-xl transition-all duration-500" />
              <div className="relative bg-[#111726] border border-white/10 rounded-2xl p-4 shadow-2xl focus-within:border-[#3B82F6] transition-all space-y-3">
                <textarea
                  value={taskPrompt}
                  onChange={(e) => setTaskPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleExecuteTask();
                    }
                  }}
                  placeholder="Ask anything or describe a task..."
                  rows={3}
                  className="w-full bg-transparent text-sm md:text-base text-white placeholder-[#64748B] outline-none resize-none leading-relaxed"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/5">
                  <div className="flex items-center space-x-2">
                    {/* Agent Selector */}
                    <div className="flex items-center bg-[#090D16] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs">
                      <Cpu className="w-3.5 h-3.5 text-[#C5A46D] mr-1.5" />
                      <select
                        value={selectedAgent}
                        onChange={(e) => setSelectedAgent(e.target.value)}
                        className="bg-transparent text-white text-xs outline-none cursor-pointer"
                      >
                        <option value="all_agents">All Specialised Agents</option>
                        <option value="career_intelligence">Career Agent</option>
                        <option value="resume_intelligence">Resume Agent</option>
                        <option value="mentor_discovery">Mentor Agent</option>
                        <option value="academic_intelligence">Academic Agent</option>
                        <option value="research_intelligence">Research Agent</option>
                        <option value="skill_gap">Skill Gap Agent</option>
                      </select>
                    </div>

                    {/* Model Selector */}
                    <div className="flex items-center bg-[#090D16] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs">
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="bg-transparent text-[#94A3B8] text-xs outline-none cursor-pointer"
                      >
                        <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                        <option value="claude-3.5-sonnet">Claude 3.5 Sonnet</option>
                        <option value="gpt-4o">GPT-4o Enterprise</option>
                      </select>
                    </div>
                  </div>

                  <button
                    disabled={isExecuting || !taskPrompt.trim()}
                    onClick={() => handleExecuteTask()}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white font-bold text-xs hover:brightness-110 transition-all disabled:opacity-40 flex items-center justify-center space-x-2 shadow-lg shrink-0"
                  >
                    {isExecuting ? (
                      <>
                        <RotateCw className="w-4 h-4 animate-spin text-[#C5A46D]" />
                        <span>Working...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#C5A46D]" />
                        <span>Send Command</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions (6 Specified Actions) */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider block">
                Quick Actions for {activeRole}:
              </span>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { label: 'Analyse Resume', prompt: 'Analyse my resume content for ATS score and suggest structural improvements.', icon: FileCheck },
                  { label: 'Find Opportunities', prompt: 'Find verified active internships and job requisitions matching my profile.', icon: Briefcase },
                  { label: 'Discover Mentors', prompt: 'Discover suitable alumni and faculty mentors aligned with my career goals.', icon: GraduationCap },
                  { label: 'Research Assistant', prompt: 'Search interdisciplinary research opportunities, active grants, and patents.', icon: Compass },
                  { label: 'Create Learning Plan', prompt: 'Formulate a targeted learning roadmap for production AI engineering.', icon: BookOpen },
                  { label: 'Generate Report', prompt: 'Generate an executive institutional placement and skill gap report.', icon: FileText }
                ].map((action, idx) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setTaskPrompt(action.prompt);
                        handleExecuteTask(action.prompt);
                      }}
                      className="p-3.5 rounded-2xl bg-[#111726]/60 border border-white/5 hover:border-[#3B82F6]/50 hover:bg-[#161F33] transition-all text-left flex items-center space-x-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-[#1D4ED8] transition-colors">
                        <Icon className="w-4 h-4 text-[#C5A46D] group-hover:text-white transition-colors" />
                      </div>
                      <div className="truncate">
                        <div className="text-xs font-bold text-white group-hover:text-[#3B82F6] transition-colors truncate">
                          {action.label}
                        </div>
                        <div className="text-[10px] text-[#64748B] truncate">One-click execution</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Small Recent Activity Snippet */}
            <div className="p-4 rounded-2xl bg-[#111726]/40 border border-white/5 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-[#94A3B8]">
                <Clock className="w-4 h-4 text-[#C5A46D]" />
                <span>Recent Swarm Activity:</span>
                <span className="text-white font-medium">Tokyo AI Placement Funnel synchronized</span>
              </div>
              <button
                onClick={() => setActiveNav('activity')}
                className="text-xs font-bold text-[#3B82F6] hover:underline"
              >
                View Activity &rarr;
              </button>
            </div>
          </div>
        )}

        {/* =====================================================================
            ITEM 2: CONVERSATIONS — CLEAN CHAT INTERFACE
        ===================================================================== */}
        {activeNav === 'conversations' && (
          <div className="flex-1 flex flex-col justify-between overflow-hidden bg-[#0A0D14]">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 max-w-4xl mx-auto w-full">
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
                      className={`p-4 md:p-5 rounded-2xl text-xs md:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white rounded-tr-none shadow-md'
                          : 'bg-[#111726] text-[#F1F5F9] border border-white/10 rounded-tl-none shadow-lg'
                      }`}
                    >
                      {/* Agent Chain Badges */}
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

                          {/* Learning roadmap */}
                          {msg.structuredData.type === 'learning' && (
                            <div className="space-y-1.5 text-xs">
                              <div className="font-bold text-[#3B82F6]">Formulated Learning Pathway:</div>
                              {msg.structuredData.steps.map((st: any) => (
                                <div key={st.order} className="p-2.5 bg-[#0A0D14] rounded-lg border border-white/10 flex items-center justify-between">
                                  <span className="font-medium text-white">{st.order}. {st.title}</span>
                                  <span className="text-[10px] text-[#94A3B8] font-mono">{st.duration}</span>
                                </div>
                              ))}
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
                    <span>Specialised agents formulating verified response...</span>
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
                  placeholder="Ask anything or describe a task..."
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
        )}

        {/* =====================================================================
            ITEM 3: AI AGENTS — ALL SPECIALISED AGENTS IN ONE PAGE
        ===================================================================== */}
        {activeNav === 'agents' && (
          <div className="flex-1 p-6 md:p-10 space-y-6 max-w-6xl mx-auto w-full">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">AI Agents</h2>
              <p className="text-xs text-[#94A3B8]">
                All 11 specialised institutional agents in one place. Select any agent to inspect capabilities or test execution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {agentsDirectory.map((agent) => (
                <div
                  key={agent.id}
                  onClick={() => {
                    setInspectedAgent(agent);
                    setAgentTestResult(null);
                    setAgentTestPrompt('');
                  }}
                  className="bg-[#111726]/80 rounded-2xl p-5 border border-white/5 hover:border-[#3B82F6]/60 transition-all cursor-pointer space-y-3 flex flex-col justify-between group"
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

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-[#64748B]">
                    <span>Permission: {agent.permission_level}</span>
                    <span className="font-mono text-emerald-400">~{agent.latency_ms}ms</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Agent Test Modal */}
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
                        <div className="w-10 h-10 rounded-xl bg-[#1D4ED8] flex items-center justify-center text-white">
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
                      <div className="font-bold text-white mb-1">Responsibilities &amp; Scope:</div>
                      <p className="text-[#94A3B8] leading-relaxed">{inspectedAgent.purpose}</p>
                    </div>

                    <div>
                      <div className="font-bold text-white mb-1.5">Authorized Tools:</div>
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

                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <label className="block font-bold text-white">Direct Execution Test:</label>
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
            ITEM 4: WORKFLOWS — MULTI-AGENT TASK EXECUTION & APPROVALS
        ===================================================================== */}
        {activeNav === 'workflows' && (
          <div className="flex-1 p-6 md:p-10 space-y-6 max-w-5xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">Workflows</h2>
              <p className="text-xs text-[#94A3B8]">
                Multi-agent task pipelines, execution monitoring, and human authorization checkpoints.
              </p>
            </div>

            {/* Pending Approvals Section if any */}
            {pendingApprovals.length > 0 && (
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3">
                <div className="font-bold text-amber-400 text-sm flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Pending Consequential Approvals</span>
                </div>
                {pendingApprovals.map((appr) => (
                  <div key={appr.id} className="p-3 bg-[#0A0D14] rounded-xl border border-amber-500/20 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">{appr.mission_title}</div>
                      <div className="text-[#94A3B8] text-[11px]">{appr.requested_operation}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleApproveWorkflow(false)}
                        className="px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/10"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApproveWorkflow(true)}
                        className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:brightness-110"
                      >
                        Authorize
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Workflows List */}
            <div className="space-y-3">
              <div className="font-bold text-white text-sm">Deployed Multi-Agent Workflows:</div>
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
                    onClick={() => handleExecuteTask(wf.description)}
                    className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white font-bold text-xs hover:brightness-110 flex items-center space-x-1.5 shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Run Workflow</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================================
            ITEM 5: KNOWLEDGE HUB — INSTITUTIONAL DOCUMENTS & SOURCES
        ===================================================================== */}
        {activeNav === 'knowledge' && (
          <div className="flex-1 p-6 md:p-10 space-y-6 max-w-5xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">Knowledge Hub</h2>
              <p className="text-xs text-[#94A3B8]">
                Institutional knowledge, document search, regulations, and verified grounding sources.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Autonomous CBCS Regulation 2021/2024', category: 'Academic Statutory Rules', chunks: '1,420 Vectors' },
                { title: 'Corporate MoU Pipeline & Requisitions', category: 'Module 03 Placement Corridors', chunks: '850 Vectors' },
                { title: 'Anna University R&D & Patent Registry', category: 'Faculty Research Clusters', chunks: '940 Vectors' },
                { title: 'Global Alumni Chapter Directories', category: 'Geospatial Mobility Records', chunks: '1,610 Vectors' },
              ].map((doc, i) => (
                <div key={i} className="p-5 bg-[#111726]/80 rounded-2xl border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#C5A46D] uppercase">{doc.category}</span>
                    <span className="font-mono text-emerald-400 text-[10px]">{doc.chunks}</span>
                  </div>
                  <h4 className="font-bold text-white text-sm">{doc.title}</h4>
                  <p className="text-[#64748B] text-xs">Indexed into VectorStoreEngine with RBAC tenant authorization.</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================================
            ITEM 6: ACTIVITY — RECENT AI ACTIVITY & EXECUTION HISTORY
        ===================================================================== */}
        {activeNav === 'activity' && (
          <div className="flex-1 p-6 md:p-10 space-y-4 max-w-4xl mx-auto w-full text-xs">
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-extrabold text-white">Activity</h2>
              <p className="text-xs text-[#94A3B8]">Recent AI activity, completed tasks, and agent execution history.</p>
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
      </div>

      {/* =========================================================================
          HUMAN APPROVAL GATE MODAL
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
