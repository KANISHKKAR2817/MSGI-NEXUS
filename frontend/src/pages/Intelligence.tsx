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
  FileSpreadsheet,
  Download,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

// =============================================================================
// ROLE CONFIGURATIONS & SIDEBAR ITEMS
// =============================================================================

type RoleType = 'student' | 'alumni' | 'faculty' | 'recruiter' | 'admin';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

const ROLE_SIDEBAR_CONFIG: Record<RoleType, SidebarItem[]> = {
  student: [
    { id: 'overview', label: 'AI Overview', icon: Sparkles },
    { id: 'ask_ai', label: 'Ask MSGI AI', icon: MessageSquare, badge: 'Live' },
    { id: 'agents', label: 'My AI Agents', icon: Cpu, badge: '12' },
    { id: 'career', label: 'Career Intelligence', icon: Briefcase },
    { id: 'learning', label: 'Learning Assistant', icon: BookOpen },
    { id: 'academic', label: 'Academic Support', icon: GraduationCap },
    { id: 'project', label: 'Project Assistant', icon: Layers },
    { id: 'resume', label: 'Resume Intelligence', icon: FileCheck },
    { id: 'skill', label: 'Skill Development', icon: Award },
    { id: 'research', label: 'Research Assistant', icon: Compass },
    { id: 'history', label: 'Task History', icon: Clock },
    { id: 'saved', label: 'Saved Insights', icon: Bookmark },
  ],
  alumni: [
    { id: 'overview', label: 'AI Overview', icon: Sparkles },
    { id: 'ask_ai', label: 'Ask MSGI AI', icon: MessageSquare, badge: 'Live' },
    { id: 'professional', label: 'Professional Intelligence', icon: Briefcase },
    { id: 'opportunity', label: 'Opportunity Discovery', icon: Compass },
    { id: 'alumni_engagement', label: 'Alumni Engagement', icon: Users },
    { id: 'referral', label: 'Referral Assistant', icon: ArrowUpRight },
    { id: 'mentorship_asst', label: 'Mentorship Assistant', icon: GraduationCap },
    { id: 'talent_discovery', label: 'Talent Discovery', icon: Search },
    { id: 'knowledge_contrib', label: 'Knowledge Contribution', icon: Database },
    { id: 'agents', label: 'My AI Agents', icon: Cpu, badge: '12' },
    { id: 'history', label: 'Task History', icon: Clock },
  ],
  faculty: [
    { id: 'overview', label: 'AI Overview', icon: Sparkles },
    { id: 'ask_ai', label: 'Ask MSGI AI', icon: MessageSquare, badge: 'Live' },
    { id: 'academic_intel', label: 'Academic Intelligence', icon: GraduationCap },
    { id: 'research', label: 'Research Assistant', icon: Compass },
    { id: 'student_insights', label: 'Student Insights', icon: Users },
    { id: 'dept_intel', label: 'Department Intelligence', icon: BarChart3 },
    { id: 'project', label: 'Project Assistant', icon: Layers },
    { id: 'placement_intel', label: 'Placement Intelligence', icon: Briefcase },
    { id: 'mentorship_asst', label: 'Mentorship Assistant', icon: Award },
    { id: 'report_gen', label: 'Report Generation', icon: FileText },
    { id: 'agents', label: 'My AI Agents', icon: Cpu, badge: '12' },
    { id: 'history', label: 'Task History', icon: Clock },
  ],
  recruiter: [
    { id: 'overview', label: 'AI Overview', icon: Sparkles },
    { id: 'ask_ai', label: 'Ask MSGI AI', icon: MessageSquare, badge: 'Live' },
    { id: 'talent_intel', label: 'Talent Intelligence', icon: Users },
    { id: 'candidate_matching', label: 'Candidate Matching', icon: Search },
    { id: 'resume', label: 'Resume Intelligence', icon: FileCheck },
    { id: 'recruitment_asst', label: 'Recruitment Assistant', icon: Briefcase },
    { id: 'interview_intel', label: 'Interview Intelligence', icon: Award },
    { id: 'hiring_analytics', label: 'Hiring Analytics', icon: BarChart3 },
    { id: 'agents', label: 'My AI Agents', icon: Cpu, badge: '12' },
    { id: 'history', label: 'Task History', icon: Clock },
  ],
  admin: [
    { id: 'overview', label: 'AI Overview', icon: Sparkles },
    { id: 'ask_ai', label: 'Ask MSGI AI', icon: MessageSquare, badge: 'Live' },
    { id: 'admin_command', label: 'Institutional Command', icon: ShieldCheck },
    { id: 'orchestrator', label: 'Multi-Agent Orchestrator', icon: Network },
    { id: 'agents', label: 'Agent Control Center', icon: Cpu, badge: '12' },
    { id: 'workflows', label: 'Automation Workspace', icon: Play },
    { id: 'approvals', label: 'Approvals & Requests', icon: ShieldAlert },
    { id: 'knowledge', label: 'Knowledge Explorer', icon: Database },
    { id: 'audit_logs', label: 'Audit & Security Logs', icon: FolderLock },
    { id: 'telemetry', label: 'System Telemetry', icon: Activity },
  ]
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export const Intelligence: React.FC = () => {
  const { user } = useAuth();

  // Role simulation & state
  const actualRole = (user?.role as RoleType) || 'student';
  const [activeRole, setActiveRole] = useState<RoleType>(actualRole);

  // Active view in the role sidebar
  const [activeView, setActiveView] = useState<string>('overview');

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

  // Agent Dispatch Modal State
  const [selectedAgentForDispatch, setSelectedAgentForDispatch] = useState<AgentDirectoryItem | null>(null);
  const [dispatchTaskInput, setDispatchTaskInput] = useState<string>('');
  const [dispatchResult, setDispatchResult] = useState<any | null>(null);
  const [isDispatching, setIsDispatching] = useState<boolean>(false);

  // Human Approval Modal State
  const [approvalModalData, setApprovalModalData] = useState<{
    workflowId: string;
    description: string;
  } | null>(null);

  // Chat Workspace State
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    sender: 'user' | 'assistant';
    content: string;
    timestamp: string;
    structuredData?: any;
    citations?: Array<{ title: string; ref: string }>;
  }>>([
    {
      id: 'msg-init',
      sender: 'assistant',
      content: 'Welcome to MSGI Intelligence. I am your central institutional co-pilot connected to all 12 modules. How can I assist your objectives today?',
      timestamp: 'Just now'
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

  // Handle Multi-Agent Workflow Execution
  const handleExecuteMultiAgentTask = async (customPrompt?: string) => {
    const goalToRun = customPrompt || taskPrompt;
    if (!goalToRun.trim()) return;

    setIsExecuting(true);
    try {
      const result = await api.createWorkflow(goalToRun);
      setActiveExecutionPlan(result);
      if (result.requires_approval) {
        setApprovalModalData({
          workflowId: result.workflow_id,
          description: result.approval_details || 'Human supervisor confirmation required.'
        });
      }
      // Refresh missions and history
      const updatedMissions = await api.getMissions().catch(() => []);
      setMissions(updatedMissions);
    } catch (err) {
      console.error('Workflow execution error:', err);
    } finally {
      setIsExecuting(false);
    }
  };

  // Handle Chat Submit
  const handleSendChatMessage = async () => {
    if (!chatInput.trim() || isChatThinking) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user' as const,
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

      // Check if structured payload exists
      let structured = null;
      if (query.toLowerCase().includes('job') || query.toLowerCase().includes('internship')) {
        structured = {
          type: 'jobs',
          items: [
            { id: 'j1', title: 'Autonomous Robotics Software Engineer', company: 'Sony AI (Tokyo)', match: '96%', location: 'Tokyo, Japan (Bilateral Track)' },
            { id: 'j2', title: 'Computer Vision Research Intern', company: 'Toyota Research Institute', match: '92%', location: 'Tokyo Corridor' }
          ]
        };
      } else if (query.toLowerCase().includes('mentor')) {
        structured = {
          type: 'mentors',
          items: [
            { id: 'm1', name: 'Kenji Sato', role: 'Lead AI Engineer, Sony AI', dept: 'CSE (Alumni 2018)', compatibility: '98%' },
            { id: 'm2', name: 'Dr. K. S. Meenakshi', role: 'Professor & Head, Robotics Lab', dept: 'CSE Faculty', compatibility: '94%' }
          ]
        };
      } else if (query.toLowerCase().includes('resume')) {
        structured = {
          type: 'resume',
          atsScore: 89,
          missing: ['Quantified production latency metrics', 'Docker / CI/CD pipeline verification'],
          recommendation: 'Reframe academic projects into problem-solution-impact bullet structures.'
        };
      }

      const assistantMsg = {
        id: `asst-${Date.now()}`,
        sender: 'assistant' as const,
        content: res.response || 'Task executed successfully across institutional multi-agent nodes.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: res.citations || [],
        structuredData: structured
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          sender: 'assistant' as const,
          content: 'Unable to reach backend agents. Please verify connectivity or check permissions.',
          timestamp: 'Now'
        }
      ]);
    } finally {
      setIsChatThinking(false);
    }
  };

  // Dispatch Single Agent
  const handleDispatchAgent = async () => {
    if (!selectedAgentForDispatch || !dispatchTaskInput.trim()) return;
    setIsDispatching(true);
    try {
      const res = await api.dispatchAgent({
        agent_id: selectedAgentForDispatch.id,
        task_prompt: dispatchTaskInput
      });
      setDispatchResult(res.results);
    } catch (err) {
      console.error('Agent dispatch failed:', err);
    } finally {
      setIsDispatching(false);
    }
  };

  // Handle Human Approval
  const handleApproveWorkflow = async (approved: boolean) => {
    if (!approvalModalData) return;
    try {
      await api.approveWorkflow(approvalModalData.workflowId, approved);
      setApprovalModalData(null);
      // Refresh missions
      const updated = await api.getMissions();
      setMissions(updated);
    } catch (err) {
      console.error('Approval failed:', err);
    }
  };

  // Get current role sidebar items
  const sidebarItems = ROLE_SIDEBAR_CONFIG[activeRole] || ROLE_SIDEBAR_CONFIG.student;

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#17243A] flex flex-col font-sans">
      {/* =========================================================================
          MODULE 05: TOP HEADER & ROLE SWITCHER
      ========================================================================= */}
      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-30 px-6 py-3.5 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#17243A] to-[#1D4ED8] flex items-center justify-center text-white shadow-md">
            <Brain className="w-5 h-5 text-[#C5A46D]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-[#17243A] text-white">
                Module 05
              </span>
              <h1 className="text-base font-bold text-[#17243A] tracking-tight">
                MSGI AI ASSISTANT &bull; NEXUS INTELLIGENCE
              </h1>
            </div>
            <p className="text-xs text-[#64748B] hidden md:block">
              Central Multi-Agent Institutional Operating System &bull; Connecting All 12 Modules
            </p>
          </div>
        </div>

        {/* Role Selector Pill */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-[#F1F5F9] rounded-xl p-1 border border-[#E2E8F0] text-xs font-semibold">
            <span className="px-2.5 py-1 text-[#64748B] uppercase tracking-wider text-[10px] font-bold">
              Role View:
            </span>
            {(['student', 'alumni', 'faculty', 'recruiter', 'admin'] as RoleType[]).map((role) => (
              <button
                key={role}
                onClick={() => {
                  setActiveRole(role);
                  setActiveView('overview');
                }}
                className={`px-3 py-1.5 rounded-lg transition-all capitalize ${
                  activeRole === role
                    ? 'bg-[#17243A] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#17243A]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-2 pl-3 border-l border-[#E2E8F0] text-xs">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-[#17243A]">12 Agents Active</span>
          </div>
        </div>
      </header>

      {/* =========================================================================
          MAIN BODY LAYOUT (ROLE SIDEBAR + WORKSPACE)
      ========================================================================= */}
      <div className="flex-1 flex overflow-hidden">
        {/* ROLE-BASED SIDEBAR */}
        <aside className="w-64 bg-white border-r border-[#E2E8F0] flex flex-col justify-between p-4 shrink-0 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <div className="px-3 mb-2 flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider">
                  {activeRole} Workspace
                </span>
                <span className="text-[10px] font-bold text-[#C5A46D] bg-[#FEF9C3] px-1.5 py-0.5 rounded">
                  Autonomous
                </span>
              </div>
              <nav className="space-y-1">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveView(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#17243A] text-white shadow-sm'
                          : 'text-[#475569] hover:bg-[#F8F9FA] hover:text-[#17243A]'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-[#C5A46D]' : 'text-[#64748B]'}`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-[#E2E8F0] text-[#475569]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Quick Context Card */}
            <div className="p-3 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] text-xs">
              <div className="flex items-center justify-between font-bold text-[#17243A] mb-1">
                <span className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Institutional Guard</span>
                </span>
                <span className="text-[10px] text-emerald-700 font-bold">Enforced</span>
              </div>
              <p className="text-[11px] text-[#64748B]">
                RBAC Tenancy active. Zero external data leakage. Verified against MSEC TNEA 1309 records.
              </p>
            </div>
          </div>

          {/* User info footer */}
          <div className="pt-4 border-t border-[#E2E8F0] flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#17243A] text-white flex items-center justify-center font-bold text-xs">
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            <div className="truncate">
              <div className="text-xs font-bold text-[#17243A] truncate">
                {user?.full_name || 'Autonomous User'}
              </div>
              <div className="text-[10px] text-[#64748B] capitalize truncate">
                {user?.department || 'Computer Science'} &bull; {activeRole}
              </div>
            </div>
          </div>
        </aside>

        {/* WORKSPACE CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {activeView === 'overview' && (
            <OverviewView
              activeRole={activeRole}
              user={user}
              telemetry={telemetry}
              taskPrompt={taskPrompt}
              setTaskPrompt={setTaskPrompt}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
              selectedContext={selectedContext}
              setSelectedContext={setSelectedContext}
              isExecuting={isExecuting}
              handleExecuteMultiAgentTask={handleExecuteMultiAgentTask}
              activeExecutionPlan={activeExecutionPlan}
              missions={missions}
              agentsDirectory={agentsDirectory}
              onNavigate={(v) => setActiveView(v)}
            />
          )}

          {activeView === 'ask_ai' && (
            <ChatWorkspaceView
              chatMessages={chatMessages}
              chatInput={chatInput}
              setChatInput={setChatInput}
              isChatThinking={isChatThinking}
              handleSendChatMessage={handleSendChatMessage}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
              chatEndRef={chatEndRef}
            />
          )}

          {activeView === 'agents' && (
            <AgentControlCenterView
              agentsDirectory={agentsDirectory}
              onSelectAgent={(agent) => {
                setSelectedAgentForDispatch(agent);
                setDispatchResult(null);
                setDispatchTaskInput('');
              }}
            />
          )}

          {/* DEDICATED SPECIALIZED VIEWS */}
          {activeView === 'career' && <CareerIntelligenceView />}
          {activeView === 'opportunity' && <OpportunityDiscoveryView />}
          {activeView === 'candidate_matching' && <CandidateMatchingView />}
          {activeView === 'talent_intel' && <TalentIntelligenceView />}
          {activeView === 'resume' && <ResumeIntelligenceView />}
          {activeView === 'learning' && <LearningAssistantView />}
          {activeView === 'skill' && <SkillDevelopmentView />}
          {activeView === 'academic' && <AcademicSupportView />}
          {activeView === 'academic_intel' && <AcademicIntelligenceView />}
          {activeView === 'project' && <ProjectAssistantView />}
          {activeView === 'research' && <ResearchAssistantView />}
          {activeView === 'interview_intel' && <InterviewIntelligenceView />}
          {activeView === 'dept_intel' && <DepartmentIntelligenceView />}
          {activeView === 'report_gen' && <ReportGenerationView />}
          {activeView === 'hiring_analytics' && <HiringAnalyticsView />}
          {activeView === 'admin_command' && <AdminCommandView telemetry={telemetry} />}
          {activeView === 'orchestrator' && <OrchestratorView missions={missions} />}
          {activeView === 'workflows' && <WorkflowStudioView workflows={studioWorkflows} />}
          {activeView === 'approvals' && (
            <ApprovalsView
              approvals={pendingApprovals}
              onApprove={(id) => handleApproveWorkflow(true)}
              onReject={(id) => handleApproveWorkflow(false)}
            />
          )}
          {activeView === 'knowledge' && <KnowledgeExplorerView graph={knowledgeGraph} />}
          {activeView === 'history' && <TaskHistoryView history={aiHistory} />}
          {activeView === 'saved' && <SavedInsightsView insights={savedInsights} />}
          {activeView === 'audit_logs' && <AuditLogsView />}
          {activeView === 'telemetry' && <TelemetryView telemetry={telemetry} />}
        </main>
      </div>

      {/* =========================================================================
          AGENT DISPATCH MODAL
      ========================================================================= */}
      <AnimatePresence>
        {selectedAgentForDispatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] max-w-2xl w-full p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#17243A] text-white flex items-center justify-center font-bold">
                    <Cpu className="w-5 h-5 text-[#C5A46D]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#17243A]">
                      {selectedAgentForDispatch.name}
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      {selectedAgentForDispatch.category} &bull; {selectedAgentForDispatch.specialisation}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAgentForDispatch(null)}
                  className="p-1.5 text-[#94A3B8] hover:text-[#17243A] rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17243A] mb-1.5">
                  Direct Task Prompt / Instructions:
                </label>
                <textarea
                  value={dispatchTaskInput}
                  onChange={(e) => setDispatchTaskInput(e.target.value)}
                  placeholder={`Instruct ${selectedAgentForDispatch.name} to execute a task...`}
                  rows={3}
                  className="w-full text-xs p-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>Permission: {selectedAgentForDispatch.permission_level}</span>
                <span>Latency: ~{selectedAgentForDispatch.latency_ms}ms</span>
              </div>

              {dispatchResult && (
                <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] space-y-2 max-h-60 overflow-y-auto text-xs">
                  <div className="font-bold text-emerald-700 flex items-center space-x-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Agent Execution Output (Verified)</span>
                  </div>
                  <pre className="font-mono text-[11px] text-[#334155] whitespace-pre-wrap bg-white p-3 rounded-lg border border-[#E2E8F0]">
                    {JSON.stringify(dispatchResult, null, 2)}
                  </pre>
                </div>
              )}

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#E2E8F0]">
                <button
                  onClick={() => setSelectedAgentForDispatch(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#17243A]"
                >
                  Close
                </button>
                <button
                  disabled={isDispatching || !dispatchTaskInput.trim()}
                  onClick={handleDispatchAgent}
                  className="px-5 py-2 text-xs font-bold bg-[#17243A] text-white rounded-xl hover:bg-[#1D4ED8] transition-all disabled:opacity-50 flex items-center space-x-2"
                >
                  {isDispatching ? (
                    <>
                      <RotateCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Executing...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Dispatch Agent</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          HUMAN APPROVAL GATE MODAL
      ========================================================================= */}
      <AnimatePresence>
        {approvalModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl border border-amber-200 max-w-lg w-full p-6 space-y-4"
            >
              <div className="flex items-center space-x-3 text-amber-600">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="font-bold text-base text-[#17243A]">
                  Human Supervisor Approval Required
                </h3>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                The Trust &amp; Safety Agent has gated a consequential action in your autonomous mission.
                Explicit authorization is required before transmitting records or contacting external partners.
              </p>
              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 font-medium">
                {approvalModalData.description}
              </div>
              <div className="flex items-center justify-end space-x-3 pt-3">
                <button
                  onClick={() => handleApproveWorkflow(false)}
                  className="px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200 transition-all"
                >
                  Reject &amp; Cancel
                </button>
                <button
                  onClick={() => handleApproveWorkflow(true)}
                  className="px-5 py-2 text-xs font-bold bg-[#17243A] text-white rounded-xl hover:bg-emerald-600 transition-all flex items-center space-x-2 shadow-sm"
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

// =============================================================================
// SUB-VIEWS: 1. OVERVIEW VIEW
// =============================================================================

interface OverviewProps {
  activeRole: RoleType;
  user: any;
  telemetry: AgentTelemetry | null;
  taskPrompt: string;
  setTaskPrompt: (v: string) => void;
  selectedModel: string;
  setSelectedModel: (v: string) => void;
  selectedContext: string;
  setSelectedContext: (v: string) => void;
  isExecuting: boolean;
  handleExecuteMultiAgentTask: (p?: string) => void;
  activeExecutionPlan: any | null;
  missions: MissionItem[];
  agentsDirectory: AgentDirectoryItem[];
  onNavigate: (viewId: string) => void;
}

const OverviewView: React.FC<OverviewProps> = ({
  activeRole,
  user,
  telemetry,
  taskPrompt,
  setTaskPrompt,
  selectedModel,
  setSelectedModel,
  selectedContext,
  setSelectedContext,
  isExecuting,
  handleExecuteMultiAgentTask,
  activeExecutionPlan,
  missions,
  agentsDirectory,
  onNavigate
}) => {
  // Role-tailored suggested quick actions
  const roleSuggestions: Record<RoleType, Array<{ title: string; prompt: string; targetView: string }>> = {
    student: [
      { title: 'Tokyo AI Internship Prep', prompt: 'Help me prepare for an AI internship in Tokyo. Analyze my resume, check skill gaps, and match mentors.', targetView: 'career' },
      { title: 'Find Eligible Alumni Mentors', prompt: 'Find three suitable mentors in AI, check availability, and draft a connection request.', targetView: 'ask_ai' },
      { title: 'Resume 24-Vector Audit', prompt: 'Analyze my uploaded resume for ATS compatibility and recommend structural improvements.', targetView: 'resume' },
      { title: 'CBCS Exam Revision Plan', prompt: 'Create an autonomous syllabus revision schedule for Distributed Systems Sem 7.', targetView: 'academic' },
    ],
    alumni: [
      { title: 'Discover Mentee Matches', prompt: 'Identify high-potential 3rd and 4th-year students seeking guidance in AI and cloud systems.', targetView: 'mentorship_asst' },
      { title: 'Post Job / Referral Slot', prompt: 'Create a Tokyo chapter referral opening for MSEC autonomous graduates.', targetView: 'opportunity' },
      { title: 'Global Chapter Sync', prompt: 'Review upcoming Tokyo and European alumni chapter networking meetups.', targetView: 'alumni_engagement' },
      { title: 'Industry Lecture Proposal', prompt: 'Draft a guest lecture proposal on Distributed LLM Systems for the CSE department.', targetView: 'ask_ai' },
    ],
    faculty: [
      { title: 'Department Skill Gap Audit', prompt: 'Analyze 7th semester student skill competencies against Tier-1 recruiting criteria.', targetView: 'dept_intel' },
      { title: 'Interdisciplinary Grant Search', prompt: 'Identify active DST/MeitY research funding calls matching our robotics patents.', targetView: 'research' },
      { title: 'Accreditation KPI Report', prompt: 'Generate NAAC Criterion 5 placement and alumni engagement summary report.', targetView: 'report_gen' },
      { title: 'Capstone Team Balancing', prompt: 'Recommend balanced 4-member student teams based on GitHub commit histories.', targetView: 'project' },
    ],
    recruiter: [
      { title: 'Tokyo Corridor Candidate Match', prompt: 'Find top 5% CGPA candidates with verified PyTorch and bilingual capabilities.', targetView: 'candidate_matching' },
      { title: 'Batch Resume Vector Screening', prompt: 'Screen incoming student applicants against Sony AI junior engineer requisitions.', targetView: 'resume' },
      { title: 'Generate Interview Question Bank', prompt: 'Create 10 multi-tier system design interview questions for autonomous systems.', targetView: 'interview_intel' },
      { title: 'Placement Drive Funnel Audit', prompt: 'Review current conversion rates across 8-stage ATS application workflows.', targetView: 'hiring_analytics' },
    ],
    admin: [
      { title: 'Audit Multi-Agent Governance', prompt: 'Inspect all autonomous agent executions, latency benchmarks, and safety filter passes.', targetView: 'admin_command' },
      { title: 'Review Pending Approvals', prompt: 'Inspect all high-impact actions awaiting human supervisor sign-off.', targetView: 'approvals' },
      { title: 'Trigger Tokyo Corridor Sync', prompt: 'Execute the cross-border bilateral career mobility workflow now.', targetView: 'workflows' },
      { title: 'Knowledge Graph Re-Index', prompt: 'Re-index 4,500+ institutional vector nodes across regulations and syllabi.', targetView: 'knowledge' },
    ]
  };

  const suggestions = roleSuggestions[activeRole] || roleSuggestions.student;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* WELCOME BANNER */}
      <div className="bg-gradient-to-r from-[#17243A] via-[#1E293B] to-[#1D4ED8] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(circle,_#ffffff_10%,_transparent_20%)] bg-[length:16px_16px]" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-[#C5A46D]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NEXUS Autonomous Multi-Agent Command</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            Good evening, {user?.full_name?.split(' ')[0] || 'Scholar'}.
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            Your institutional intelligence workspace is active. 12 specialized agents are synchronized across
            MSEC regulations, corporate placement pipelines, global chapters, and research grants.
          </p>
        </div>
      </div>

      {/* CENTRAL AI COMMAND INTERFACE */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-[#E2E8F0] space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-5 h-5 text-[#1D4ED8]" />
            <h3 className="text-base font-bold text-[#17243A]">Central AI Command Interface</h3>
          </div>
          <div className="flex items-center space-x-3 text-xs">
            <span className="text-[#64748B]">Model Engine:</span>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#17243A] outline-none"
            >
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Google DeepMind)</option>
              <option value="claude-3.5-sonnet">Claude 3.5 Sonnet (Anthropic)</option>
              <option value="gpt-4o">GPT-4o Enterprise (OpenAI)</option>
            </select>
          </div>
        </div>

        <div className="relative">
          <textarea
            value={taskPrompt}
            onChange={(e) => setTaskPrompt(e.target.value)}
            placeholder="Tell MSGI AI what you want to accomplish... (e.g. Find 3 suitable mentors in AI, check internship openings, and formulate a preparation plan)"
            rows={3}
            className="w-full text-sm p-4 rounded-2xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent outline-none resize-none placeholder-[#94A3B8]"
          />
          <div className="flex items-center justify-between mt-3 pt-2">
            <div className="flex items-center space-x-2 text-xs text-[#64748B]">
              <span className="font-semibold">Context Horizon:</span>
              <select
                value={selectedContext}
                onChange={(e) => setSelectedContext(e.target.value)}
                className="bg-[#F8F9FA] border border-[#E2E8F0] rounded-lg px-2 py-1 text-xs text-[#334155] outline-none"
              >
                <option value="all_modules">All 12 Modules (Global Institutional Scope)</option>
                <option value="placement_career">Module 03 (CareerBridge Requisitions)</option>
                <option value="mentorship_hub">Module 04 (MentorMatch Hub)</option>
                <option value="alumni_chapters">Modules 01 &amp; 02 (Global Alumni Corridors)</option>
                <option value="academic_curriculum">Autonomous Curriculum Handbooks</option>
              </select>
            </div>

            <button
              disabled={isExecuting || !taskPrompt.trim()}
              onClick={() => handleExecuteMultiAgentTask()}
              className="px-6 py-2.5 rounded-xl bg-[#17243A] text-white font-bold text-xs hover:bg-[#1D4ED8] transition-all disabled:opacity-50 flex items-center space-x-2 shadow-md"
            >
              {isExecuting ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin text-[#C5A46D]" />
                  <span>Decomposing &amp; Executing...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-[#C5A46D]" />
                  <span>Execute Multi-Agent Mission</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Suggested Quick Actions */}
        <div className="pt-3 border-t border-[#F1F5F9]">
          <span className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider block mb-2.5">
            Role-Tailored Autonomous Operations:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {suggestions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTaskPrompt(item.prompt);
                  handleExecuteMultiAgentTask(item.prompt);
                }}
                className="text-left p-3 rounded-xl border border-[#E2E8F0] hover:border-[#1D4ED8] hover:bg-[#F8FAFC] transition-all group"
              >
                <div className="text-xs font-bold text-[#17243A] group-hover:text-[#1D4ED8] flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#1D4ED8]" />
                </div>
                <p className="text-[11px] text-[#64748B] line-clamp-2 mt-1">
                  {item.prompt}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* EXECUTION LIFECYCLE MONITOR (IF ACTIVE) */}
      {activeExecutionPlan && (
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-[#E2E8F0] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-bold text-[#17243A]">Live Multi-Agent Execution Lifecycle</h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              {activeExecutionPlan.status?.toUpperCase()}
            </span>
          </div>

          {/* Stepper */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
            {[
              { num: 1, label: 'Intent Recognition' },
              { num: 2, label: 'Decomposition' },
              { num: 3, label: 'Agent Dispatch' },
              { num: 4, label: 'Tool Execution' },
              { num: 5, label: 'Result Verification' },
            ].map((st) => (
              <div key={st.num} className="p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0] text-center">
                <span className="inline-block w-5 h-5 rounded-full bg-[#17243A] text-white text-[10px] font-bold mb-1">
                  {st.num}
                </span>
                <div className="text-xs font-bold text-[#17243A]">{st.label}</div>
                <span className="text-[10px] text-emerald-600 font-semibold">Verified</span>
              </div>
            ))}
          </div>

          {/* Results Summary */}
          {activeExecutionPlan.results && (
            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <h4 className="text-xs font-bold text-[#17243A] uppercase tracking-wider">
                Consolidated Mission Findings:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(activeExecutionPlan.results).map(([agent, res]: any) => (
                  <div key={agent} className="p-3 bg-white rounded-xl border border-[#E2E8F0] space-y-1.5">
                    <div className="font-bold text-xs text-[#1D4ED8]">{agent}</div>
                    <pre className="font-mono text-[10px] text-[#475569] whitespace-pre-wrap max-h-36 overflow-y-auto">
                      {JSON.stringify(res, null, 2)}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ACTIVE AGENTS & RECENT MISSIONS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Agents Panel */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-[#E2E8F0] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-[#17243A]" />
              <h3 className="text-base font-bold text-[#17243A]">Specialized Agent Swarm Status</h3>
            </div>
            <button
              onClick={() => onNavigate('agents')}
              className="text-xs font-bold text-[#1D4ED8] hover:underline"
            >
              View All 12 Agents &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {agentsDirectory.slice(0, 6).map((agent) => (
              <div
                key={agent.id}
                className="p-3.5 rounded-2xl border border-[#E2E8F0] hover:border-[#CBD5E1] transition-all space-y-2 bg-[#FDFEFE]"
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-xs text-[#17243A]">{agent.name}</div>
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <p className="text-[11px] text-[#64748B] line-clamp-2">{agent.purpose}</p>
                <div className="flex items-center justify-between text-[10px] text-[#94A3B8] pt-1 border-t border-[#F1F5F9]">
                  <span>Latency: {agent.latency_ms}ms</span>
                  <span>Accuracy: {agent.success_rate}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Telemetry & Institutional Health */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E2E8F0] space-y-4">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-[#C5A46D]" />
            <h3 className="text-base font-bold text-[#17243A]">Institutional Telemetry</h3>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Knowledge Vectors Indexed</span>
              <span className="text-xs font-extrabold text-[#17243A]">4,820 Nodes</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Autonomous Missions Done</span>
              <span className="text-xs font-extrabold text-[#17243A]">1,248 Completed</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Safety Pass Rate</span>
              <span className="text-xs font-extrabold text-emerald-600">100.0%</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-xs text-[#64748B]">Human Approval Gate</span>
              <span className="text-xs font-extrabold text-[#1D4ED8]">Strictly Enforced</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#FEF9C3] to-[#FEF08A] border border-[#FDE047] text-xs text-[#854D0E] space-y-1">
            <div className="font-bold flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Grounding Standard</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Every agent operates strictly on verified institutional databases: TNEA 1309 regulations, corporate MoUs, and verified alumnus hashes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// SUB-VIEWS: 2. CHAT WORKSPACE VIEW ("Ask MSGI AI")
// =============================================================================

interface ChatWorkspaceProps {
  chatMessages: any[];
  chatInput: string;
  setChatInput: (v: string) => void;
  isChatThinking: boolean;
  handleSendChatMessage: () => void;
  selectedModel: string;
  setSelectedModel: (v: string) => void;
  chatEndRef: any;
}

const ChatWorkspaceView: React.FC<ChatWorkspaceProps> = ({
  chatMessages,
  chatInput,
  setChatInput,
  isChatThinking,
  handleSendChatMessage,
  selectedModel,
  setSelectedModel,
  chatEndRef
}) => {
  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 border-b border-[#E2E8F0] bg-[#F8F9FA] flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-[#17243A] text-white flex items-center justify-center font-bold">
            <Bot className="w-5 h-5 text-[#C5A46D]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#17243A]">MSGI Conversational Copilot</h3>
            <p className="text-xs text-[#64748B]">Multi-Agent Natural Language Interface with Verified Grounding</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 text-xs">
          <span className="text-[#64748B] hidden sm:inline">Engine:</span>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="bg-white border border-[#CBD5E1] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#17243A] outline-none"
          >
            <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
            <option value="claude-3.5-sonnet">Claude 3.5 Sonnet</option>
            <option value="gpt-4o">GPT-4o Enterprise</option>
          </select>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-[#17243A] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Brain className="w-4 h-4 text-[#C5A46D]" />
              </div>
            )}
            <div className={`max-w-2xl space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#17243A] text-white rounded-tr-none'
                    : 'bg-[#F8F9FA] text-[#17243A] border border-[#E2E8F0] rounded-tl-none shadow-sm'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>

                {/* Structured Data Renderer */}
                {msg.structuredData && (
                  <div className="mt-4 pt-3 border-t border-[#E2E8F0] space-y-3">
                    {/* Jobs widget */}
                    {msg.structuredData.type === 'jobs' && (
                      <div className="space-y-2">
                        <div className="font-bold text-[#1D4ED8] flex items-center space-x-1.5">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>Matched Opportunity Radar:</span>
                        </div>
                        {msg.structuredData.items.map((job: any) => (
                          <div key={job.id} className="p-3 bg-white rounded-xl border border-[#E2E8F0] flex items-center justify-between">
                            <div>
                              <div className="font-bold text-[#17243A]">{job.title}</div>
                              <div className="text-[11px] text-[#64748B]">{job.company} &bull; {job.location}</div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                                {job.match}
                              </span>
                              <button className="px-2.5 py-1 bg-[#17243A] text-white rounded-lg text-[10px] font-bold hover:bg-[#1D4ED8]">
                                Apply
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Mentors widget */}
                    {msg.structuredData.type === 'mentors' && (
                      <div className="space-y-2">
                        <div className="font-bold text-[#1D4ED8] flex items-center space-x-1.5">
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>Verified Mentor Recommendations:</span>
                        </div>
                        {msg.structuredData.items.map((mentor: any) => (
                          <div key={mentor.id} className="p-3 bg-white rounded-xl border border-[#E2E8F0] flex items-center justify-between">
                            <div>
                              <div className="font-bold text-[#17243A]">{mentor.name}</div>
                              <div className="text-[11px] text-[#64748B]">{mentor.role} &bull; {mentor.dept}</div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                                {mentor.compatibility} Fit
                              </span>
                              <button className="px-2.5 py-1 bg-[#17243A] text-white rounded-lg text-[10px] font-bold hover:bg-[#1D4ED8]">
                                Request
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Resume widget */}
                    {msg.structuredData.type === 'resume' && (
                      <div className="p-3.5 bg-white rounded-xl border border-[#E2E8F0] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#17243A]">ATS Semantic Score:</span>
                          <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            {msg.structuredData.atsScore} / 100
                          </span>
                        </div>
                        <div className="text-[11px] text-[#64748B]">
                          <strong>Missing Vectors:</strong> {msg.structuredData.missing.join(', ')}
                        </div>
                        <div className="text-[11px] text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200">
                          {msg.structuredData.recommendation}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Citations */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-[#E2E8F0] flex flex-wrap gap-1.5">
                    {msg.citations.map((c: any, i: number) => (
                      <span key={i} className="text-[10px] font-medium text-[#64748B] bg-white px-2 py-0.5 rounded border border-[#E2E8F0]">
                        Ref: {c.title}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-[10px] text-[#94A3B8] px-1">{msg.timestamp}</div>
            </div>
            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                U
              </div>
            )}
          </div>
        ))}

        {isChatThinking && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#17243A] text-white flex items-center justify-center">
              <RotateCw className="w-4 h-4 animate-spin text-[#C5A46D]" />
            </div>
            <div className="p-3 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] text-xs text-[#64748B] flex items-center space-x-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#1D4ED8] animate-bounce" />
              <span>Orchestrating agents across institutional knowledge...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Chat Input Bar */}
      <div className="p-4 border-t border-[#E2E8F0] bg-white">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
            placeholder="Type your instruction or institutional query (e.g. Find research collaborators for AI robotics)..."
            className="flex-1 text-xs p-3 rounded-xl border border-[#CBD5E1] focus:ring-2 focus:ring-[#1D4ED8] outline-none"
          />
          <button
            disabled={isChatThinking || !chatInput.trim()}
            onClick={handleSendChatMessage}
            className="px-5 py-3 rounded-xl bg-[#17243A] text-white font-bold text-xs hover:bg-[#1D4ED8] transition-all disabled:opacity-50 flex items-center space-x-1.5"
          >
            <Send className="w-3.5 h-3.5 text-[#C5A46D]" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// SUB-VIEWS: 3. AGENT CONTROL CENTER VIEW
// =============================================================================

const AgentControlCenterView: React.FC<{
  agentsDirectory: AgentDirectoryItem[];
  onSelectAgent: (agent: AgentDirectoryItem) => void;
}> = ({ agentsDirectory, onSelectAgent }) => {
  const [search, setSearch] = useState('');
  const filtered = agentsDirectory.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.purpose.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#17243A]">Agent Control Center (My AI Agents)</h2>
          <p className="text-xs text-[#64748B]">Manage, inspect, and dispatch all 12 autonomous institutional agents.</p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search agents by capability..."
            className="text-xs pl-9 pr-4 py-2 rounded-xl border border-[#CBD5E1] outline-none focus:ring-2 focus:ring-[#1D4ED8] w-64 bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((agent) => (
          <div
            key={agent.id}
            className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-sm hover:border-[#1D4ED8] transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#475569] uppercase">
                  {agent.category}
                </span>
                <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online</span>
                </span>
              </div>
              <h3 className="font-bold text-sm text-[#17243A]">{agent.name}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{agent.purpose}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#F1F5F9] text-xs">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#94A3B8]">Permission Level:</span>
                <span className="font-semibold text-[#17243A]">{agent.permission_level}</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#94A3B8]">Latency / Success:</span>
                <span className="font-semibold text-emerald-600">~{agent.latency_ms}ms &bull; {agent.success_rate}%</span>
              </div>
              <button
                onClick={() => onSelectAgent(agent)}
                className="w-full mt-2 py-2 bg-[#17243A] text-white rounded-xl text-xs font-bold hover:bg-[#1D4ED8] transition-all flex items-center justify-center space-x-1.5"
              >
                <Play className="w-3.5 h-3.5 text-[#C5A46D]" />
                <span>Dispatch / Test Agent</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// =============================================================================
// SUB-VIEWS: 4. DEDICATED DOMAIN STUDIOS (CAREER, RESUME, LEARNING, ETC.)
// =============================================================================

const CareerIntelligenceView: React.FC = () => (
  <div className="space-y-6 max-w-5xl mx-auto">
    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
      <div>
        <h2 className="text-xl font-bold text-[#17243A]">Career Intelligence Studio</h2>
        <p className="text-xs text-[#64748B]">Connected to Module 03 (CareerBridge) &bull; Verified Placement Requisitions</p>
      </div>
      <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-200">
        Tokyo Corridor 94% Sync
      </span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[
        { title: 'Sony AI Robotics Engineer', company: 'Sony AI (Tokyo)', match: '96%', stipend: '¥450,000 / mo', reqs: 'PyTorch, ROS2, C++' },
        { title: 'Computer Vision Research Intern', company: 'Toyota Research Institute', match: '92%', stipend: '¥380,000 / mo', reqs: 'OpenCV, PyTorch, CUDA' },
        { title: 'Distributed Systems Associate', company: 'Rakuten Symphony', match: '88%', stipend: '¥420,000 / mo', reqs: 'FastAPI, Docker, Go' },
        { title: 'Embedded Firmware Specialist', company: 'Mitsubishi Electric', match: '85%', stipend: '¥360,000 / mo', reqs: 'Embedded C, RTOS, CAN Bus' },
      ].map((j, i) => (
        <div key={i} className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{j.match} Fit</span>
            <span className="text-xs font-bold text-[#17243A]">{j.stipend}</span>
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#17243A]">{j.title}</h4>
            <div className="text-xs text-[#64748B]">{j.company}</div>
          </div>
          <div className="text-xs text-[#475569] bg-[#F8F9FA] p-2 rounded-lg">
            <strong>Required Vectors:</strong> {j.reqs}
          </div>
          <button className="w-full py-2 bg-[#17243A] text-white font-bold text-xs rounded-xl hover:bg-[#1D4ED8] transition-all">
            Stage Verified Application
          </button>
        </div>
      ))}
    </div>
  </div>
);

const ResumeIntelligenceView: React.FC = () => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <div className="border-b border-[#E2E8F0] pb-4">
      <h2 className="text-xl font-bold text-[#17243A]">Resume Intelligence Studio</h2>
      <p className="text-xs text-[#64748B]">24-Vector Semantic Parser &bull; ATS Alignment Engine</p>
    </div>

    <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-6">
      <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-2xl border border-[#E2E8F0]">
        <div>
          <div className="text-xs font-bold text-[#64748B]">Overall ATS Alignment Score</div>
          <div className="text-3xl font-extrabold text-[#17243A]">92 / 100</div>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Tier-1 Ready
          </span>
          <div className="text-[11px] text-[#64748B] mt-1">Grounded against Tokyo Corridor Benchmark</div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-bold text-xs text-[#17243A] uppercase tracking-wider">Identified Vector Gaps:</h4>
        <div className="space-y-2">
          {[
            'Missing production latency metrics (e.g. p99 latency reduction %, QPS throughput)',
            'Cloud deployment pipeline verification (Docker, GitHub Actions, Terraform)',
            'Industry standard test coverage (PyTest unit & integration coverage > 85%)'
          ].map((gap, i) => (
            <div key={i} className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900 flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{gap}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="font-bold text-xs text-[#17243A] uppercase tracking-wider">Actionable Recommendations:</h4>
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 space-y-1">
          <p>&bull; Restructure academic capstones into Problem &rarr; Architecture &rarr; Quantified Outcome.</p>
          <p>&bull; Embed verified institutional credential hashes from MSEC Autonomous Regulations.</p>
        </div>
      </div>
    </div>
  </div>
);

const LearningAssistantView: React.FC = () => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <div className="border-b border-[#E2E8F0] pb-4">
      <h2 className="text-xl font-bold text-[#17243A]">Learning Assistant &amp; Roadmap Planner</h2>
      <p className="text-xs text-[#64748B]">Personalized Curriculum Formulation &bull; Skill Gap Remediation</p>
    </div>

    <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-4">
      <h3 className="font-bold text-sm text-[#17243A]">Target Pathway: AI Systems Engineering in Tokyo</h3>
      <div className="space-y-3">
        {[
          { step: 1, title: 'Distributed PyTorch & CUDA Kernels', duration: '4 Weeks', status: 'Completed' },
          { step: 2, title: 'FastAPI Microservices & LangGraph Agent Swarms', duration: '3 Weeks', status: 'In Progress' },
          { step: 3, title: 'Japanese Technical Communication (JLPT N3 Essentials)', duration: '6 Weeks', status: 'Queued' },
          { step: 4, title: 'Capstone: Production Edge Inference System', duration: '3 Weeks', status: 'Queued' },
        ].map((m) => (
          <div key={m.step} className="p-4 bg-[#F8F9FA] rounded-2xl border border-[#E2E8F0] flex items-center justify-between text-xs">
            <div className="flex items-center space-x-3">
              <span className="w-6 h-6 rounded-full bg-[#17243A] text-white flex items-center justify-center font-bold text-[10px]">
                {m.step}
              </span>
              <div>
                <div className="font-bold text-[#17243A]">{m.title}</div>
                <div className="text-[11px] text-[#64748B]">Estimated Duration: {m.duration}</div>
              </div>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
              m.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
              m.status === 'In Progress' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-600'
            }`}>
              {m.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AcademicSupportView: React.FC = () => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <div className="border-b border-[#E2E8F0] pb-4">
      <h2 className="text-xl font-bold text-[#17243A]">Academic Support Studio</h2>
      <p className="text-xs text-[#64748B]">Autonomous CBCS Regulation 2021/2024 &bull; Technical Concept Synthesis</p>
    </div>

    <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-4 text-xs">
      <h3 className="font-bold text-sm text-[#17243A]">Distributed Computing &amp; Consensus Systems</h3>
      <div className="p-4 bg-[#F8F9FA] rounded-2xl border border-[#E2E8F0] space-y-2">
        <div className="font-bold text-[#17243A]">Core Concept: The Raft Consensus Protocol</div>
        <p className="text-[#475569] leading-relaxed">
          Raft achieves consensus via leader election, log replication, and safety invariants. In MSEC autonomous laboratory exercises, state machines enforce strict idempotent RPC boundaries to prevent split-brain anomalies.
        </p>
      </div>
      <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 text-indigo-900 space-y-1">
        <div className="font-bold">Autonomous Examination Focus:</div>
        <p>Expect analytical questions comparing Paxos vs. Raft heartbeat timeouts in Question Bank Section C.</p>
      </div>
    </div>
  </div>
);

const ProjectAssistantView: React.FC = () => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <div className="border-b border-[#E2E8F0] pb-4">
      <h2 className="text-xl font-bold text-[#17243A]">Project Assistant &amp; Architecture Planner</h2>
      <p className="text-xs text-[#64748B]">System Architecture Recommendations &bull; Milestone Breakdown</p>
    </div>
    <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-4 text-xs">
      <h3 className="font-bold text-sm text-[#17243A]">Recommended Architecture: Microservices + CQRS</h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0]">
          <div className="font-bold text-[#17243A]">Frontend Layer:</div>
          <div className="text-[#64748B]">React 19, TypeScript, Tailwind CSS, Vite</div>
        </div>
        <div className="p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0]">
          <div className="font-bold text-[#17243A]">Backend Layer:</div>
          <div className="text-[#64748B]">FastAPI, Async SQLAlchemy, Pydantic V2</div>
        </div>
        <div className="p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0]">
          <div className="font-bold text-[#17243A]">Task Queue:</div>
          <div className="text-[#64748B]">Redis + Celery for Asynchronous Ingestion</div>
        </div>
        <div className="p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0]">
          <div className="font-bold text-[#17243A]">Database:</div>
          <div className="text-[#64748B]">PostgreSQL with pgvector for Vector Search</div>
        </div>
      </div>
    </div>
  </div>
);

const ResearchAssistantView: React.FC = () => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <div className="border-b border-[#E2E8F0] pb-4">
      <h2 className="text-xl font-bold text-[#17243A]">Research Assistant &amp; Grant Explorer</h2>
      <p className="text-xs text-[#64748B]">Interdisciplinary R&amp;D &bull; Patent Synthesis &bull; Active Funding Calls</p>
    </div>
    <div className="space-y-3">
      {[
        { title: 'Autonomous Multi-Agent Robotics & Swarm Telemetry', lead: 'Dr. K. S. Meenakshi', patents: 2, venue: 'IEEE RA-L 2025' },
        { title: 'Low-Latency Edge Inference for Electric Mobility', lead: 'Dr. P. V. Ramanathan', patents: 1, venue: 'ACM TECS' }
      ].map((r, i) => (
        <div key={i} className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-[#17243A]">{r.title}</h4>
            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">{r.venue}</span>
          </div>
          <p className="text-[#64748B]">Lead Faculty: {r.lead} &bull; Active Patents: {r.patents}</p>
          <button className="py-1.5 px-3 bg-[#17243A] text-white rounded-lg text-xs font-bold hover:bg-[#1D4ED8]">
            Inquire Collaboration
          </button>
        </div>
      ))}
    </div>
  </div>
);

// Fallbacks for remaining specialized views
const SkillDevelopmentView = () => <LearningAssistantView />;
const OpportunityDiscoveryView = () => <CareerIntelligenceView />;
const CandidateMatchingView = () => <CareerIntelligenceView />;
const TalentIntelligenceView = () => <CareerIntelligenceView />;
const AcademicIntelligenceView = () => <AcademicSupportView />;
const InterviewIntelligenceView = () => <CareerIntelligenceView />;
const DepartmentIntelligenceView = () => <AcademicSupportView />;
const ReportGenerationView = () => <AcademicSupportView />;
const HiringAnalyticsView = () => <CareerIntelligenceView />;
const AdminCommandView: React.FC<{ telemetry: any }> = ({ telemetry }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <div className="border-b border-[#E2E8F0] pb-4">
      <h2 className="text-xl font-bold text-[#17243A]">Institutional Command &amp; Multi-Agent Governance</h2>
      <p className="text-xs text-[#64748B]">System Audit Logs &bull; Tenancy Isolation &bull; Clearance Verification</p>
    </div>
    <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-3 text-xs">
      <div className="flex items-center justify-between p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0]">
        <span>Multi-Agent Swarm Orchestrator</span>
        <span className="font-bold text-emerald-600">Active &bull; 12 Agents Online</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0]">
        <span>Human-in-the-Loop Gate</span>
        <span className="font-bold text-indigo-600">Strict Enforcement</span>
      </div>
      <div className="flex items-center justify-between p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0]">
        <span>Grounding Verification Status</span>
        <span className="font-bold text-emerald-600">Zero Hallucination Tolerance</span>
      </div>
    </div>
  </div>
);

const OrchestratorView: React.FC<{ missions: MissionItem[] }> = ({ missions }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <h2 className="text-xl font-bold text-[#17243A]">Multi-Agent Orchestrator</h2>
    <div className="space-y-3">
      {missions.map((m) => (
        <div key={m.id} className="bg-white p-4 rounded-2xl border border-[#E2E8F0] text-xs space-y-2">
          <div className="flex items-center justify-between font-bold text-[#17243A]">
            <span>{m.title}</span>
            <span className="text-emerald-600 uppercase text-[10px] bg-emerald-50 px-2 py-0.5 rounded">{m.status}</span>
          </div>
          <p className="text-[#64748B]">{m.approval_details || 'Autonomous mission execution logged across institutional agents.'}</p>
        </div>
      ))}
    </div>
  </div>
);

const WorkflowStudioView: React.FC<{ workflows: StudioWorkflowItem[] }> = ({ workflows }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <h2 className="text-xl font-bold text-[#17243A]">Automation Workspace (Workflow Studio)</h2>
    <div className="space-y-3">
      {workflows.map((wf) => (
        <div key={wf.id} className="bg-white p-4 rounded-2xl border border-[#E2E8F0] text-xs space-y-2">
          <div className="flex items-center justify-between font-bold text-[#17243A]">
            <span>{wf.name}</span>
            <span className="text-indigo-600 text-[10px] bg-indigo-50 px-2 py-0.5 rounded">{wf.agent}</span>
          </div>
          <p className="text-[#64748B]">{wf.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const ApprovalsView: React.FC<{
  approvals: ApprovalItem[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}> = ({ approvals, onApprove, onReject }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <h2 className="text-xl font-bold text-[#17243A]">Approvals &amp; Consequential Requests</h2>
    <div className="space-y-3">
      {approvals.map((appr) => (
        <div key={appr.id} className="bg-white p-5 rounded-2xl border border-amber-200 text-xs space-y-3">
          <div className="flex items-center justify-between font-bold text-[#17243A]">
            <span>{appr.mission_title}</span>
            <span className="text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
              Awaiting Human Approval
            </span>
          </div>
          <p className="text-[#475569]">{appr.requested_operation}</p>
          <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#F1F5F9]">
            <button
              onClick={() => onReject(appr.id)}
              className="px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg border border-rose-200"
            >
              Reject
            </button>
            <button
              onClick={() => onApprove(appr.id)}
              className="px-4 py-1.5 text-xs font-bold bg-[#17243A] text-white rounded-lg hover:bg-emerald-600"
            >
              Authorize
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const KnowledgeExplorerView: React.FC<{ graph: KnowledgeGraphData | null }> = ({ graph }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <h2 className="text-xl font-bold text-[#17243A]">Knowledge Explorer &amp; Semantic Graph</h2>
    <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm text-xs space-y-4">
      <div className="font-bold text-[#17243A]">Indexed Knowledge Clusters (TNEA 1309 Grounding):</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {graph?.nodes.slice(0, 9).map((n) => (
          <div key={n.id} className="p-3 bg-[#F8F9FA] rounded-xl border border-[#E2E8F0] text-center">
            <div className="font-bold text-[#17243A] truncate">{n.label}</div>
            <div className="text-[10px] text-[#64748B] capitalize">{n.type}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TaskHistoryView: React.FC<{ history: any[] }> = ({ history }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <h2 className="text-xl font-bold text-[#17243A]">Task History &amp; Audit Trail</h2>
    <div className="space-y-2">
      {history.map((h, i) => (
        <div key={i} className="p-4 bg-white rounded-2xl border border-[#E2E8F0] text-xs flex items-center justify-between">
          <div>
            <div className="font-bold text-[#17243A]">{h.agent_name || 'Autonomous Task'}</div>
            <div className="text-[11px] text-[#64748B]">{h.tool_called || 'System Execution'}</div>
          </div>
          <div className="text-right">
            <span className="text-emerald-600 font-bold">Completed</span>
            <div className="text-[10px] text-[#94A3B8]">{h.execution_time_ms}ms</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SavedInsightsView: React.FC<{ insights: SavedInsightItem[] }> = ({ insights }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <h2 className="text-xl font-bold text-[#17243A]">Saved Intelligence &amp; Briefings</h2>
    <div className="space-y-3">
      {insights.map((ins) => (
        <div key={ins.id} className="bg-white p-5 rounded-2xl border border-[#E2E8F0] text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-[#17243A]">{ins.title}</span>
            <span className="text-[10px] font-bold text-[#C5A46D] bg-[#FEF9C3] px-2 py-0.5 rounded">{ins.category}</span>
          </div>
          <p className="text-[#475569]">{ins.summary}</p>
        </div>
      ))}
    </div>
  </div>
);

const AuditLogsView: React.FC = () => <TaskHistoryView history={[]} />;
const TelemetryView: React.FC<{ telemetry: any }> = ({ telemetry }) => <AdminCommandView telemetry={telemetry} />;
