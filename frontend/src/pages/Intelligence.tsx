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
  MessageSquare
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  modelUsed?: string;
  content: string;
  thinkingProcess?: string[];
  citations?: Array<{ title: string; ref: string }>;
  suggestedFollowups?: string[];
  timestamp: string;
}

const HIGH_LLM_MODELS = [
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    creator: 'Google DeepMind',
    tag: 'Recommended • 1M Context Grounding',
    badge: 'DeepMind Native',
    accentColor: '#F5C542',
    desc: 'Deep reasoning trained on MSEC academic regulations, autonomous syllabus, and Tokyo career corridor.'
  },
  {
    id: 'claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    creator: 'Anthropic',
    tag: 'Advanced Synthesis & Artifacts',
    badge: 'Artifacts Pro',
    accentColor: '#60A5FA',
    desc: 'High-precision structured analysis, code artifact generation, and verified citation validation.'
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o Enterprise',
    creator: 'OpenAI',
    tag: 'Omnichannel Fast Reasoning',
    badge: 'Omni Reasoning',
    accentColor: '#34D399',
    desc: 'Multi-step logical decomposition, real-time data verification, and career trajectory extrapolation.'
  }
];

const COPILOT_MODES = {
  student: {
    role: 'student',
    title: 'Student: Career & Learning Copilot',
    personaName: 'Aryan Sen',
    subtitle: 'Specialized in Tokyo AI career roadmaps, skill gap diagnostics, and adaptive learning paths.',
    defaultGoal: 'I am an IT student. I want to become an AI engineer in Japan. Help me prepare.',
    badge: 'STUDENT COPILOT',
    icon: GraduationCap,
    suggestions: [
      'I am an IT student. I want to become an AI engineer in Japan. Help me prepare.',
      'Analyze my skill gaps against Tokyo senior AI engineer job specs and create a study plan.',
      'Find me verified alumni mentors in Sony AI Tokyo willing to refer.',
      'What are the autonomous credit requirements for MSEC Reg-2023 7th semester electives?'
    ]
  },
  alumni: {
    role: 'alumni',
    title: 'Alumni: Global Chapter & Mentorship Copilot',
    personaName: 'Priya Sharma',
    subtitle: 'Specialized in global chapter syndication, mentee identification, and institutional legacy contributions.',
    defaultGoal: 'Recommend high-potential student researchers in Autonomous Systems for my team at Sony AI.',
    badge: 'ALUMNI COPILOT',
    icon: Globe,
    suggestions: [
      'Recommend high-potential student researchers in Autonomous Systems for my team at Sony AI.',
      'Find upcoming MSEC hackathons and innovation projects where I can serve as an industry judge.',
      'Draft a Tokyo alumni chapter meetup announcement and coordinate with institutional leadership.',
      'How can our Tokyo alumni syndicate fund high-performance GPU hardware for undergraduate research?'
    ]
  },
  faculty: {
    role: 'faculty',
    title: 'Faculty: Academic & Accreditation Copilot',
    personaName: 'Dr. Tanaka',
    subtitle: 'Specialized in curriculum-industry alignment, NBA/NAAC accreditation metrics, and department research tracking.',
    defaultGoal: 'Evaluate CSE department curriculum against current AI industry demands and suggest syllabus updates.',
    badge: 'FACULTY COPILOT',
    icon: BookOpen,
    suggestions: [
      'Evaluate CSE department curriculum against current AI industry demands and suggest syllabus updates.',
      'Synthesize institutional research output and generate an NBA/NAAC accreditation readiness summary.',
      'Match student final year capstone projects with active alumni industry mentors in robotics.',
      'Review MSEC Autonomous Regulation 2023 course outcomes against AICTE model curriculum.'
    ]
  }
} as const;

type CopilotRoleKey = keyof typeof COPILOT_MODES;

export const Intelligence: React.FC = () => {
  const { user } = useAuth();
  const initialRole: CopilotRoleKey = (user?.role === 'alumni' || user?.role === 'faculty') ? user.role : 'student';
  const [selectedCopilot, setSelectedCopilot] = useState<CopilotRoleKey>(initialRole);
  
  // Navigation mode: 'llm-chat' vs 'swarm-workflow'
  const [activeTab, setActiveTab] = useState<'llm-chat' | 'swarm-workflow'>('llm-chat');

  // Selected High LLM Model
  const [selectedModel, setSelectedModel] = useState<string>('gemini-1.5-pro');

  // Chat State
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [expandedThinking, setExpandedThinking] = useState<{ [msgId: string]: boolean }>({});
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Workflow Swarm State
  const [goal, setGoal] = useState<string>(COPILOT_MODES[initialRole].defaultGoal);
  const [isLoading, setIsLoading] = useState(false);
  const [workflow, setWorkflow] = useState<AgentWorkflowState | null>(null);
  const [roster, setRoster] = useState<any[]>([]);
  const [activeStepTab, setActiveStepTab] = useState<number>(0);

  // Sync role
  useEffect(() => {
    if (user?.role && (user.role === 'student' || user.role === 'alumni' || user.role === 'faculty')) {
      setSelectedCopilot(user.role);
      setGoal(COPILOT_MODES[user.role].defaultGoal);
    }
  }, [user?.role]);

  useEffect(() => {
    api.getAgentRoster().then(setRoster).catch(() => {});

    // Seed initial assistant greeting
    const initialGreeting = COPILOT_MODES[initialRole].suggestions[0];
    handleSendChatMessage(initialGreeting, 'gemini-1.5-pro', true);
  }, []);

  const handleCopyCode = (codeText: string, id: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleSendChatMessage = async (
    overridePrompt?: string,
    overrideModel?: string,
    isInitial = false
  ) => {
    const textToSend = overridePrompt !== undefined ? overridePrompt : chatInput;
    if (!textToSend.trim() && !isInitial) return;

    const chosenModel = overrideModel || selectedModel;
    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (!isInitial) {
      setMessages((prev) => [...prev, userMsg]);
      setChatInput('');
    }

    setIsChatLoading(true);

    try {
      const response = await api.chatWithIntelligence({
        message: textToSend,
        model: chosenModel,
        copilot_role: selectedCopilot
      });

      const assistantMsgId = `assistant-${Date.now()}`;
      const assistantMsg: ChatMessage = {
        id: assistantMsgId,
        sender: 'assistant',
        modelUsed: response.model_used,
        content: response.response,
        thinkingProcess: response.thinking_process || [],
        citations: response.citations || [],
        suggestedFollowups: response.suggested_followups || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
      // Default expand thinking for the newest message
      setExpandedThinking((prev) => ({ ...prev, [assistantMsgId]: true }));
    } catch (err) {
      console.error('Chat error:', err);
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        modelUsed: chosenModel,
        content: 'Institutional LLM node encountered an execution timeout. Please retry your inquiry.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsChatLoading(false);
    }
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

  // Helper to format assistant markdown response (renders code blocks and bold text)
  const renderFormattedContent = (content: string, msgId: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const lines = part.slice(3, -3).trim().split('\n');
        const language = lines[0].trim();
        const codeText = lines.slice(1).join('\n') || lines[0];

        return (
          <div key={index} className="my-3 rounded-xl overflow-hidden border border-[#F5C542]/30 bg-black/60 shadow-xl">
            <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#1B160E] border-b border-[#F5C542]/20 text-xs font-mono text-[#C8BDA6]">
              <span className="flex items-center gap-1.5 text-[#F5C542]">
                <Code2 className="w-3.5 h-3.5" />
                {language || 'code'}
              </span>
              <button
                onClick={() => handleCopyCode(codeText, `${msgId}-${index}`)}
                className="flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-white/10 text-[11px] text-[#F4E9CF] transition-colors cursor-pointer"
              >
                {copiedCodeId === `${msgId}-${index}` ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-[#A69A7D]" />
                    <span>Copy code</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 overflow-x-auto text-[11.5px] font-mono text-[#F4E9CF] leading-relaxed">
              <code>{codeText}</code>
            </pre>
          </div>
        );
      }

      // Render line-by-line formatted markdown
      return (
        <div key={index} className="space-y-1.5 text-xs sm:text-[13px] text-[#F4E9CF] leading-relaxed whitespace-pre-wrap font-sans">
          {part}
        </div>
      );
    });
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      {/* 1. Header with Mode Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F5C542]/20 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#141009] bg-[#F5C542] px-2.5 py-0.5 rounded-full shadow-[0_0_12px_rgba(245,197,66,0.25)]">
              Module 05 • Central Intelligence
            </span>
            <span className="text-[10px] font-mono text-[#A69A7D] px-2 py-0.5 rounded-full bg-black/40 border border-[#594522]/50">
              High-LLM Architecture
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-[#F4E9CF] tracking-tight mt-1.5">
            MSGI Intelligence: Institutional LLM & Autonomous Swarm
          </h1>
          <p className="text-xs text-[#A69A7D] mt-0.5">
            Trained on Meenakshi Sundararajan Engineering College curriculum, autonomous regulations, verified alumni graph, and the Tokyo career corridor.
          </p>
        </div>

        {/* Tab Switcher: Conversational LLM vs Swarm DAG */}
        <div className="flex items-center p-1 rounded-2xl bg-[#1B160E] border border-[#F5C542]/30 shrink-0">
          <button
            onClick={() => setActiveTab('llm-chat')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'llm-chat'
                ? 'bg-gradient-to-r from-[#F5C542] to-[#d4a017] text-[#141009] shadow-md'
                : 'text-[#A69A7D] hover:text-[#F4E9CF]'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            High-LLM Chat Copilot
          </button>
          <button
            onClick={() => setActiveTab('swarm-workflow')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'swarm-workflow'
                ? 'bg-gradient-to-r from-[#F5C542] to-[#d4a017] text-[#141009] shadow-md'
                : 'text-[#A69A7D] hover:text-[#F4E9CF]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            12-Agent Workflow DAG
          </button>
        </div>
      </div>

      {/* VIEW 1: CONVERSATIONAL HIGH-LLM CHAT COPILOT */}
      {activeTab === 'llm-chat' && (
        <div className="space-y-5 animate-in fade-in">
          {/* Top Model Switcher Bar */}
          <div className="p-4 rounded-3xl bg-[#211C12]/90 border border-[#F5C542]/30 shadow-2xl backdrop-blur-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#F5C542] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                SELECT FOUNDATIONAL INTELLIGENCE MODEL ARCHITECTURE
              </span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                MSEC Grounding Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {HIGH_LLM_MODELS.map((m) => {
                const isSelected = selectedModel === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModel(m.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative group ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#F5C542]/20 to-[#2A2317] border-[#F5C542] shadow-[0_0_16px_rgba(245,197,66,0.25)] ring-1 ring-[#F5C542]/40'
                        : 'bg-black/35 hover:bg-black/55 border-[#594522]/40 hover:border-[#F5C542]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                        {m.name}
                      </span>
                      <span className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-black/50 text-[#F5C542] border border-[#F5C542]/30">
                        {m.creator}
                      </span>
                    </div>
                    <div className="text-[10px] font-mono text-[#F5C542] font-medium">{m.tag}</div>
                    <div className="text-[10.5px] text-[#A69A7D] mt-1 leading-snug">{m.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Prompt Chips (Role-Aware) */}
          <div className="space-y-2">
            <span className="text-[10.5px] font-mono font-bold text-[#A69A7D] uppercase tracking-wider flex items-center gap-1.5">
              <span>💡</span> Institutional Prompts for {activeCopilotConfig.personaName} ({selectedCopilot.toUpperCase()}):
            </span>
            <div className="flex flex-wrap gap-2">
              {activeCopilotConfig.suggestions.map((promptText, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendChatMessage(promptText)}
                  className="text-left text-xs px-3.5 py-1.5 rounded-xl bg-black/40 hover:bg-[#F5C542]/15 border border-[#594522]/50 hover:border-[#F5C542]/70 text-[#C8BDA6] hover:text-[#F4E9CF] transition-all cursor-pointer shadow-sm"
                >
                  {promptText}
                </button>
              ))}
            </div>
          </div>

          {/* Multi-Turn Chat Conversation Stream */}
          <div className="rounded-3xl p-5 sm:p-6 bg-[#211C12]/95 border border-[#F5C542]/30 shadow-2xl min-h-[480px] max-h-[680px] overflow-y-auto space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#F5C542] to-[#d4a017] text-[#141009] flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(245,197,66,0.3)] mt-1">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-3xl rounded-3xl p-5 space-y-3 shadow-xl ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#382D19] to-[#2A2317] border border-[#F5C542]/40 text-[#F4E9CF]'
                      : 'bg-[#18140D]/90 border border-[#F5C542]/25 text-[#F4E9CF]'
                  }`}
                >
                  {/* Message Meta Info */}
                  <div className="flex items-center justify-between text-[10.5px] font-mono border-b border-[#F5C542]/15 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#F5C542]">
                        {msg.sender === 'user' ? user?.full_name || 'You' : msg.modelUsed || 'MSGI Central LLM'}
                      </span>
                      {msg.sender === 'assistant' && (
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          Grounding Verified
                        </span>
                      )}
                    </div>
                    <span className="text-[#A69A7D]">{msg.timestamp}</span>
                  </div>

                  {/* Chain of Thought / Thinking Process Accordion */}
                  {msg.thinkingProcess && msg.thinkingProcess.length > 0 && (
                    <div className="rounded-2xl border border-[#F5C542]/20 bg-black/40 overflow-hidden">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedThinking((prev) => ({
                            ...prev,
                            [msg.id]: !prev[msg.id],
                          }))
                        }
                        className="w-full flex items-center justify-between px-3.5 py-2 text-left text-xs font-mono text-[#F5C542] hover:bg-white/[0.03] transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5 font-bold">
                          <Zap className="w-3.5 h-3.5 text-[#F5C542]" />
                          Chain-of-Thought Reasoning ({msg.thinkingProcess.length} steps)
                        </span>
                        {expandedThinking[msg.id] ? (
                          <ChevronDown className="w-4 h-4 text-[#A69A7D]" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[#A69A7D]" />
                        )}
                      </button>

                      {expandedThinking[msg.id] && (
                        <div className="p-3.5 border-t border-[#F5C542]/15 space-y-1.5 font-mono text-[11px] text-[#C8BDA6] bg-black/60">
                          {msg.thinkingProcess.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <span className="text-[#F5C542] font-bold">›</span>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Formatted Content */}
                  <div className="space-y-2">
                    {renderFormattedContent(msg.content, msg.id)}
                  </div>

                  {/* Citations Footer */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="pt-2 border-t border-[#F5C542]/15 space-y-1.5">
                      <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold flex items-center gap-1">
                        <FileCheck className="w-3 h-3 text-[#F5C542]" /> Verified Institutional Grounding Sources:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.citations.map((cite, i) => (
                          <span
                            key={i}
                            className="text-[9.5px] font-mono px-2 py-0.5 rounded-lg bg-black/50 text-[#F5C542] border border-[#F5C542]/30 flex items-center gap-1"
                          >
                            <span className="font-semibold">{cite.title}</span>
                            <span className="text-[#A69A7D]">({cite.ref})</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Suggested Followups */}
                  {msg.suggestedFollowups && msg.suggestedFollowups.length > 0 && (
                    <div className="pt-2 border-t border-[#F5C542]/15 space-y-1.5">
                      <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">
                        Suggested Follow-Up Queries:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedFollowups.map((followup, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSendChatMessage(followup)}
                            className="text-[10.5px] px-2.5 py-1 rounded-xl bg-[#F5C542]/10 hover:bg-[#F5C542]/20 border border-[#F5C542]/30 text-[#F4E9CF] hover:text-[#F5C542] transition-colors cursor-pointer text-left"
                          >
                            → {followup}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-black/50 border border-[#F5C542]/50 text-[#F5C542] flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isChatLoading && (
              <div className="flex items-center gap-3 text-xs font-mono text-[#F5C542] p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 animate-pulse">
                <Clock className="w-4 h-4 animate-spin text-[#F5C542]" />
                <span>
                  Querying {selectedModel} foundational engine • Grounding against MSEC institutional databases...
                </span>
              </div>
            )}
          </div>

          {/* Chat Input Console */}
          <div className="p-3.5 rounded-2xl bg-[#211C12]/95 border border-[#F5C542]/35 shadow-xl flex items-center gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendChatMessage();
                }
              }}
              placeholder={`Ask ${selectedModel} anything about MSEC regulations, Tokyo careers, or alumni matching...`}
              className="flex-1 bg-black/40 border border-[#594522]/50 rounded-xl px-4 py-3 text-xs text-[#F4E9CF] placeholder-[#786b52] focus:outline-none focus:border-[#F5C542] transition-colors"
            />
            <button
              onClick={() => handleSendChatMessage()}
              disabled={isChatLoading || !chatInput.trim()}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#e6b633] to-[#d4a017] text-[#141009] font-bold text-xs disabled:opacity-40 transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:brightness-110 shrink-0"
            >
              {isChatLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Send Prompt</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: AUTONOMOUS 12-AGENT WORKFLOW DAG EXECUTION */}
      {activeTab === 'swarm-workflow' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Three Personalised Copilot Switcher Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(Object.keys(COPILOT_MODES) as CopilotRoleKey[]).map((key) => {
              const cfg = COPILOT_MODES[key];
              const Icon = cfg.icon;
              const isSelected = selectedCopilot === key;
              return (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedCopilot(key);
                    setGoal(COPILOT_MODES[key].defaultGoal);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#F5C542]/15 border-[#F5C542] shadow-lg shadow-[#F5C542]/10 ring-1 ring-[#F5C542]/30'
                      : 'bg-[#211C12]/80 border-[#594522]/40 hover:border-[#F5C542]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9.5px] uppercase font-mono font-bold px-2 py-0.5 rounded-full border border-[#F5C542]/40 text-[#F5C542] bg-[#F5C542]/10">
                      {cfg.badge}
                    </span>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#F5C542]' : 'text-[#A69A7D]'}`} />
                  </div>
                  <h3 className="text-xs font-bold text-[#F4E9CF]">{cfg.title}</h3>
                  <p className="text-[11px] text-[#A69A7D] mt-1 leading-snug">{cfg.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Goal Formulation Console */}
          <div className="rounded-3xl p-6 bg-[#211C12]/95 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-3.5">
              <div className="flex items-center gap-2.5">
                <Cpu className="w-5 h-5 text-[#F5C542]" />
                <div>
                  <h3 className="text-sm font-bold text-[#F4E9CF]">{activeCopilotConfig.title}</h3>
                  <p className="text-[10px] text-[#A69A7D]">Persona Context: {activeCopilotConfig.personaName} • Least-Privilege Execution</p>
                </div>
              </div>
              <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                12 Agents Ready
              </span>
            </div>

            <div className="space-y-2.5 pt-1">
              <label className="text-xs font-semibold text-[#F5C542]">Autonomous Swarm Mission Objective</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder={`e.g. ${activeCopilotConfig.defaultGoal}`}
                  className="flex-1 bg-black/40 border border-[#594522]/50 rounded-xl px-4 py-3 text-xs text-[#F4E9CF] placeholder-[#786b52] focus:outline-none focus:border-[#F5C542]"
                />
                <button
                  onClick={handleRunWorkflow}
                  disabled={isLoading || !goal.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-[#F5C542] via-[#e6b633] to-[#d4a017] text-[#141009] font-bold rounded-xl text-xs disabled:opacity-50 transition-all flex items-center justify-center gap-2 shrink-0 shadow-lg cursor-pointer hover:brightness-110"
                >
                  {isLoading ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  Dispatch Multi-Agent Swarm
                </button>
              </div>
            </div>
          </div>

          {/* Workflow Execution DAG Inspector */}
          {workflow && (
            <div className="rounded-3xl p-6 bg-[#211C12]/95 border border-[#F5C542]/30 shadow-2xl space-y-5 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F5C542]/15 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5C542]">
                    Workflow Execution ID: {workflow.workflow_id}
                  </span>
                  <h3 className="text-base font-bold text-[#F4E9CF] mt-0.5">{goal}</h3>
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
                <div className="text-xs font-bold uppercase text-[#A69A7D] tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#F5C542]" />
                  Multi-Agent DAG Execution Graph
                </div>
                <div className="flex items-center gap-2 overflow-x-auto py-2">
                  {workflow.plan.map((st, idx) => (
                    <React.Fragment key={idx}>
                      <button
                        onClick={() => setActiveStepTab(idx)}
                        className={`p-3 rounded-xl border text-xs text-left transition-all shrink-0 min-w-[170px] ${
                          activeStepTab === idx
                            ? 'bg-[#F5C542]/20 border-[#F5C542] shadow-md ring-1 ring-[#F5C542]/40'
                            : 'bg-black/35 border-[#594522]/30 hover:border-[#F5C542]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] text-[#A69A7D] mb-1">
                          <span>Step {idx + 1}</span>
                          <span className="capitalize font-semibold text-[#F5C542]">{st.status}</span>
                        </div>
                        <div className="font-bold text-[#F4E9CF] truncate">{st.agent_name.replace('_', ' ')}</div>
                        <div className="text-[10px] text-[#A69A7D] truncate mt-0.5">{st.tool || 'Autonomous Reasoning'}</div>
                      </button>
                      {idx < workflow.plan.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#594522] shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Human in the loop action block */}
              {workflow.requires_approval && workflow.status === 'awaiting_approval' && (
                <div className="p-5 rounded-2xl border border-amber-400/40 bg-amber-400/[0.08] backdrop-blur-md space-y-3">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                    <ShieldAlert className="w-4 h-4 text-amber-400" /> Human-in-the-Loop Governance Gate Active
                  </div>
                  <p className="text-xs text-[#F4E9CF] leading-relaxed">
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
                      className="px-4 py-2 rounded-xl bg-black/40 text-rose-300 hover:text-rose-200 border border-rose-500/30 text-xs font-semibold transition-all"
                    >
                      Reject Plan
                    </button>
                  </div>
                </div>
              )}

              {/* Active Step Details */}
              {workflow.plan[activeStepTab] && (
                <div className="rounded-2xl p-5 bg-black/45 border border-[#F5C542]/20 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-[#A69A7D] border-b border-[#F5C542]/15 pb-2">
                    <span className="flex items-center gap-2 text-[#F4E9CF] font-bold">
                      <Terminal className="w-4 h-4 text-[#F5C542]" />
                      Agent Execution Log: {workflow.plan[activeStepTab].agent_name}
                    </span>
                    <span className="text-[10px] text-emerald-400">Tool: {workflow.plan[activeStepTab].tool || 'Internal Reasoning'}</span>
                  </div>
                  <div className="space-y-2 text-[#C8BDA6]">
                    <div>
                      <span className="text-[#A69A7D]">Task Description:</span>
                      <p className="text-[#F4E9CF] font-sans mt-1 leading-relaxed bg-black/50 p-3 rounded-xl border border-[#594522]/30">
                        {workflow.plan[activeStepTab].description}
                      </p>
                    </div>
                    {workflow.plan[activeStepTab].output_data && (
                      <div>
                        <span className="text-[#A69A7D]">Tool Result Data:</span>
                        <pre className="bg-black/60 p-3 rounded-xl overflow-x-auto text-[11px] text-[#F5C542] mt-1 border border-[#594522]/30">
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
              <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#F5C542]" />
                12 Autonomous Specialized Agents (Active Fleet)
              </h3>
              <span className="text-xs text-[#A69A7D]">Strict Least-Privilege Tool Execution</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {roster.map((ag) => (
                <div key={ag.name} className="rounded-2xl p-4 bg-[#211C12]/90 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-[#F4E9CF]">{ag.name.replace('_', ' ')}</h4>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50"></span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D] mt-1.5 leading-relaxed">{ag.description}</p>
                  </div>

                  <div className="pt-2 border-t border-[#594522]/30 space-y-1.5 mt-3">
                    <span className="text-[10px] text-[#A69A7D] uppercase font-semibold">Allowlisted Tools:</span>
                    <div className="flex flex-wrap gap-1">
                      {ag.tools.map((t: string, i: number) => (
                        <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-black/40 text-[#F5C542] border border-[#F5C542]/20">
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
      )}
    </div>
  );
};
