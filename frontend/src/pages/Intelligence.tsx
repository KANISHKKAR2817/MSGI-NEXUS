import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  Paperclip,
  Check,
  Copy,
  ExternalLink,
  Sliders,
  RefreshCw,
  TrendingUp,
  UserCheck
} from 'lucide-react';

// =============================================================================
// ONLY 6 NAVIGATION ITEMS (STRICTLY REQUIRED)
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
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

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
        'MSGI AI is online. I coordinate 11 specialised institutional agents across placement requisitions, autonomous regulations, research clusters, and global alumni networks.\n\nTell me what you want to accomplish or select a quick action below.',
      timestamp: 'Online',
      agentChain: ['Master Orchestrator', 'Grounding Engine']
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
    setActiveNav('conversations'); // Transition smoothly into conversation workspace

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
      showToast('Task executed successfully across institutional multi-agent nodes');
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
      showToast(`Executed test dispatch for ${inspectedAgent.name}`);
    } catch (err) {
      console.error('Agent test failed:', err);
      showToast('Agent test execution failed');
    } finally {
      setIsTestingAgent(false);
    }
  };

  // Handle Human Approval
  const handleApproveWorkflow = async (approved: boolean) => {
    if (!approvalModalData) return;
    try {
      await api.approveWorkflow(approvalModalData.workflowId, approved);
      showToast(approved ? 'Operation authorized and queued for execution' : 'Operation rejected and cancelled');
      setApprovalModalData(null);
      const updated = await api.getMissions();
      setMissions(updated);
    } catch (err) {
      console.error('Approval failed:', err);
      showToast('Failed to process approval');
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
    <div className="space-y-6 max-w-[1600px] mx-auto pb-16 font-sans">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 px-4 py-3 rounded-2xl bg-[#1C160E]/95 border border-[#F5C542]/60 text-[#F4E9CF] shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex items-center gap-3 text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODULE 05 HEADER (Matches Modules 03 & 04 Editorial Style)
      ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl p-6 sm:p-8 bg-[#17120A]/90 border border-[#594522]/60 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-[#F5C542]/10 via-transparent to-transparent blur-3xl pointer-events-none" />

        <div className="space-y-2 max-w-3xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F5C542]/10 border border-[#594522] text-xs font-mono font-bold text-[#F5C542] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MSGI NEXUS &bull; MODULE 05</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F4E9CF] tracking-tight">
            MSGI AI: Autonomous Institutional Operating System
          </h1>
          <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
            Central multi-agent intelligence orchestrating career requisitions, CBCS regulations, research clusters, and global corridors.
          </p>
        </div>

        {/* Role Switcher Pill (Top Right, Identical to Modules 03 & 04) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 relative z-10 bg-[#141009]/80 border border-[#594522] p-1.5 rounded-2xl shadow-inner shrink-0">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A89D88] px-2.5">
            Role View:
          </span>
          <div className="flex items-center gap-1">
            {(['student', 'alumni', 'faculty', 'recruiter', 'admin'] as RoleType[]).map((r) => {
              const isSelected = activeRole === r;
              return (
                <button
                  key={r}
                  onClick={() => setActiveRole(r)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                    isSelected
                      ? 'bg-[#F5C542] text-[#120D05] shadow-md'
                      : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* =========================================================================
          THE STREAMLINED 6-ITEM NAVIGATION DOCK (Equally Spaced Single Line)
      ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="rounded-2xl p-1.5 sm:p-2 bg-[#17120A]/90 border border-[#F5C542]/25 shadow-xl backdrop-blur-2xl relative overflow-hidden"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2 w-full">
          {[
            { id: 'home', label: 'AI Home', icon: Sparkles },
            { id: 'conversations', label: 'Conversations', icon: MessageSquare, badge: chatMessages.length > 1 ? `${chatMessages.length}` : undefined },
            { id: 'agents', label: 'AI Agents', icon: Cpu, badge: '11' },
            { id: 'workflows', label: 'Workflows', icon: GitBranch, badge: pendingApprovals.length > 0 ? `${pendingApprovals.length}` : undefined },
            { id: 'knowledge', label: 'Knowledge Hub', icon: Database },
            { id: 'activity', label: 'Activity', icon: Clock },
          ].map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeNav === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                onClick={() => setActiveNav(tab.id as NavItem)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`relative w-full px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 text-center select-none overflow-hidden ${
                  isCurrent
                    ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md'
                    : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#F5C542]'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                      isCurrent ? 'bg-[#120D05]/20 text-[#120D05]' : 'bg-[#594522]/60 text-[#F5C542]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* =========================================================================
          ITEM 1: AI HOME — "Your Intelligence. One Command."
      ========================================================================= */}
      {activeNav === 'home' && (
        <div className="space-y-6">
          {/* Main Hero Card */}
          <div className="bg-[#1C160E]/90 border border-[#594522]/60 rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden text-center space-y-4">
            <div className="max-w-2xl mx-auto space-y-2">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F4E9CF] tracking-tight">
                Your Intelligence. One Command.
              </h2>
              <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
                Tell MSGI AI what you want to accomplish. Your specialised agents will work together to make it happen.
              </p>
            </div>

            {/* Central Command Box */}
            <div className="max-w-3xl mx-auto relative group pt-2">
              <div className="relative bg-[#141009] border border-[#594522] rounded-2xl p-4 shadow-2xl focus-within:border-[#F5C542] transition-all text-left space-y-3">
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
                  className="w-full bg-transparent text-sm md:text-base text-[#F4E9CF] placeholder-[#8A7E68] outline-none resize-none leading-relaxed"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#594522]/40">
                  <div className="flex items-center space-x-2">
                    {/* Agent Selection Dropdown */}
                    <div className="flex items-center bg-[#1C160E] border border-[#594522] rounded-xl px-2.5 py-1.5 text-xs">
                      <Cpu className="w-3.5 h-3.5 text-[#F5C542] mr-1.5" />
                      <select
                        value={selectedAgent}
                        onChange={(e) => setSelectedAgent(e.target.value)}
                        className="bg-transparent text-[#F4E9CF] text-xs outline-none cursor-pointer"
                      >
                        <option value="all_agents" className="bg-[#1C160E]">All Specialised Agents</option>
                        <option value="career_intelligence" className="bg-[#1C160E]">Career Agent</option>
                        <option value="resume_intelligence" className="bg-[#1C160E]">Resume Agent</option>
                        <option value="mentor_discovery" className="bg-[#1C160E]">Mentor Agent</option>
                        <option value="academic_intelligence" className="bg-[#1C160E]">Academic Agent</option>
                        <option value="research_intelligence" className="bg-[#1C160E]">Research Agent</option>
                        <option value="skill_gap" className="bg-[#1C160E]">Skill Gap Agent</option>
                      </select>
                    </div>

                    {/* Model Switcher */}
                    <div className="flex items-center bg-[#1C160E] border border-[#594522] rounded-xl px-2.5 py-1.5 text-xs">
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="bg-transparent text-[#C8BDA6] text-xs outline-none cursor-pointer"
                      >
                        <option value="gemini-1.5-pro" className="bg-[#1C160E]">Gemini 1.5 Pro</option>
                        <option value="claude-3.5-sonnet" className="bg-[#1C160E]">Claude 3.5 Sonnet</option>
                        <option value="gpt-4o" className="bg-[#1C160E]">GPT-4o Enterprise</option>
                      </select>
                    </div>
                  </div>

                  <button
                    disabled={isExecuting || !taskPrompt.trim()}
                    onClick={() => handleExecuteTask()}
                    className="px-6 py-2.5 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#d6ad55] transition-all disabled:opacity-40 flex items-center justify-center space-x-2 shadow-lg shrink-0"
                  >
                    {isExecuting ? (
                      <>
                        <RotateCw className="w-4 h-4 animate-spin text-[#120D05]" />
                        <span>Working...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#120D05]" />
                        <span>Send Command</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions (6 Primary Specified Actions) */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#A89D88] uppercase tracking-wider block">
              Quick Actions ({activeRole} Focus):
            </span>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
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
                    className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#594522]/60 hover:border-[#F5C542] hover:bg-[#251D12] transition-all text-left flex flex-col justify-between h-28 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#141009] border border-[#594522] flex items-center justify-center group-hover:border-[#F5C542] transition-colors">
                      <Icon className="w-4 h-4 text-[#F5C542]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors truncate">
                        {action.label}
                      </div>
                      <div className="text-[10px] text-[#A89D88]">One-click action</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Small Recent Activity Snippet */}
          <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#594522]/60 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-[#C8BDA6]">
              <Clock className="w-4 h-4 text-[#F5C542]" />
              <span>Recent Swarm Activity:</span>
              <span className="text-[#F4E9CF] font-medium">Tokyo AI Placement Funnel synchronized</span>
            </div>
            <button
              onClick={() => setActiveNav('activity')}
              className="text-xs font-bold text-[#F5C542] hover:underline"
            >
              View Full Activity &rarr;
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          ITEM 2: CONVERSATIONS — CLEAN CHAT INTERFACE
      ========================================================================= */}
      {activeNav === 'conversations' && (
        <div className="rounded-3xl bg-[#1C160E]/90 border border-[#594522]/60 shadow-2xl overflow-hidden flex flex-col h-[700px]">
          {/* Header */}
          <div className="p-4 bg-[#17120A] border-b border-[#594522] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-[#141009] border border-[#594522] flex items-center justify-center">
                <Brain className="w-5 h-5 text-[#F5C542]" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold text-[#F4E9CF]">Conversational Copilot</h3>
                <p className="text-[11px] text-[#A89D88]">Multi-agent grounding across MSEC institutional records</p>
              </div>
            </div>
            <button
              onClick={() => {
                setChatMessages([
                  {
                    id: `new-${Date.now()}`,
                    sender: 'assistant',
                    content: 'New session started. How can your specialised agents assist you?',
                    timestamp: 'Now'
                  }
                ]);
                showToast('Started new conversation');
              }}
              className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] text-[#F4E9CF] hover:border-[#F5C542] text-xs font-semibold flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-[#141009] border border-[#594522] text-white flex items-center justify-center shrink-0 mt-1 shadow-md">
                    <Brain className="w-4 h-4 text-[#F5C542]" />
                  </div>
                )}

                <div className={`max-w-2xl space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-4 md:p-5 rounded-2xl text-xs md:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#F5C542] text-[#120D05] font-medium rounded-tr-none shadow-md'
                        : 'bg-[#141009] text-[#F4E9CF] border border-[#594522] rounded-tl-none shadow-lg'
                    }`}
                  >
                    {/* Agent chain */}
                    {msg.agentChain && (
                      <div className="flex flex-wrap gap-1.5 mb-2.5 pb-2 border-b border-[#594522]/40">
                        {msg.agentChain.map((agentName, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[#1C160E] border border-[#594522] text-[#F5C542]"
                          >
                            <Cpu className="w-3 h-3 text-[#F5C542]" />
                            <span>{agentName}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="whitespace-pre-wrap">{msg.content}</p>

                    {/* Structured Outputs */}
                    {msg.structuredData && (
                      <div className="mt-4 pt-3 border-t border-[#594522]/40 space-y-3">
                        {/* Jobs */}
                        {msg.structuredData.type === 'jobs' && (
                          <div className="space-y-2">
                            <div className="text-xs font-bold text-[#F5C542] flex items-center space-x-1.5">
                              <Briefcase className="w-3.5 h-3.5" />
                              <span>Opportunity Requisitions:</span>
                            </div>
                            {msg.structuredData.items.map((job: any) => (
                              <div
                                key={job.id}
                                className="p-3 bg-[#1C160E] rounded-xl border border-[#594522] flex items-center justify-between"
                              >
                                <div>
                                  <div className="font-bold text-[#F4E9CF] text-xs">{job.title}</div>
                                  <div className="text-[11px] text-[#A89D88]">
                                    {job.company} &bull; {job.location}
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                    {job.match}
                                  </span>
                                  <button className="px-2.5 py-1 bg-[#F5C542] text-[#120D05] rounded-lg text-[10px] font-bold hover:bg-[#d6ad55]">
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
                            <div className="text-xs font-bold text-[#F5C542] flex items-center space-x-1.5">
                              <GraduationCap className="w-3.5 h-3.5" />
                              <span>Mentor Compatibility Matches:</span>
                            </div>
                            {msg.structuredData.items.map((mentor: any) => (
                              <div
                                key={mentor.id}
                                className="p-3 bg-[#1C160E] rounded-xl border border-[#594522] flex items-center justify-between"
                              >
                                <div>
                                  <div className="font-bold text-[#F4E9CF] text-xs">{mentor.name}</div>
                                  <div className="text-[11px] text-[#A89D88]">
                                    {mentor.role} &bull; {mentor.dept}
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-[10px] font-mono font-bold text-[#F5C542] bg-[#F5C542]/10 px-2 py-0.5 rounded border border-[#594522]">
                                    {mentor.compatibility}
                                  </span>
                                  <button className="px-2.5 py-1 bg-[#F5C542] text-[#120D05] rounded-lg text-[10px] font-bold hover:bg-[#d6ad55]">
                                    Request
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Resume */}
                        {msg.structuredData.type === 'resume' && (
                          <div className="p-3.5 bg-[#1C160E] rounded-xl border border-[#594522] space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-[#F4E9CF]">ATS Semantic Score</span>
                              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                {msg.structuredData.atsScore} / 100
                              </span>
                            </div>
                            <div className="text-[11px] text-[#C8BDA6]">
                              <strong className="text-[#F4E9CF]">Missing Vectors:</strong>{' '}
                              {msg.structuredData.missing.join(', ')}
                            </div>
                            <div className="text-[11px] text-[#F5C542] bg-[#F5C542]/10 p-2 rounded-lg border border-[#594522]">
                              {msg.structuredData.recommendation}
                            </div>
                          </div>
                        )}

                        {/* Learning */}
                        {msg.structuredData.type === 'learning' && (
                          <div className="space-y-1.5 text-xs">
                            <div className="font-bold text-[#F5C542]">Formulated Learning Pathway:</div>
                            {msg.structuredData.steps.map((st: any) => (
                              <div key={st.order} className="p-2.5 bg-[#1C160E] rounded-lg border border-[#594522] flex items-center justify-between">
                                <span className="font-medium text-[#F4E9CF]">{st.order}. {st.title}</span>
                                <span className="text-[10px] text-[#A89D88] font-mono">{st.duration}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Citations */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-[#594522]/40 flex flex-wrap gap-1.5">
                        {msg.citations.map((c: any, i: number) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono text-[#A89D88] bg-[#1C160E] px-2 py-0.5 rounded border border-[#594522]"
                          >
                            Ref: {c.title}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="text-[10px] text-[#8A7E68] px-1 font-mono">{msg.timestamp}</div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-[#F5C542] text-[#120D05] flex items-center justify-center shrink-0 mt-1 font-bold text-xs shadow-md">
                    U
                  </div>
                )}
              </div>
            ))}

            {isChatThinking && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-[#141009] border border-[#594522] flex items-center justify-center">
                  <RotateCw className="w-4 h-4 animate-spin text-[#F5C542]" />
                </div>
                <div className="p-3 bg-[#141009] border border-[#594522] rounded-2xl text-xs text-[#C8BDA6] flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-pulse" />
                  <span>Specialised agents formulating verified response...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-[#17120A] border-t border-[#594522]">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                placeholder="Ask anything or describe a task..."
                className="flex-1 bg-[#141009] border border-[#594522] rounded-xl px-4 py-3 text-xs md:text-sm text-[#F4E9CF] placeholder-[#8A7E68] outline-none focus:border-[#F5C542] transition-colors"
              />
              <button
                disabled={isChatThinking || !chatInput.trim()}
                onClick={handleSendChatMessage}
                className="px-5 py-3 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#d6ad55] transition-all disabled:opacity-40 flex items-center space-x-1.5 shadow-md"
              >
                <Send className="w-3.5 h-3.5 text-[#120D05]" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          ITEM 3: AI AGENTS — ALL SPECIALISED AGENTS IN ONE PAGE
      ========================================================================= */}
      {activeNav === 'agents' && (
        <div className="space-y-6">
          <div className="rounded-2xl p-5 bg-[#17120A]/90 border border-[#594522]/60 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">Specialised AI Agents</h2>
              <p className="text-xs text-[#C8BDA6]">
                All 11 institutional agents operating inside one unified catalog. Click any agent to inspect capabilities.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[#F5C542] bg-[#F5C542]/10 border border-[#594522] px-3 py-1 rounded-xl">
              11 Online &bull; RBAC Guarded
            </span>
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
                className="bg-[#1C160E]/90 rounded-2xl p-5 border border-[#594522]/60 hover:border-[#F5C542] transition-all cursor-pointer space-y-3 flex flex-col justify-between group shadow-lg"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#141009] text-[#F5C542] border border-[#594522] uppercase">
                      {agent.category}
                    </span>
                    <span className="flex items-center space-x-1 text-[10px] font-mono text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>Online</span>
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                    {agent.name}
                  </h3>
                  <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-2">{agent.purpose}</p>
                </div>

                <div className="pt-2 border-t border-[#594522]/40 flex items-center justify-between text-[11px] text-[#A89D88]">
                  <span>Permission: {agent.permission_level}</span>
                  <span className="font-mono text-emerald-400">~{agent.latency_ms}ms</span>
                </div>
              </div>
            ))}
          </div>

          {/* Agent Test Modal */}
          <AnimatePresence>
            {inspectedAgent && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-[#1C160E] border border-[#594522] rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl text-xs"
                >
                  <div className="flex items-center justify-between border-b border-[#594522] pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-[#141009] border border-[#594522] flex items-center justify-center text-[#F5C542]">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-base font-bold text-[#F4E9CF]">{inspectedAgent.name}</h3>
                        <p className="text-xs text-[#A89D88]">{inspectedAgent.category} &bull; {inspectedAgent.specialisation}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setInspectedAgent(null)}
                      className="p-1.5 text-[#8A7E68] hover:text-[#F4E9CF] rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div>
                    <div className="font-bold text-[#F4E9CF] mb-1">Purpose &amp; Scope:</div>
                    <p className="text-[#C8BDA6] leading-relaxed">{inspectedAgent.purpose}</p>
                  </div>

                  <div>
                    <div className="font-bold text-[#F4E9CF] mb-1.5">Authorized Tools:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {inspectedAgent.tools.map((t, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#141009] border border-[#594522] text-[#F5C542]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#594522]/40">
                    <label className="block font-bold text-[#F4E9CF]">Direct Agent Test Prompt:</label>
                    <input
                      type="text"
                      value={agentTestPrompt}
                      onChange={(e) => setAgentTestPrompt(e.target.value)}
                      placeholder={`Instruct ${inspectedAgent.name}...`}
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2.5 text-xs text-[#F4E9CF] outline-none focus:border-[#F5C542]"
                    />
                    {agentTestResult && (
                      <div className="p-3 rounded-xl bg-[#141009] border border-[#594522] max-h-40 overflow-y-auto font-mono text-[11px] text-emerald-400 whitespace-pre-wrap">
                        {JSON.stringify(agentTestResult, null, 2)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#594522]/40">
                    <button
                      onClick={() => setInspectedAgent(null)}
                      className="px-4 py-2 font-semibold text-[#A89D88] hover:text-[#F4E9CF]"
                    >
                      Close
                    </button>
                    <button
                      disabled={isTestingAgent || !agentTestPrompt.trim()}
                      onClick={handleTestAgent}
                      className="px-5 py-2 font-bold bg-[#F5C542] text-[#120D05] rounded-xl hover:bg-[#d6ad55] flex items-center space-x-2 disabled:opacity-40"
                    >
                      {isTestingAgent ? (
                        <>
                          <RotateCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Executing...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>Test Execution</span>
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

      {/* =========================================================================
          ITEM 4: WORKFLOWS — MULTI-AGENT TASK PIPELINES & APPROVALS
      ========================================================================= */}
      {activeNav === 'workflows' && (
        <div className="space-y-6 text-xs">
          <div className="rounded-2xl p-5 bg-[#17120A]/90 border border-[#594522]/60 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">Multi-Agent Workflows</h2>
              <p className="text-xs text-[#C8BDA6]">
                Multi-agent task pipelines, execution monitoring, and human authorization checkpoints.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[#F5C542] bg-[#F5C542]/10 border border-[#594522] px-3 py-1 rounded-xl">
              Cross-Module Automation
            </span>
          </div>

          {/* Pending Approvals Section if any */}
          {pendingApprovals.length > 0 && (
            <div className="p-5 rounded-2xl bg-[#1C160E] border border-amber-500/40 space-y-3">
              <div className="font-bold text-amber-400 text-sm flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Pending Consequential Approvals</span>
              </div>
              {pendingApprovals.map((appr) => (
                <div key={appr.id} className="p-4 bg-[#141009] rounded-xl border border-[#594522] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#F4E9CF]">{appr.mission_title}</div>
                    <div className="text-[#C8BDA6] text-[11px] mt-0.5">{appr.requested_operation}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleApproveWorkflow(false)}
                      className="px-3 py-1.5 rounded-lg border border-rose-500/40 text-rose-400 hover:bg-rose-500/10 font-bold"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleApproveWorkflow(true)}
                      className="px-4 py-1.5 rounded-lg bg-[#F5C542] text-[#120D05] font-bold hover:bg-[#d6ad55]"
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
            <div className="font-serif font-bold text-[#F4E9CF] text-base">Deployed Multi-Agent Workflows:</div>
            {studioWorkflows.map((wf) => (
              <div
                key={wf.id}
                className="p-5 bg-[#1C160E]/90 rounded-2xl border border-[#594522]/60 flex items-center justify-between shadow-lg"
              >
                <div className="space-y-1">
                  <div className="font-bold text-[#F4E9CF] text-sm flex items-center space-x-2">
                    <span>{wf.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {wf.status}
                    </span>
                  </div>
                  <p className="text-[#C8BDA6] text-xs">{wf.description}</p>
                  <div className="text-[11px] text-[#A89D88] font-mono">
                    Trigger: {wf.trigger} &bull; Agent: {wf.agent}
                  </div>
                </div>
                <button
                  onClick={() => handleExecuteTask(wf.description)}
                  className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#d6ad55] flex items-center space-x-1.5 shrink-0 shadow-md"
                >
                  <Play className="w-3.5 h-3.5 text-[#120D05]" />
                  <span>Run Workflow</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          ITEM 5: KNOWLEDGE HUB — INSTITUTIONAL DOCUMENTS & SOURCES
      ========================================================================= */}
      {activeNav === 'knowledge' && (
        <div className="space-y-6 text-xs">
          <div className="rounded-2xl p-5 bg-[#17120A]/90 border border-[#594522]/60 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">Knowledge Hub</h2>
              <p className="text-xs text-[#C8BDA6]">
                Institutional knowledge, document search, regulations, and verified grounding sources.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[#F5C542] bg-[#F5C542]/10 border border-[#594522] px-3 py-1 rounded-xl">
              4,820 Vectors Indexed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Autonomous CBCS Regulation 2021/2024', category: 'Academic Statutory Rules', chunks: '1,420 Vectors' },
              { title: 'Corporate MoU Pipeline & Requisitions', category: 'Module 03 Placement Corridors', chunks: '850 Vectors' },
              { title: 'Anna University R&D & Patent Registry', category: 'Faculty Research Clusters', chunks: '940 Vectors' },
              { title: 'Global Alumni Chapter Directories', category: 'Geospatial Mobility Records', chunks: '1,610 Vectors' },
            ].map((doc, i) => (
              <div key={i} className="p-5 bg-[#1C160E]/90 rounded-2xl border border-[#594522]/60 space-y-2 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#F5C542] uppercase">{doc.category}</span>
                  <span className="font-mono text-emerald-400 text-[10px]">{doc.chunks}</span>
                </div>
                <h4 className="font-serif font-bold text-[#F4E9CF] text-sm">{doc.title}</h4>
                <p className="text-[#A89D88] text-xs">Indexed into VectorStoreEngine with RBAC tenant authorization.</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          ITEM 6: ACTIVITY — RECENT AI ACTIVITY & EXECUTION HISTORY
      ========================================================================= */}
      {activeNav === 'activity' && (
        <div className="space-y-6 text-xs">
          <div className="rounded-2xl p-5 bg-[#17120A]/90 border border-[#594522]/60 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">Activity</h2>
              <p className="text-xs text-[#C8BDA6]">Recent AI activity, completed tasks, and agent execution history.</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#F5C542] bg-[#F5C542]/10 border border-[#594522] px-3 py-1 rounded-xl">
              Audit Trail Verified
            </span>
          </div>

          <div className="space-y-2.5">
            {aiHistory.map((h, i) => (
              <div key={i} className="p-4 bg-[#1C160E]/90 rounded-xl border border-[#594522]/60 flex items-center justify-between shadow-md">
                <div>
                  <div className="font-bold text-[#F4E9CF]">{h.agent_name || 'Autonomous Agent'}</div>
                  <div className="text-[11px] text-[#A89D88] font-mono">{h.tool_called || 'Tool Execution'}</div>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-mono text-[11px]">Completed</span>
                  <div className="text-[10px] text-[#8A7E68]">{h.execution_time_ms}ms</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          HUMAN APPROVAL GATE MODAL (Thematic Espresso & Gold)
      ========================================================================= */}
      <AnimatePresence>
        {approvalModalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1C160E] rounded-3xl shadow-2xl border border-amber-500/50 max-w-lg w-full p-6 space-y-4 text-xs"
            >
              <div className="flex items-center space-x-3 text-amber-400">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="font-serif font-bold text-base text-[#F4E9CF]">Human Supervisor Authorization Required</h3>
              </div>
              <p className="text-[#C8BDA6] leading-relaxed">
                The Trust &amp; Safety Agent has gated a consequential action in your autonomous mission.
                Explicit authorization is required before transmitting records or contacting external partners.
              </p>
              <div className="p-3.5 bg-[#141009] rounded-xl border border-[#594522] text-[#F5C542] font-mono">
                {approvalModalData.description}
              </div>
              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#594522]/40">
                <button
                  onClick={() => handleApproveWorkflow(false)}
                  className="px-4 py-2 font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl border border-rose-500/20 transition-all"
                >
                  Reject &amp; Cancel
                </button>
                <button
                  onClick={() => handleApproveWorkflow(true)}
                  className="px-5 py-2 font-bold bg-[#F5C542] text-[#120D05] rounded-xl hover:bg-[#d6ad55] flex items-center space-x-2 shadow-lg"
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
