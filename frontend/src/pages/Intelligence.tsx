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
// STREAMLINED NAVIGATION ITEMS: AI CHATBOX & AGENTS DIRECTORY
// =============================================================================

type NavItem = 'chatbox' | 'agents';
type RoleType = 'student' | 'alumni' | 'faculty' | 'recruiter' | 'admin';

export const COMMON_MODELS = [
  { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', badge: 'Default Institutional LLM', description: 'Google DeepMind multi-modal foundation model' },
  { id: 'msgi-neural-core', name: 'MSGI Nexus Core v2.5', badge: 'Institutional Fine-Tuned', description: 'Trained on MSEC CBCS regulations & institutional records' },
  { id: 'claude-3-5-sonnet', name: 'Claude 3.5 Sonnet', badge: 'Agentic Reasoning', description: 'Anthropic extended reasoning & multi-step tool orchestration' },
  { id: 'gpt-4o', name: 'GPT-4o Omnichannel', badge: 'Autonomous Co-Pilot', description: 'OpenAI multi-agent execution & cross-modal synthesis' },
];

export const ALL_SPECIALISED_AGENTS = [
  { id: 'all_agents', name: 'All Agentic AI (Multi-Agent Swarm)', role: 'Autonomous Multi-Agent Orchestrator' },
  { id: 'career_intelligence', name: 'Career Intelligence Agent', role: 'Module 03 Opportunity Requisitions' },
  { id: 'resume_intelligence', name: 'Resume Intelligence Agent', role: 'ATS & Semantic Keyword Optimization' },
  { id: 'mentor_discovery', name: 'Mentor Discovery Agent', role: 'Module 04 Compatibility & Availability' },
  { id: 'academic_intelligence', name: 'Academic Intelligence Agent', role: 'Autonomous CBCS Curriculum & Statutory Rules' },
  { id: 'research_intelligence', name: 'Research Intelligence Agent', role: 'Patents, R&D Funding & Faculty Research' },
  { id: 'skill_gap', name: 'Skill Gap Analysis Agent', role: 'Curriculum & Tier-1 Hiring Competency Mapping' },
  { id: 'interview_intelligence', name: 'Interview Intelligence Agent', role: 'Mock Technical & Situational Evaluations' },
  { id: 'project_intelligence', name: 'Project Intelligence Agent', role: 'Capstone Formulation & Milestones' },
  { id: 'institutional_intelligence', name: 'Institutional Policy Agent', role: 'Governance, NAAC & Compliance' },
  { id: 'workflow_automation', name: 'Workflow Automation Agent', role: 'Cross-Module Multi-Step Pipelines' },
  { id: 'communication_intelligence', name: 'Communication Agent', role: 'Institutional Correspondence & Notifications' },
  { id: 'alumni_intelligence', name: 'Alumni Intelligence Agent', role: 'Modules 01 & 02 Geospatial Chapters & Networking' },
  { id: 'trust_verification', name: 'Trust & Safety Verification Agent', role: 'Human-in-the-Loop Consequential Authorization' }
];

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  modelUsed?: string;
  structuredData?: any;
  citations?: Array<{ title: string; ref: string }>;
  agentChain?: string[];
  attachedFile?: string;
}

export const Intelligence: React.FC = () => {
  const { user } = useAuth();

  // Role simulation & state
  const actualRole = (user?.role as RoleType) || 'student';
  const [activeRole, setActiveRole] = useState<RoleType>(actualRole);

  // Navigation views: AI Chatbox (primary) & Specialised Agents Directory
  const [activeNav, setActiveNav] = useState<NavItem>('chatbox');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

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

  // Model & Agentic Swarm State
  const [selectedAgent, setSelectedAgent] = useState<string>('all_agents');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-1.5-pro');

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
        'MSGI Intelligence is online. Powered by your Common Foundation Model, I coordinate 13 specialised institutional agents across career requisitions, autonomous regulations, research clusters, and global alumni networks.\n\nAsk anything, assign an institutional mission, or select a quick action below.',
      timestamp: 'Online',
      modelUsed: 'Gemini 1.5 Pro',
      agentChain: ['Master Orchestrator', 'Grounding Vector Core']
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

  // Conversational message submit
  const handleSendChatMessage = async (overridePrompt?: string) => {
    const textToSend = overridePrompt || chatInput;
    if (!textToSend.trim() || isChatThinking) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachedFile: attachedFile || undefined
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!overridePrompt) setChatInput('');
    setAttachedFile(null);
    setIsChatThinking(true);

    try {
      const res = await api.chatWithIntelligence({
        message: textToSend,
        model: selectedModel,
        copilot_role: selectedAgent
      });

      // Format response with structured components
      let structured = null;
      const lower = textToSend.toLowerCase();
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
          recommendation: 'Highlight your capstone project benchmarks to clear Tier-1 screening thresholds.'
        };
      } else if (lower.includes('learning') || lower.includes('roadmap') || lower.includes('plan') || lower.includes('study')) {
        structured = {
          type: 'learning',
          steps: [
            { order: 1, title: 'Distributed Systems & Consistency Models', duration: 'Week 1-2' },
            { order: 2, title: 'Autonomous Multi-Agent Systems Integration', duration: 'Week 3-4' },
            { order: 3, title: 'Japanese Technical Communication (JLPT N3)', duration: 'Week 5-6' }
          ]
        };
      }

      const activeModelObj = COMMON_MODELS.find(m => m.id === selectedModel);
      const activeAgentObj = ALL_SPECIALISED_AGENTS.find(a => a.id === selectedAgent);

      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        content: res.response || `Task analyzed and executed across institutional multi-agent nodes using ${activeModelObj?.name || 'Gemini 1.5 Pro'}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: activeModelObj ? activeModelObj.name : 'Gemini 1.5 Pro',
        citations: res.citations && res.citations.length > 0 ? res.citations : [
          { title: 'MSEC Autonomous Academic Regulations (Anna University)', ref: 'Section 4.2 · Global Mobility' },
          { title: 'Corporate MoU Pipeline & Requisitions', ref: 'MOU-JP-2023' }
        ],
        structuredData: structured,
        agentChain: [
          'Master Orchestrator',
          activeAgentObj && activeAgentObj.id !== 'all_agents' ? activeAgentObj.name : 'Multi-Agent Swarm',
          'Grounding Vector Core'
        ]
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

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 2500);
    showToast('Copied to clipboard');
  };

  const handleAttachFile = () => {
    if (attachedFile) {
      setAttachedFile(null);
      showToast('Removed attachment');
    } else {
      setAttachedFile('Aryan_Sen_Resume_2025.pdf');
      showToast('Attached Aryan_Sen_Resume_2025.pdf');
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
          MODULE 05 HEADER: MSGI INTELLIGENCE & ROLE SWITCHER
      ========================================================================= */}
      <div className="bg-[#1C160E]/90 border border-[#594522]/60 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#141009] border border-[#594522] text-[#F5C542] text-[11px] font-mono tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>MSGI NEXUS &bull; MODULE 05</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#F4E9CF] tracking-tight">
            MSGI Intelligence
          </h1>
          <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
            Institutional agentic AI operating system. Powered by a common foundation model coordinating 13 specialised agentic AI copilots across all institutional modules.
          </p>
        </div>

        {/* Institutional Role View Switcher */}
        <div className="shrink-0 flex flex-col items-start md:items-end space-y-2">
          <span className="text-[10px] font-mono uppercase text-[#A89D88] tracking-wider">
            Simulate Persona:
          </span>
          <div className="inline-flex p-1 rounded-xl bg-[#141009] border border-[#594522]">
            {(['student', 'alumni', 'faculty', 'recruiter', 'admin'] as RoleType[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setActiveRole(r);
                  showToast(`Switched persona context to ${r.toUpperCase()}`);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                  activeRole === r
                    ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md'
                    : 'text-[#A89D88] hover:text-[#F4E9CF]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================================
          THE STREAMLINED 2-ITEM NAVIGATION DOCK (Equally Spaced Single Line)
      ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="rounded-2xl p-1.5 sm:p-2 bg-[#17120A]/90 border border-[#F5C542]/25 shadow-xl backdrop-blur-2xl relative overflow-hidden"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-2xl mx-auto">
          {[
            { id: 'chatbox', label: 'MSGI Intelligence (AI Chatbox)', icon: Brain, badge: 'Common Model Active' },
            { id: 'agents', label: 'Specialised Agents Directory', icon: Cpu, badge: '13 Agents' },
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
                className={`relative w-full px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 text-center select-none overflow-hidden ${
                  isCurrent
                    ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md'
                    : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#F5C542]'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded ${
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
          ITEM 1: MSGI INTELLIGENCE AI CHATBOX (COMMON MODEL + ALL AGENTIC AI)
      ========================================================================= */}
      {activeNav === 'chatbox' && (
        <div className="rounded-3xl bg-[#1C160E]/95 border border-[#594522]/60 shadow-2xl overflow-hidden flex flex-col h-[740px] md:h-[800px] relative">
          {/* Chatbox Top Control Bar */}
          <div className="p-4 bg-[#17120A] border-b border-[#594522] flex flex-wrap items-center justify-between gap-3 shrink-0">
            {/* Title & Status */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#141009] border border-[#594522] flex items-center justify-center text-[#F5C542] shadow-md">
                <Brain className="w-5 h-5 text-[#F5C542]" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-serif text-sm font-bold text-[#F4E9CF]">MSGI Intelligence</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold">Online</span>
                </div>
                <p className="text-[11px] text-[#A89D88]">Common Foundation Model &bull; 13 Autonomous Agentic AI Copilots</p>
              </div>
            </div>

            {/* Model & Agent Swarm Selectors */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Common Model Dropdown */}
              <div className="flex items-center bg-[#141009] border border-[#594522] rounded-xl px-2.5 py-1.5 text-xs">
                <Zap className="w-3.5 h-3.5 text-[#F5C542] mr-1.5 shrink-0" />
                <span className="text-[10px] font-mono text-[#A89D88] mr-1.5 hidden sm:inline">Model:</span>
                <select
                  value={selectedModel}
                  onChange={(e) => {
                    setSelectedModel(e.target.value);
                    const chosen = COMMON_MODELS.find(m => m.id === e.target.value);
                    showToast(`Switched Common Model to ${chosen?.name || e.target.value}`);
                  }}
                  className="bg-transparent text-[#F4E9CF] text-xs font-semibold outline-none cursor-pointer pr-1"
                >
                  {COMMON_MODELS.map((m) => (
                    <option key={m.id} value={m.id} className="bg-[#1C160E] text-[#F4E9CF]">
                      {m.name} ({m.badge})
                    </option>
                  ))}
                </select>
              </div>

              {/* Agentic AI Mode Dropdown */}
              <div className="flex items-center bg-[#141009] border border-[#594522] rounded-xl px-2.5 py-1.5 text-xs">
                <Cpu className="w-3.5 h-3.5 text-[#F5C542] mr-1.5 shrink-0" />
                <span className="text-[10px] font-mono text-[#A89D88] mr-1.5 hidden sm:inline">Agent:</span>
                <select
                  value={selectedAgent}
                  onChange={(e) => {
                    setSelectedAgent(e.target.value);
                    const chosen = ALL_SPECIALISED_AGENTS.find(a => a.id === e.target.value);
                    showToast(`Routing to ${chosen?.name || e.target.value}`);
                  }}
                  className="bg-transparent text-[#F4E9CF] text-xs font-semibold outline-none cursor-pointer max-w-[170px] truncate pr-1"
                >
                  {ALL_SPECIALISED_AGENTS.map((ag) => (
                    <option
                      key={ag.id}
                      value={ag.id}
                      className={`bg-[#1C160E] ${
                        ag.id === 'all_agents' ? 'text-[#F5C542] font-bold' : 'text-[#F4E9CF]'
                      }`}
                    >
                      {ag.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* New Session Button */}
              <button
                type="button"
                onClick={() => {
                  setChatMessages([
                    {
                      id: `new-${Date.now()}`,
                      sender: 'assistant',
                      content: 'New intelligence session initialized. All 13 specialised agentic AI copilots are ready. Tell me what you want to accomplish.',
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      modelUsed: COMMON_MODELS.find(m => m.id === selectedModel)?.name || 'Gemini 1.5 Pro',
                      agentChain: ['Master Orchestrator', 'Grounding Vector Core']
                    }
                  ]);
                  showToast('Started new intelligence session');
                }}
                className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] text-[#F4E9CF] hover:border-[#F5C542] text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5 text-[#F5C542]" />
                <span className="hidden sm:inline">New Session</span>
              </button>
            </div>
          </div>

          {/* Chatbox Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* If conversation has only initial greeting, show the Hero & Quick Action Launchpad */}
            {chatMessages.length <= 1 && (
              <div className="space-y-6 max-w-3xl mx-auto py-4">
                <div className="text-center space-y-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4E9CF] tracking-tight">
                    Your Intelligence. One Command.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed max-w-xl mx-auto">
                    Tell MSGI Intelligence what you want to accomplish. Your common foundation model and specialised agentic AI copilots coordinate to make it happen.
                  </p>
                </div>

                {/* 6 Quick Action Pills */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-[#A89D88] uppercase tracking-wider block text-center">
                    Quick Action Launchpad ({activeRole.toUpperCase()}):
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {[
                      { label: 'Analyse Resume', prompt: 'Analyse my resume content for ATS score and suggest structural improvements.', icon: FileCheck },
                      { label: 'Find Opportunities', prompt: 'Find verified active internships and job requisitions matching my profile in Tokyo and global corridors.', icon: Briefcase },
                      { label: 'Discover Mentors', prompt: 'Discover suitable alumni and faculty mentors aligned with my career goals and check availability.', icon: GraduationCap },
                      { label: 'Research Assistant', prompt: 'Search interdisciplinary research opportunities, active grants, and patent clusters.', icon: Compass },
                      { label: 'Create Learning Plan', prompt: 'Formulate an autonomous curriculum learning roadmap for production AI engineering.', icon: BookOpen },
                      { label: 'Generate Report', prompt: 'Generate an executive institutional placement and skill gap intelligence report.', icon: FileText }
                    ].map((action, idx) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSendChatMessage(action.prompt)}
                          className="p-3.5 rounded-2xl bg-[#141009] border border-[#594522]/60 hover:border-[#F5C542] hover:bg-[#251D12] transition-all text-left flex items-center space-x-3 group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-xl bg-[#1C160E] border border-[#594522] flex items-center justify-center shrink-0 group-hover:border-[#F5C542] transition-colors">
                            <Icon className="w-4 h-4 text-[#F5C542]" />
                          </div>
                          <div className="min-w-0">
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

                {/* Role-tailored suggested prompts */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono font-bold text-[#A89D88] uppercase tracking-wider block text-center">
                    Recommended Prompts:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeRolePrompts.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSendChatMessage(item.prompt)}
                        className="p-3 rounded-xl bg-[#141009]/80 border border-[#594522]/40 hover:border-[#F5C542] text-left transition-all group cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-[#F5C542] mb-1">
                          <span>{item.title}</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </div>
                        <p className="text-[11px] text-[#C8BDA6] line-clamp-1">{item.prompt}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-9 h-9 rounded-xl bg-[#141009] border border-[#594522] text-[#F5C542] flex items-center justify-center shrink-0 mt-1 shadow-md">
                    <Brain className="w-4.5 h-4.5 text-[#F5C542]" />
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
                    {/* Assistant Metadata Badge: Common Model & Agentic Chain */}
                    {msg.sender === 'assistant' && (
                      <div className="flex flex-wrap items-center gap-1.5 mb-2.5 pb-2 border-b border-[#594522]/40">
                        {msg.modelUsed && (
                          <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[#1C160E] border border-[#594522] text-[#F5C542]">
                            <Zap className="w-2.5 h-2.5 text-[#F5C542]" />
                            <span>Common Model: {msg.modelUsed}</span>
                          </span>
                        )}
                        {msg.agentChain && msg.agentChain.map((agentName, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-[#1C160E] border border-[#594522] text-[#C8BDA6]"
                          >
                            <Cpu className="w-2.5 h-2.5 text-[#F5C542]" />
                            <span>{agentName}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Attached file indicator if user uploaded */}
                    {msg.attachedFile && (
                      <div className="mb-2 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-[#120D05]/20 text-[#120D05] font-mono text-[10px] font-bold">
                        <Paperclip className="w-3 h-3" />
                        <span>Attached: {msg.attachedFile}</span>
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
                                  <button
                                    onClick={() => showToast(`Initiated application for ${job.title}`)}
                                    className="px-2.5 py-1 bg-[#F5C542] text-[#120D05] rounded-lg text-[10px] font-bold hover:bg-[#d6ad55] cursor-pointer"
                                  >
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
                                  <button
                                    onClick={() => showToast(`Requested mentorship with ${mentor.name}`)}
                                    className="px-2.5 py-1 bg-[#F5C542] text-[#120D05] rounded-lg text-[10px] font-bold hover:bg-[#d6ad55] cursor-pointer"
                                  >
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

                    {/* Actions on Assistant Message: Copy Button */}
                    {msg.sender === 'assistant' && (
                      <div className="mt-3 pt-2 border-t border-[#594522]/30 flex items-center justify-end space-x-2">
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          className="inline-flex items-center space-x-1 text-[10px] font-mono text-[#A89D88] hover:text-[#F5C542] transition-colors cursor-pointer"
                        >
                          {copiedMsgId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Response</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="text-[10px] text-[#8A7E68] px-1 font-mono">{msg.timestamp}</div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-9 h-9 rounded-xl bg-[#F5C542] text-[#120D05] flex items-center justify-center shrink-0 mt-1 font-bold text-xs shadow-md">
                    U
                  </div>
                )}
              </div>
            ))}

            {/* Thinking Indicator */}
            {isChatThinking && (
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-[#141009] border border-[#594522] flex items-center justify-center">
                  <RotateCw className="w-4.5 h-4.5 animate-spin text-[#F5C542]" />
                </div>
                <div className="p-3.5 bg-[#141009] border border-[#594522] rounded-2xl text-xs text-[#C8BDA6] flex items-center space-x-2.5 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-pulse" />
                  <span>
                    Common Model ({COMMON_MODELS.find(m => m.id === selectedModel)?.name || 'Gemini 1.5 Pro'}) coordinating autonomous agentic AI swarm...
                  </span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Sticky Chatbox Command Input Bar */}
          <div className="p-4 bg-[#17120A] border-t border-[#594522] space-y-2 shrink-0">
            {/* Attachment preview if attached */}
            {attachedFile && (
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#141009] border border-[#594522] rounded-xl text-xs text-[#F5C542] font-mono">
                <div className="flex items-center space-x-2">
                  <Paperclip className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Attached: {attachedFile}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  className="text-[#8A7E68] hover:text-[#F4E9CF] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Input Box Container */}
            <div className="bg-[#141009] border border-[#594522] rounded-2xl p-3 shadow-2xl focus-within:border-[#F5C542] transition-colors space-y-2.5">
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendChatMessage();
                  }
                }}
                placeholder="Ask MSGI Intelligence anything or assign a task across all institutional agents... (Press Enter to send)"
                rows={2}
                className="w-full bg-transparent text-xs sm:text-sm text-[#F4E9CF] placeholder-[#8A7E68] outline-none resize-none leading-relaxed"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#594522]/30">
                <div className="flex items-center space-x-2">
                  {/* File Attachment Button */}
                  <button
                    type="button"
                    onClick={handleAttachFile}
                    title="Attach institutional document or resume"
                    className={`p-2 rounded-xl border transition-colors cursor-pointer flex items-center space-x-1.5 text-xs ${
                      attachedFile
                        ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542]'
                        : 'bg-[#1C160E] border-[#594522] text-[#A89D88] hover:text-[#F4E9CF]'
                    }`}
                  >
                    <Paperclip className="w-3.5 h-3.5" />
                    <span className="text-[11px] hidden sm:inline">Attach</span>
                  </button>

                  {/* Common Model Indicator Badge */}
                  <div className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-[#1C160E] border border-[#594522] text-[11px] font-mono text-[#F5C542]">
                    <Zap className="w-3 h-3 text-[#F5C542]" />
                    <span className="hidden sm:inline">Common Model:</span>
                    <span>{COMMON_MODELS.find(m => m.id === selectedModel)?.name}</span>
                  </div>

                  {/* Agent Mode Indicator Badge */}
                  <div className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-[#1C160E] border border-[#594522] text-[11px] font-mono text-[#C8BDA6]">
                    <Cpu className="w-3 h-3 text-[#F5C542]" />
                    <span className="truncate max-w-[130px]">
                      {ALL_SPECIALISED_AGENTS.find(a => a.id === selectedAgent)?.name.split(' (')[0]}
                    </span>
                  </div>
                </div>

                {/* Send Button */}
                <button
                  type="button"
                  disabled={isChatThinking || !chatInput.trim()}
                  onClick={() => handleSendChatMessage()}
                  className="px-5 py-2.5 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#d6ad55] transition-all disabled:opacity-40 flex items-center space-x-2 shadow-md cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5 text-[#120D05]" />
                  <span>Send Command</span>
                </button>
              </div>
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
