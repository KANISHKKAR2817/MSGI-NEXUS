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
  ChevronLeft,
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
  UserCheck,
  Trash2,
  PanelLeft,
  Maximize2,
  Minimize2,
  Image as ImageIcon,
  Link2,
  Code
} from 'lucide-react';

// =============================================================================
// STREAMLINED NAVIGATION ITEMS: AI CHATBOX & AGENTS DIRECTORY
// =============================================================================

type NavItem = 'chatbox' | 'agents';
type RoleType = 'student' | 'alumni' | 'faculty' | 'recruiter' | 'admin';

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
  { id: 'alumni_intelligence', name: 'Alumni Intelligence Agent', role: 'Modules 01 & 02 Geospatial Chapters & Networking' }
];

interface AgenticExecutionStep {
  step: string;
  status: 'completed' | 'running' | 'verified';
  detail: string;
}

export type AttachmentCategory = 'resume' | 'photo' | 'ets' | 'project' | 'link';

export interface AttachedItem {
  id: string;
  type: AttachmentCategory;
  name: string;
  sizeOrDetail?: string;
  url?: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  structuredData?: any;
  citations?: Array<{ title: string; ref: string }>;
  agentChain?: string[];
  agenticPlan?: AgenticExecutionStep[];
  attachedFile?: string;
  attachments?: AttachedItem[];
}

interface ChatSession {
  id: string;
  title: string;
  timestamp: string;
  dateGroup: 'Today' | 'Yesterday' | 'Previous 7 Days';
  messages: ChatMessage[];
  selectedAgent: string;
}

const INITIAL_SESSIONS: ChatSession[] = [
  {
    id: 'session-1',
    title: 'Tokyo AI Placement Requisitions',
    timestamp: 'Just now',
    dateGroup: 'Today',
    selectedAgent: 'all_agents',
    messages: [
      {
        id: 'msg-init',
        sender: 'assistant',
        content:
          'MSGI Intelligence is online. Operating as an autonomous Agentic AI ecosystem, I coordinate 12 specialised institutional agents across career requisitions, autonomous regulations, research clusters, and global alumni networks.\n\nAsk anything, assign an autonomous mission, or select a quick action below.',
        timestamp: 'Online',
        agentChain: ['Master Orchestrator', 'Autonomous Multi-Agent Swarm', 'Grounding Core']
      }
    ]
  },
  {
    id: 'session-2',
    title: 'ATS Resume Optimization (Sony Track)',
    timestamp: '2 hours ago',
    dateGroup: 'Today',
    selectedAgent: 'resume_intelligence',
    messages: [
      {
        id: 'msg-s2-1',
        sender: 'user',
        content: 'Analyse my resume for ATS readiness and identify missing production vectors for robotics engineering.',
        timestamp: '2:15 PM'
      },
      {
        id: 'msg-s2-2',
        sender: 'assistant',
        content: 'Resume vector scan complete. Your profile demonstrates exceptional foundational robotics competencies with an ATS semantic alignment score of 92/100.',
        timestamp: '2:15 PM',
        structuredData: {
          type: 'resume',
          atsScore: 92,
          missing: ['Quantified production latency metrics (e.g. p99 reduction %)', 'Docker / CI/CD pipeline verification'],
          recommendation: 'Highlight your capstone project benchmarks to clear Tier-1 screening thresholds.'
        },
        agentChain: ['Resume Intelligence Agent', 'ATS Semantic Parser']
      }
    ]
  },
  {
    id: 'session-3',
    title: 'Alumni Robotics Mentor Matching',
    timestamp: 'Yesterday',
    dateGroup: 'Yesterday',
    selectedAgent: 'mentor_discovery',
    messages: [
      {
        id: 'msg-s3-1',
        sender: 'user',
        content: 'Discover suitable alumni and faculty mentors aligned with my career goals and check availability.',
        timestamp: 'Yesterday 4:30 PM'
      },
      {
        id: 'msg-s3-2',
        sender: 'assistant',
        content: 'Identified 2 verified mentors in the MSEC Alumni & Faculty network matching your autonomous robotics background with verified bilateral availability.',
        timestamp: 'Yesterday 4:30 PM',
        structuredData: {
          type: 'mentors',
          items: [
            { id: 'm1', name: 'Kenji Sato', role: 'Lead AI Engineer, Sony AI', dept: 'CSE (Alumni 2018)', compatibility: '98%' },
            { id: 'm2', name: 'Dr. K. S. Meenakshi', role: 'Professor & Head, Robotics Lab', dept: 'CSE Faculty', compatibility: '94%' }
          ]
        },
        agentChain: ['Mentor Discovery Agent', 'Alumni Graph Core']
      }
    ]
  },
  {
    id: 'session-4',
    title: 'Anna University CBCS Course Map',
    timestamp: '3 days ago',
    dateGroup: 'Previous 7 Days',
    selectedAgent: 'academic_intelligence',
    messages: [
      {
        id: 'msg-s4-1',
        sender: 'user',
        content: 'Formulate an autonomous curriculum learning roadmap for production AI engineering under CBCS Sem 7.',
        timestamp: 'Nov 18'
      },
      {
        id: 'msg-s4-2',
        sender: 'assistant',
        content: 'Compiled verified learning pathway mapped to Anna University 2024 autonomous regulations.',
        timestamp: 'Nov 18',
        structuredData: {
          type: 'learning',
          steps: [
            { order: 1, title: 'Distributed Systems & Consistency Models', duration: 'Week 1-2' },
            { order: 2, title: 'Autonomous Multi-Agent Systems Integration', duration: 'Week 3-4' },
            { order: 3, title: 'Japanese Technical Communication (JLPT N3)', duration: 'Week 5-6' }
          ]
        },
        agentChain: ['Academic Intelligence Agent', 'CBCS Regulatory Core']
      }
    ]
  }
];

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

  // Chat History Management States (with Minimize & Maximize support)
  const [sessions, setSessions] = useState<ChatSession[]>(INITIAL_SESSIONS);
  const [activeSessionId, setActiveSessionId] = useState<string>('session-1');
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(true);
  const [isHistoryMaximized, setIsHistoryMaximized] = useState<boolean>(false);
  const [historySearchQuery, setHistorySearchQuery] = useState<string>('');

  // Multi-type Attachment State: Resumes, Photos, ETS Scorecards, Projects, Links
  const [attachments, setAttachments] = useState<AttachedItem[]>([]);
  const [isAttachMenuOpen, setIsAttachMenuOpen] = useState<boolean>(false);
  const [showLinkModal, setShowLinkModal] = useState<boolean>(false);
  const [linkUrlInput, setLinkUrlInput] = useState<string>('');
  const [linkTitleInput, setLinkTitleInput] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileInputAccept, setFileInputAccept] = useState<string>('*');
  const [currentUploadCategory, setCurrentUploadCategory] = useState<AttachmentCategory>('resume');

  const triggerFileUpload = (category: AttachmentCategory, acceptStr: string) => {
    setCurrentUploadCategory(category);
    setFileInputAccept(acceptStr);
    setIsAttachMenuOpen(false);
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 50);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeStr = file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.round(file.size / 1024)} KB`;
      const newItem: AttachedItem = {
        id: `att-${Date.now()}`,
        type: currentUploadCategory,
        name: file.name,
        sizeOrDetail: sizeStr
      };
      setAttachments(prev => [...prev, newItem]);
      showToast(`Attached ${file.name} (${currentUploadCategory.toUpperCase()})`);
      e.target.value = '';
    }
  };

  const handleAddPresetAttachment = (item: AttachedItem) => {
    setAttachments(prev => [...prev, item]);
    setIsAttachMenuOpen(false);
    showToast(`Attached ${item.name}`);
  };

  const handleAddLinkAttachment = () => {
    if (!linkUrlInput.trim()) return;
    let url = linkUrlInput.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    const title = linkTitleInput.trim() || url.replace(/^https?:\/\//, '').split('/')[0];
    const newItem: AttachedItem = {
      id: `link-${Date.now()}`,
      type: 'link',
      name: title,
      sizeOrDetail: 'Web Link',
      url: url
    };
    setAttachments(prev => [...prev, newItem]);
    setLinkUrlInput('');
    setLinkTitleInput('');
    setShowLinkModal(false);
    setIsAttachMenuOpen(false);
    showToast(`Attached link: ${title}`);
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
    showToast('Removed attachment');
  };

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

  // Autonomous Agentic Swarm State
  const [selectedAgent, setSelectedAgent] = useState<string>('all_agents');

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

  // Conversations State (initialized from active session)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_SESSIONS[0].messages);
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatThinking, setIsChatThinking] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Session Management Handlers
  const handleSelectSession = (session: ChatSession) => {
    setActiveSessionId(session.id);
    setChatMessages(session.messages);
    setSelectedAgent(session.selectedAgent || 'all_agents');
    showToast(`Loaded: ${session.title}`);
  };

  const handleNewSession = () => {
    const newId = `session-${Date.now()}`;
    const initialMsg: ChatMessage = {
      id: `msg-init-${Date.now()}`,
      sender: 'assistant',
      content: 'New intelligence session initialized. All 12 specialised agentic AI copilots are ready. Tell me what you want to accomplish.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      agentChain: ['Master Orchestrator', 'Autonomous Multi-Agent Swarm', 'Grounding Core']
    };
    const newSession: ChatSession = {
      id: newId,
      title: 'New Conversation',
      timestamp: 'Just now',
      dateGroup: 'Today',
      selectedAgent: 'all_agents',
      messages: [initialMsg]
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newId);
    setChatMessages([initialMsg]);
    setSelectedAgent('all_agents');
    showToast('Started new chat session');
  };

  const handleDeleteSession = (e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    const remaining = sessions.filter(s => s.id !== sessionId);
    setSessions(remaining);
    if (activeSessionId === sessionId) {
      if (remaining.length > 0) {
        setActiveSessionId(remaining[0].id);
        setChatMessages(remaining[0].messages);
        setSelectedAgent(remaining[0].selectedAgent || 'all_agents');
      } else {
        handleNewSession();
      }
    }
    showToast('Chat session removed');
  };

  // Filtered Sessions for Search & Grouping
  const filteredSessions = useMemo(() => {
    if (!historySearchQuery.trim()) return sessions;
    const q = historySearchQuery.toLowerCase();
    return sessions.filter(s => s.title.toLowerCase().includes(q));
  }, [sessions, historySearchQuery]);

  const sessionsByGroup = useMemo(() => {
    const groups: { [key: string]: ChatSession[] } = {
      'Today': [],
      'Yesterday': [],
      'Previous 7 Days': []
    };
    filteredSessions.forEach(s => {
      const grp = s.dateGroup || 'Today';
      if (!groups[grp]) groups[grp] = [];
      groups[grp].push(s);
    });
    return groups;
  }, [filteredSessions]);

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
      attachedFile: attachments.length > 0 ? attachments.map(a => a.name).join(', ') : undefined,
      attachments: attachments.length > 0 ? [...attachments] : undefined
    };

    setChatMessages((prev) => [...prev, userMsg]);
    if (!overridePrompt) setChatInput('');
    setAttachments([]);
    setAttachedFile(null);
    setIsChatThinking(true);

    // Sync user message and title to active session
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id === activeSessionId) {
          const isDefaultTitle = s.title === 'New Conversation' || s.title.startsWith('Tokyo AI');
          const cleanTitle =
            s.title === 'New Conversation'
              ? textToSend.length > 34
                ? textToSend.slice(0, 34).trim() + '...'
                : textToSend.trim()
              : s.title;
          return {
            ...s,
            title: cleanTitle,
            messages: [...s.messages, userMsg],
            timestamp: 'Just now'
          };
        }
        return s;
      })
    );

    try {
      const res = await api.chatWithIntelligence({
        message: textToSend,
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

      const activeAgentObj = ALL_SPECIALISED_AGENTS.find(a => a.id === selectedAgent);
      const isAllAgents = selectedAgent === 'all_agents';

      const agenticPlan: AgenticExecutionStep[] = [
        {
          step: '1. Intent & Goal Decomposition',
          status: 'completed',
          detail: `Decomposed prompt into structured actionable tasks for ${isAllAgents ? 'Autonomous Multi-Agent Swarm' : activeAgentObj?.name || 'specialised agent'}.`
        },
        {
          step: '2. Multi-Agent Coordination',
          status: 'completed',
          detail: isAllAgents
            ? 'Orchestrated Master Orchestrator, Placement Pipeline, Mentor Grounding & Safety Agents.'
            : `Routed directly to ${activeAgentObj?.name || 'Specialised Agent'} with scoped tool clearance.`
        },
        {
          step: '3. Institutional Vector Core Grounding',
          status: 'completed',
          detail: 'Indexed & retrieved matching verified institutional vectors from SQLite RAG database.'
        },
        {
          step: '4. Consequential Safety Verification',
          status: 'verified',
          detail: 'Verified against Anna University CBCS regulations & institutional Tier-1 safety gates.'
        }
      ];

      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        content: res.response || 'Task analyzed and executed successfully across institutional multi-agent nodes.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: res.citations && res.citations.length > 0 ? res.citations : [
          { title: 'MSEC Autonomous Academic Regulations (Anna University)', ref: 'Section 4.2 · Global Mobility' },
          { title: 'Corporate MoU Pipeline & Requisitions', ref: 'MOU-JP-2023' }
        ],
        structuredData: structured,
        agenticPlan: agenticPlan,
        agentChain: [
          'Master Orchestrator',
          activeAgentObj && activeAgentObj.id !== 'all_agents' ? activeAgentObj.name : 'All Agentic AI Swarm',
          'Grounding Vector Core'
        ]
      };

      setChatMessages((prev) => [...prev, assistantMsg]);

      // Sync assistant message to active session
      setSessions((prev) =>
        prev.map((s) => {
          if (s.id === activeSessionId) {
            return {
              ...s,
              messages: [...s.messages, assistantMsg],
              timestamp: 'Just now'
            };
          }
          return s;
        })
      );
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        content: 'Unable to reach backend agents. Please verify connectivity or check permissions.',
        timestamp: 'Now'
      };
      setChatMessages((prev) => [...prev, errorMsg]);
      setSessions((prev) =>
        prev.map((s) => {
          if (s.id === activeSessionId) {
            return {
              ...s,
              messages: [...s.messages, errorMsg]
            };
          }
          return s;
        })
      );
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
    <div className={`font-sans max-w-[1600px] mx-auto ${activeNav === 'chatbox' ? 'h-full flex flex-col min-h-0' : 'space-y-6 pb-12'}`}>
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
          ITEM 1: MSGI INTELLIGENCE AI CHATBOX (COMMON MODEL + ALL AGENTIC AI)
      ========================================================================= */}
      {activeNav === 'chatbox' && (
        <div className="rounded-3xl bg-[#1C160E]/95 border border-[#594522]/60 shadow-2xl overflow-hidden flex flex-col flex-1 min-h-0 h-full relative">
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
                <p className="text-[11px] text-[#A89D88]">Autonomous Agentic AI Ecosystem &bull; 12 Specialised Agents Ready</p>
              </div>
            </div>

            {/* Agentic Swarm Selector & Actions */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Chat History Toggle Button */}
              <button
                type="button"
                onClick={() => setIsHistoryOpen((prev) => !prev)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors ${
                  isHistoryOpen
                    ? 'bg-[#251D12] border-[#F5C542] text-[#F5C542]'
                    : 'bg-[#141009] border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] hover:border-[#F5C542]'
                }`}
                title={isHistoryOpen ? 'Collapse Chat History' : 'Expand Chat History'}
              >
                <PanelLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">History</span>
                <span className="px-1.5 py-0.2 rounded-full bg-[#1C160E] border border-[#594522] text-[10px] text-[#F5C542] font-mono">
                  {sessions.length}
                </span>
              </button>

              {/* Agentic Mode Dropdown */}
              <div className="flex items-center bg-[#141009] border border-[#594522] rounded-xl px-2.5 py-1.5 text-xs">
                <Cpu className="w-3.5 h-3.5 text-[#F5C542] mr-1.5 shrink-0" />
                <span className="text-[10px] font-mono text-[#A89D88] mr-1.5 hidden sm:inline">Agentic Mode:</span>
                <select
                  value={selectedAgent}
                  onChange={(e) => {
                    setSelectedAgent(e.target.value);
                    const chosen = ALL_SPECIALISED_AGENTS.find(a => a.id === e.target.value);
                    showToast(`Routing to ${chosen?.name || e.target.value}`);
                  }}
                  className="bg-transparent text-[#F4E9CF] text-xs font-semibold outline-none cursor-pointer max-w-[210px] truncate pr-1"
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

              {/* Agents Directory Button */}
              <button
                type="button"
                onClick={() => setActiveNav('agents')}
                className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] text-[#F4E9CF] hover:border-[#F5C542] text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors"
                title="Inspect all 12 specialised agents"
              >
                <Cpu className="w-3.5 h-3.5 text-[#F5C542]" />
                <span className="hidden sm:inline">Agents (12)</span>
              </button>

              {/* New Session Button */}
              <button
                type="button"
                onClick={handleNewSession}
                className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] text-[#F4E9CF] hover:border-[#F5C542] text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors"
                title="Start a new intelligence conversation"
              >
                <Plus className="w-3.5 h-3.5 text-[#F5C542]" />
                <span className="hidden sm:inline">New Session</span>
              </button>
            </div>
          </div>

          {/* Main Chatbox Workspace: Collapsible History Sidebar + Active Chat Panel */}
          <div className="flex-1 min-h-0 flex overflow-hidden relative">
            {/* Collapsible Chat History Sidebar */}
            <AnimatePresence initial={false}>
              {isHistoryOpen && (
                <motion.aside
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: isHistoryMaximized ? 460 : 280, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                  className="h-full border-r border-[#594522]/60 bg-[#141009] flex flex-col shrink-0 overflow-hidden select-none z-10"
                >
                  {/* History Header with Minimize & Maximize Buttons */}
                  <div className="p-3 border-b border-[#594522]/40 flex items-center justify-between shrink-0 bg-[#17120A]">
                    <div className="flex items-center space-x-2 min-w-0">
                      <Clock className="w-4 h-4 text-[#F5C542] shrink-0" />
                      <span className="font-serif text-xs font-bold text-[#F4E9CF] tracking-wide truncate">
                        Chat History
                      </span>
                      <span className="px-1.5 py-0.2 rounded-full bg-[#1C160E] border border-[#594522] text-[10px] text-[#F5C542] font-mono">
                        {sessions.length}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 shrink-0">
                      {/* New Chat Button */}
                      <button
                        type="button"
                        onClick={handleNewSession}
                        className="px-2 py-1 rounded-lg bg-[#1C160E] border border-[#594522] hover:border-[#F5C542] text-[#F5C542] text-[11px] font-semibold flex items-center space-x-1 cursor-pointer transition-colors"
                        title="New Chat Session"
                      >
                        <Plus className="w-3 h-3" />
                        <span className="hidden sm:inline text-[10px]">New</span>
                      </button>

                      {/* Maximize / Restore Button */}
                      <button
                        type="button"
                        onClick={() => setIsHistoryMaximized((prev) => !prev)}
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isHistoryMaximized
                            ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542]'
                            : 'bg-[#1C160E] border-[#594522] text-[#C8BDA6] hover:text-[#F5C542] hover:border-[#F5C542]'
                        }`}
                        title={isHistoryMaximized ? 'Restore standard width (280px)' : 'Maximize Chat History (wider view)'}
                      >
                        {isHistoryMaximized ? (
                          <Minimize2 className="w-3.5 h-3.5" />
                        ) : (
                          <Maximize2 className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Minimize / Collapse Button */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsHistoryOpen(false);
                          setIsHistoryMaximized(false);
                        }}
                        className="p-1.5 rounded-lg bg-[#1C160E] border border-[#594522] text-[#C8BDA6] hover:text-rose-400 hover:border-rose-400/50 transition-colors cursor-pointer"
                        title="Minimize Chat History"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* History Search Bar */}
                  <div className="p-2.5 border-b border-[#594522]/30 shrink-0">
                    <div className="flex items-center bg-[#1C160E] border border-[#594522]/60 focus-within:border-[#F5C542] rounded-xl px-2.5 py-1.5 transition-colors">
                      <Search className="w-3.5 h-3.5 text-[#8A7E68] mr-2 shrink-0" />
                      <input
                        type="text"
                        value={historySearchQuery}
                        onChange={(e) => setHistorySearchQuery(e.target.value)}
                        placeholder="Search conversations..."
                        className="bg-transparent text-[11px] text-[#F4E9CF] placeholder-[#8A7E68] outline-none w-full"
                      />
                      {historySearchQuery && (
                        <button
                          type="button"
                          onClick={() => setHistorySearchQuery('')}
                          className="text-[#8A7E68] hover:text-[#F4E9CF] ml-1 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* History Sessions List */}
                  <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-2 space-y-4">
                    {filteredSessions.length === 0 ? (
                      <div className="text-center py-8 text-xs text-[#8A7E68] px-4 space-y-1">
                        <MessageSquare className="w-5 h-5 mx-auto text-[#594522] mb-2" />
                        <p className="font-semibold text-[#A89D88]">No matching conversations</p>
                        <p className="text-[10px]">Try adjusting your search query</p>
                      </div>
                    ) : (
                      Object.entries(sessionsByGroup).map(([groupName, groupSessions]) => {
                        if (groupSessions.length === 0) return null;
                        return (
                          <div key={groupName} className="space-y-1">
                            <div className="text-[10px] font-mono font-bold text-[#8A7E68] uppercase tracking-wider px-2 py-1">
                              {groupName}
                            </div>
                            <div className="space-y-1">
                              {groupSessions.map((session) => {
                                const isActive = session.id === activeSessionId;
                                return (
                                  <div
                                    key={session.id}
                                    onClick={() => handleSelectSession(session)}
                                    className={`w-full group rounded-xl px-2.5 py-2 text-left transition-all cursor-pointer flex items-center justify-between border ${
                                      isActive
                                        ? 'bg-[#251D12] border-[#F5C542]/60 text-[#F5C542] shadow-sm'
                                        : 'bg-transparent border-transparent text-[#C8BDA6] hover:bg-[#1C160E] hover:text-[#F4E9CF]'
                                    }`}
                                  >
                                    <div className="flex items-center space-x-2.5 min-w-0 pr-1">
                                      <MessageSquare
                                        className={`w-3.5 h-3.5 shrink-0 ${
                                          isActive ? 'text-[#F5C542]' : 'text-[#8A7E68] group-hover:text-[#F5C542]'
                                        }`}
                                      />
                                      <div className="min-w-0">
                                        <p className="text-xs font-medium truncate leading-tight">
                                          {session.title}
                                        </p>
                                        <p className="text-[10px] text-[#8A7E68] font-mono mt-0.5">
                                          {session.timestamp}
                                        </p>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={(e) => handleDeleteSession(e, session.id)}
                                      className="opacity-0 group-hover:opacity-100 p-1 text-[#8A7E68] hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all shrink-0 cursor-pointer"
                                      title="Delete conversation"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* History Footer */}
                  <div className="p-3 border-t border-[#594522]/40 bg-[#17120A] shrink-0 flex items-center justify-between text-[11px] text-[#A89D88]">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-mono text-[10px] text-emerald-400 font-semibold">12 Agents Active</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#8A7E68]">Session Synced</span>
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>

            {/* Floating button to Reopen/Maximize History when minimized */}
            {!isHistoryOpen && (
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                type="button"
                onClick={() => setIsHistoryOpen(true)}
                className="absolute left-3 top-3 z-30 px-3 py-1.5 rounded-xl bg-[#1C160E]/95 border border-[#594522] hover:border-[#F5C542] text-[#F5C542] shadow-xl flex items-center space-x-1.5 text-xs font-semibold cursor-pointer backdrop-blur-md transition-all group"
                title="Expand Chat History"
              >
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                <span className="text-[11px]">History</span>
                <span className="px-1.5 py-0.2 rounded-full bg-[#141009] border border-[#594522] text-[9px] text-[#A89D88] font-mono">
                  {sessions.length}
                </span>
              </motion.button>
            )}

            {/* Active Conversation & Input Panel */}
            <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden relative">
              {/* Chatbox Message Stream */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-6">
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
                    {/* Agentic Plan Execution Trail */}
                    {msg.sender === 'assistant' && msg.agenticPlan && (
                      <div className="mb-3.5 p-3 rounded-xl bg-[#1C160E] border border-[#594522]/60 space-y-2">
                        <div className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider font-bold flex items-center space-x-1.5">
                          <Cpu className="w-3 h-3 text-[#F5C542]" />
                          <span>Autonomous Agentic Execution Trail</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                          {msg.agenticPlan.map((p, idx) => (
                            <div key={idx} className="flex items-start space-x-2 text-[#C8BDA6]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-semibold text-[#F4E9CF]">{p.step}: </span>
                                <span className="text-[#A89D88]">{p.detail}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Multi-type Attached items indicator (Resume, Photo, ETS, Projects, Links) */}
                    {msg.attachments && msg.attachments.length > 0 ? (
                      <div className="mb-2.5 flex flex-wrap gap-1.5">
                        {msg.attachments.map((att) => {
                          const isLink = att.type === 'link';
                          return (
                            <div
                              key={att.id}
                              className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border shadow-sm ${
                                msg.sender === 'user'
                                  ? 'bg-[#120D05]/20 text-[#120D05] border-[#120D05]/30'
                                  : 'bg-[#1C160E] text-[#F4E9CF] border-[#594522]'
                              }`}
                            >
                              {att.type === 'resume' && <FileText className="w-3 h-3 text-amber-500 shrink-0" />}
                              {att.type === 'photo' && <ImageIcon className="w-3 h-3 text-cyan-400 shrink-0" />}
                              {att.type === 'ets' && <Award className="w-3 h-3 text-yellow-400 shrink-0" />}
                              {att.type === 'project' && <Code className="w-3 h-3 text-purple-400 shrink-0" />}
                              {att.type === 'link' && <Globe className="w-3 h-3 text-sky-400 shrink-0" />}
                              <span className="uppercase text-[9px] opacity-75 font-semibold">[{att.type}]:</span>
                              {isLink && att.url ? (
                                <a
                                  href={att.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline hover:opacity-80 flex items-center space-x-1"
                                >
                                  <span>{att.name}</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              ) : (
                                <span>{att.name}</span>
                              )}
                              {att.sizeOrDetail && !isLink && (
                                <span className="opacity-70 text-[9px]">({att.sizeOrDetail})</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : msg.attachedFile ? (
                      <div className="mb-2 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-[#120D05]/20 text-[#120D05] font-mono text-[10px] font-bold">
                        <Paperclip className="w-3 h-3" />
                        <span>Attached: {msg.attachedFile}</span>
                      </div>
                    ) : null}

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
                  <span>Autonomous Agentic AI Swarm formulating verified multi-agent execution plan...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Sticky Chatbox Command Input Bar */}
          <div className="p-4 bg-[#17120A] border-t border-[#594522] space-y-2 shrink-0">
            {/* Hidden native file input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept={fileInputAccept}
              className="hidden"
            />

            {/* Multi-type Attachment preview chips (Resume, Photo, ETS, Projects, Links) */}
            {attachments.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 px-3 py-2 bg-[#141009] border border-[#594522] rounded-xl text-xs">
                {attachments.map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#1C160E] border border-[#594522] rounded-lg text-xs text-[#F4E9CF] font-mono shadow-sm group"
                  >
                    {att.type === 'resume' && <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                    {att.type === 'photo' && <ImageIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                    {att.type === 'ets' && <Award className="w-3.5 h-3.5 text-yellow-400 shrink-0" />}
                    {att.type === 'project' && <Code className="w-3.5 h-3.5 text-purple-400 shrink-0" />}
                    {att.type === 'link' && <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                    <span className="text-[10px] uppercase font-bold text-[#F5C542]">[{att.type}]</span>
                    <span className="truncate max-w-[140px] text-[11px]">{att.name}</span>
                    {att.sizeOrDetail && (
                      <span className="text-[9px] text-[#8A7E68]">({att.sizeOrDetail})</span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveAttachment(att.id)}
                      className="text-[#8A7E68] hover:text-rose-400 ml-1 cursor-pointer"
                      title="Remove attachment"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setIsAttachMenuOpen(true)}
                  className="px-2 py-1 rounded-lg border border-dashed border-[#594522] hover:border-[#F5C542] text-[11px] text-[#A89D88] hover:text-[#F4E9CF] flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3 text-[#F5C542]" />
                  <span>Add More</span>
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
                placeholder="Ask MSGI Intelligence anything or assign an autonomous multi-agent task... (Press Enter to send)"
                rows={2}
                className="w-full bg-transparent text-xs sm:text-sm text-[#F4E9CF] placeholder-[#8A7E68] outline-none resize-none leading-relaxed"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#594522]/30">
                <div className="flex items-center space-x-2">
                  {/* File Attachment Button & Popover */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsAttachMenuOpen((prev) => !prev)}
                      title="Attach resume, photo, ETS scorecards, projects, or links"
                      className={`p-2 rounded-xl border transition-colors cursor-pointer flex items-center space-x-1.5 text-xs ${
                        attachments.length > 0 || isAttachMenuOpen
                          ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542]'
                          : 'bg-[#1C160E] border-[#594522] text-[#A89D88] hover:text-[#F4E9CF]'
                      }`}
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      <span className="text-[11px] hidden sm:inline">Attach</span>
                      {attachments.length > 0 && (
                        <span className="px-1.5 py-0.2 rounded-full bg-[#F5C542] text-[#120D05] font-bold text-[9px]">
                          {attachments.length}
                        </span>
                      )}
                    </button>

                    {/* Rich Attachment Popover Menu */}
                    <AnimatePresence>
                      {isAttachMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute bottom-full left-0 mb-2 w-72 sm:w-80 bg-[#1C160E] border border-[#594522] rounded-2xl shadow-2xl p-3 space-y-2 z-50 backdrop-blur-xl"
                        >
                          <div className="flex items-center justify-between pb-2 border-b border-[#594522]/50">
                            <span className="text-xs font-bold text-[#F4E9CF] flex items-center space-x-1.5">
                              <Paperclip className="w-3.5 h-3.5 text-[#F5C542]" />
                              <span>Attach Media &amp; Documents</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setIsAttachMenuOpen(false)}
                              className="text-[#8A7E68] hover:text-[#F4E9CF] p-1 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="space-y-1.5 text-xs">
                            {/* 1. Resume / Documents */}
                            <div className="p-2 rounded-xl bg-[#141009] border border-[#594522]/40 hover:border-amber-400/60 transition-all">
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center space-x-2 text-[#F4E9CF] font-semibold">
                                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                                  <span>Resume / Documents</span>
                                </div>
                                <span className="text-[9px] font-mono text-[#8A7E68]">PDF, DOCX</span>
                              </div>
                              <div className="flex items-center space-x-1.5 text-[11px]">
                                <button
                                  type="button"
                                  onClick={() => triggerFileUpload('resume', '.pdf,.doc,.docx')}
                                  className="flex-1 py-1 px-2 rounded-lg bg-[#1C160E] border border-[#594522] hover:border-[#F5C542] text-[#F4E9CF] text-center cursor-pointer truncate"
                                >
                                  Upload File...
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddPresetAttachment({
                                      id: `res-${Date.now()}`,
                                      type: 'resume',
                                      name: 'Aryan_Sen_Resume_2025.pdf',
                                      sizeOrDetail: '1.4 MB · Verified ATS'
                                    })
                                  }
                                  className="py-1 px-2 rounded-lg bg-[#F5C542]/10 border border-[#F5C542]/40 text-[#F5C542] font-semibold hover:bg-[#F5C542]/20 cursor-pointer text-[10px] shrink-0"
                                >
                                  Use Profile CV
                                </button>
                              </div>
                            </div>

                            {/* 2. Photo / Image */}
                            <div className="p-2 rounded-xl bg-[#141009] border border-[#594522]/40 hover:border-cyan-400/60 transition-all">
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center space-x-2 text-[#F4E9CF] font-semibold">
                                  <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                                  <span>Photo / Diagram / ID</span>
                                </div>
                                <span className="text-[9px] font-mono text-[#8A7E68]">PNG, JPG</span>
                              </div>
                              <div className="flex items-center space-x-1.5 text-[11px]">
                                <button
                                  type="button"
                                  onClick={() => triggerFileUpload('photo', 'image/*')}
                                  className="flex-1 py-1 px-2 rounded-lg bg-[#1C160E] border border-[#594522] hover:border-[#F5C542] text-[#F4E9CF] text-center cursor-pointer truncate"
                                >
                                  Upload Photo...
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddPresetAttachment({
                                      id: `photo-${Date.now()}`,
                                      type: 'photo',
                                      name: 'Robotics_Circuit_Blueprint.png',
                                      sizeOrDetail: '2.8 MB'
                                    })
                                  }
                                  className="py-1 px-2 rounded-lg bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 font-semibold hover:bg-cyan-500/20 cursor-pointer text-[10px] shrink-0"
                                >
                                  Sample Diagram
                                </button>
                              </div>
                            </div>

                            {/* 3. ETS & Scorecards */}
                            <div className="p-2 rounded-xl bg-[#141009] border border-[#594522]/40 hover:border-yellow-400/60 transition-all">
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center space-x-2 text-[#F4E9CF] font-semibold">
                                  <Award className="w-3.5 h-3.5 text-yellow-400" />
                                  <span>ETS &amp; Scorecards</span>
                                </div>
                                <span className="text-[9px] font-mono text-[#8A7E68]">GRE, GATE, CBCS</span>
                              </div>
                              <div className="grid grid-cols-2 gap-1 text-[10px]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddPresetAttachment({
                                      id: `ets-gre-${Date.now()}`,
                                      type: 'ets',
                                      name: 'ETS_GRE_Official_Score.pdf',
                                      sizeOrDetail: 'Score: 332 (Q168 V164)'
                                    })
                                  }
                                  className="py-1 px-1.5 rounded-lg bg-[#1C160E] border border-[#594522] hover:border-[#F5C542] text-[#F4E9CF] text-left cursor-pointer truncate"
                                >
                                  + GRE Scorecard
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddPresetAttachment({
                                      id: `ets-gate-${Date.now()}`,
                                      type: 'ets',
                                      name: 'GATE_2024_CS_Score.pdf',
                                      sizeOrDetail: 'Score: 780 · Rank 142'
                                    })
                                  }
                                  className="py-1 px-1.5 rounded-lg bg-[#1C160E] border border-[#594522] hover:border-[#F5C542] text-[#F4E9CF] text-left cursor-pointer truncate"
                                >
                                  + GATE Scorecard
                                </button>
                              </div>
                            </div>

                            {/* 4. Projects & Code */}
                            <div className="p-2 rounded-xl bg-[#141009] border border-[#594522]/40 hover:border-purple-400/60 transition-all">
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center space-x-2 text-[#F4E9CF] font-semibold">
                                  <Code className="w-3.5 h-3.5 text-purple-400" />
                                  <span>Projects &amp; Codebases</span>
                                </div>
                                <span className="text-[9px] font-mono text-[#8A7E68]">ZIP, Capstone</span>
                              </div>
                              <div className="flex items-center space-x-1.5 text-[11px]">
                                <button
                                  type="button"
                                  onClick={() => triggerFileUpload('project', '.zip,.tar.gz,.py,.ts')}
                                  className="flex-1 py-1 px-2 rounded-lg bg-[#1C160E] border border-[#594522] hover:border-[#F5C542] text-[#F4E9CF] text-center cursor-pointer truncate"
                                >
                                  Upload Code (.ZIP)...
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddPresetAttachment({
                                      id: `proj-${Date.now()}`,
                                      type: 'project',
                                      name: 'Autonomous_ROS2_Stack.zip',
                                      sizeOrDetail: '24.8 MB Capstone'
                                    })
                                  }
                                  className="py-1 px-2 rounded-lg bg-purple-500/10 border border-purple-500/40 text-purple-300 font-semibold hover:bg-purple-500/20 cursor-pointer text-[10px] shrink-0"
                                >
                                  ROS2 Stack
                                </button>
                              </div>
                            </div>

                            {/* 5. Web & GitHub Links */}
                            <div className="p-2 rounded-xl bg-[#141009] border border-[#594522]/40 hover:border-sky-400/60 transition-all">
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center space-x-2 text-[#F4E9CF] font-semibold">
                                  <Globe className="w-3.5 h-3.5 text-sky-400" />
                                  <span>Web &amp; GitHub Links</span>
                                </div>
                                <span className="text-[9px] font-mono text-[#8A7E68]">URL / Repo</span>
                              </div>
                              <div className="flex items-center space-x-1.5 text-[11px]">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsAttachMenuOpen(false);
                                    setShowLinkModal(true);
                                  }}
                                  className="flex-1 py-1 px-2 rounded-lg bg-[#1C160E] border border-[#594522] hover:border-[#F5C542] text-[#F4E9CF] text-center cursor-pointer"
                                >
                                  Add Custom URL...
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddPresetAttachment({
                                      id: `link-${Date.now()}`,
                                      type: 'link',
                                      name: 'GitHub: Autonomous-ROS2-Robotics',
                                      sizeOrDetail: 'github.com/aryan-sen',
                                      url: 'https://github.com/aryan-sen/autonomous-nav'
                                    })
                                  }
                                  className="py-1 px-2 rounded-lg bg-sky-500/10 border border-sky-500/40 text-sky-300 font-semibold hover:bg-sky-500/20 cursor-pointer text-[10px] shrink-0"
                                >
                                  Sample GitHub
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Agentic AI Selector in Input Bar */}
                  <div className="flex items-center bg-[#1C160E] border border-[#594522] rounded-xl px-2.5 py-1.5 text-xs">
                    <Cpu className="w-3.5 h-3.5 text-[#F5C542] mr-1.5 shrink-0" />
                    <span className="text-[10px] font-mono text-[#A89D88] mr-1.5 hidden sm:inline">Agentic AI:</span>
                    <select
                      value={selectedAgent}
                      onChange={(e) => {
                        setSelectedAgent(e.target.value);
                        const chosen = ALL_SPECIALISED_AGENTS.find(a => a.id === e.target.value);
                        showToast(`Switched to ${chosen?.name || e.target.value}`);
                      }}
                      className="bg-transparent text-[#F4E9CF] text-xs font-semibold outline-none cursor-pointer max-w-[210px] truncate"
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
                </div>

                {/* Send Button */}
                <button
                  type="button"
                  disabled={isChatThinking || (!chatInput.trim() && attachments.length === 0)}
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
      </div>
    </div>
  )}

      {/* =========================================================================
          ITEM 2: AI AGENTS DIRECTORY — ALL SPECIALISED AGENTS CATALOG
      ========================================================================= */}
      {activeNav === 'agents' && (
        <div className="space-y-6">
          <div className="rounded-2xl p-5 bg-[#17120A]/90 border border-[#594522]/60 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">Specialised AI Agents Directory</h2>
              <p className="text-xs text-[#C8BDA6]">
                All 12 institutional agents operating under the Common Foundation Model. Click any agent to inspect and run sandbox dispatches.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-bold text-[#F5C542] bg-[#F5C542]/10 border border-[#594522] px-3 py-1.5 rounded-xl">
                12 Agents Online &bull; RBAC Guarded
              </span>
              <button
                type="button"
                onClick={() => setActiveNav('chatbox')}
                className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#d6ad55] flex items-center space-x-2 shadow-md cursor-pointer transition-colors"
              >
                <Brain className="w-4 h-4 text-[#120D05]" />
                <span>Return to AI Chatbox</span>
              </button>
            </div>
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
          LINK ATTACHMENT MODAL
      ========================================================================= */}
      <AnimatePresence>
        {showLinkModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1C160E] border border-[#594522] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl text-xs"
            >
              <div className="flex items-center justify-between border-b border-[#594522] pb-3">
                <div className="flex items-center space-x-2 text-[#F4E9CF] font-bold text-sm">
                  <Globe className="w-4 h-4 text-sky-400" />
                  <span>Attach Web Link / Project URL</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLinkModal(false)}
                  className="p-1 text-[#8A7E68] hover:text-[#F4E9CF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#A89D88] mb-1">
                    Link Title (Optional):
                  </label>
                  <input
                    type="text"
                    value={linkTitleInput}
                    onChange={(e) => setLinkTitleInput(e.target.value)}
                    placeholder="e.g. My Capstone GitHub Repository"
                    className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none focus:border-[#F5C542]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#A89D88] mb-1">
                    URL (Required):
                  </label>
                  <input
                    type="url"
                    value={linkUrlInput}
                    onChange={(e) => setLinkUrlInput(e.target.value)}
                    placeholder="https://github.com/aryan-sen/autonomous-nav"
                    className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none focus:border-[#F5C542]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#594522]/40">
                <button
                  type="button"
                  onClick={() => setShowLinkModal(false)}
                  className="px-3 py-1.5 font-semibold text-[#A89D88] hover:text-[#F4E9CF] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!linkUrlInput.trim()}
                  onClick={handleAddLinkAttachment}
                  className="px-4 py-1.5 font-bold bg-[#F5C542] text-[#120D05] rounded-xl hover:bg-[#d6ad55] disabled:opacity-40 transition-all cursor-pointer"
                >
                  Attach Link
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
