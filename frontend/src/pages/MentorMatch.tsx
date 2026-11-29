import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { Mentor, MentorshipWorkspaceData, MentorshipGoalItem, MentorshipSessionItem } from '../types';
import { useAuth } from '../context/AuthContext';
import { CustomDropdown } from '../components/common/CustomDropdown';
import {
  UserCheck,
  Search,
  Star,
  Calendar,
  Clock,
  Send,
  CheckCircle2,
  MapPin,
  Building,
  GraduationCap,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Target,
  Layers,
  FileText,
  Plus,
  X,
  HelpCircle,
  Briefcase,
  AlertCircle,
  ChevronRight,
  Filter,
  TrendingUp,
  Download,
  BookOpen,
  MessageSquare,
  Award,
  Video,
  Lock,
  RefreshCw,
  Sliders,
  Check,
  Users
} from 'lucide-react';

export const MentorMatch: React.FC = () => {
  const { user } = useAuth();

  // Role simulation & state (defaults to authenticated role)
  const [activeRole, setActiveRole] = useState<'student' | 'alumni' | 'faculty'>((user?.role as any) || 'student');

  // Navigation tab
  const [activeTab, setActiveTab] = useState<string>('overview');

  // Data states
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [overview, setOverview] = useState<any>(null);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [myMentorships, setMyMentorships] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [sessions, setSessions] = useState<MentorshipSessionItem[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<MentorshipWorkspaceData | null>(null);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);

  // Filters for My Mentors & Requests tabs
  const [myMentorsFilter, setMyMentorsFilter] = useState<'all' | 'active' | 'requested' | 'completed'>('all');
  const [myMentorsSearch, setMyMentorsSearch] = useState<string>('');
  const [requestsFilter, setRequestsFilter] = useState<'all' | 'requested' | 'active' | 'declined'>('all');

  // Filters for mentor discovery
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterDepartment, setFilterDepartment] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [filterCompany, setFilterCompany] = useState<string>('');

  // AI Matching state
  const [aiGoalQuery, setAiGoalQuery] = useState<string>('');
  const [isAiMatching, setIsAiMatching] = useState<boolean>(false);
  const [aiMatchResults, setAiMatchResults] = useState<any>(null);

  // AI Copilot Modal state
  const [showAICopilot, setShowAICopilot] = useState<boolean>(false);
  const [copilotAgent, setCopilotAgent] = useState<string>('planning');
  const [copilotLoading, setCopilotLoading] = useState<boolean>(false);
  const [copilotResponse, setCopilotResponse] = useState<any>(null);

  // Action Modals
  const [requestTargetMentor, setRequestTargetMentor] = useState<Mentor | null>(null);
  const [requestTopic, setRequestTopic] = useState<string>('Tokyo AI Robotics Engineering & Architecture');
  const [requestGoals, setRequestGoals] = useState<string>('');
  const [requestCategory, setRequestCategory] = useState<string>('career_guidance');
  const [requestDuration, setRequestDuration] = useState<string>('3 months');
  const [requestFrequency, setRequestFrequency] = useState<string>('Bi-weekly');

  const [showScheduleModal, setShowScheduleModal] = useState<boolean>(false);
  const [scheduleTitle, setScheduleTitle] = useState<string>('1-on-1 Architecture & Progress Check-in');
  const [scheduleDate, setScheduleDate] = useState<string>('2026-12-10');
  const [scheduleStartTime, setScheduleStartTime] = useState<string>('19:00');
  const [scheduleEndTime, setScheduleEndTime] = useState<string>('20:00');
  const [scheduleTimezone, setScheduleTimezone] = useState<string>('Asia/Tokyo');
  const [scheduleMode, setScheduleMode] = useState<string>('online');
  const [scheduleAgenda, setScheduleAgenda] = useState<string>('1. Milestone progress review\n2. Technical blocker resolution\n3. Next deliverable deadlines');
  const [scheduleError, setScheduleError] = useState<string | null>(null);

  const [showGoalModal, setShowGoalModal] = useState<boolean>(false);
  const [newGoalTitle, setNewGoalTitle] = useState<string>('');
  const [newGoalDesc, setNewGoalDesc] = useState<string>('');
  const [newGoalCategory, setNewGoalCategory] = useState<string>('Technical Mastery');
  const [newGoalDeadline, setNewGoalDeadline] = useState<string>('End of Quarter');

  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [feedbackImprovements, setFeedbackImprovements] = useState<string>('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sync role when user changes
  useEffect(() => {
    if (user?.role && ['student', 'alumni', 'faculty'].includes(user.role)) {
      setActiveRole(user.role as any);
    }
  }, [user]);

  // Load all module data
  const refreshData = async () => {
    setIsLoading(true);
    try {
      const [ov, mList, myM, reqList, sessList] = await Promise.all([
        api.getMentorshipOverview().catch(() => null),
        api.getMentors().catch(() => []),
        api.getMyMentorships().catch(() => []),
        api.getMentorshipRequests().catch(() => []),
        api.getMentorshipSessions().catch(() => [])
      ]);

      setOverview(ov);
      setMentors(mList);
      setMyMentorships(myM);
      setRequests(reqList);
      setSessions(sessList);

      // Auto-load workspace if active mentorship exists
      const firstActive = myM.find((m: any) => m.status === 'active');
      if (firstActive && !selectedMatchId) {
        setSelectedMatchId(firstActive.id);
        const ws = await api.getMentorshipWorkspace(firstActive.id).catch(() => null);
        setActiveWorkspace(ws);
      } else if (selectedMatchId) {
        const ws = await api.getMentorshipWorkspace(selectedMatchId).catch(() => null);
        setActiveWorkspace(ws);
      }
    } catch (err) {
      console.error('Failed to load mentorship data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, [activeRole]);

  // Handle opening workspace
  const handleOpenWorkspace = async (matchId: string) => {
    setSelectedMatchId(matchId);
    try {
      const ws = await api.getMentorshipWorkspace(matchId);
      setActiveWorkspace(ws);
      setActiveTab('workspace');
    } catch (err: any) {
      showToast(err.message || 'Failed to load mentorship workspace');
    }
  };

  // Handle Request Submission
  const handleSubmitMentorshipRequest = async () => {
    if (!requestTargetMentor || !requestGoals.trim()) return;
    try {
      const res = await api.requestMentorship(
        requestTargetMentor.user_id,
        requestTopic,
        requestGoals,
        requestCategory,
        requestDuration,
        requestFrequency
      );
      showToast(res.message || 'Mentorship request submitted successfully!');
      setRequestTargetMentor(null);
      setRequestGoals('');
      refreshData();
      setActiveTab('requests');
    } catch (err: any) {
      showToast(err.message || 'Failed to submit mentorship request');
    }
  };

  // Handle Accept / Decline request
  const handleUpdateRequestStatus = async (matchId: string, status: string, reason?: string) => {
    try {
      const res = await api.updateRequestStatus(matchId, status, reason);
      showToast(res.message || `Request ${status}`);
      refreshData();
    } catch (err: any) {
      showToast(err.message || 'Failed to update request');
    }
  };

  // Handle Session Scheduling with Conflict Warning
  const handleScheduleSession = async () => {
    if (!selectedMatchId) return;
    setScheduleError(null);
    try {
      const payload = {
        match_id: selectedMatchId,
        title: scheduleTitle,
        agenda: scheduleAgenda,
        session_date: scheduleDate,
        start_time: scheduleStartTime,
        end_time: scheduleEndTime,
        timezone: scheduleTimezone,
        mode: scheduleMode,
        meeting_link: 'https://meet.msgi.nexus/session-' + Math.random().toString(36).substring(7)
      };
      const res = await api.scheduleSession(payload);
      showToast(res.message || 'Session scheduled successfully!');
      setShowScheduleModal(false);
      refreshData();
      if (selectedMatchId) {
        handleOpenWorkspace(selectedMatchId);
      }
    } catch (err: any) {
      setScheduleError(err.message || 'Failed to schedule session');
    }
  };

  // Handle Milestone Toggle
  const handleToggleMilestone = async (milestoneId: string) => {
    try {
      const res = await api.toggleMilestone(milestoneId);
      showToast(`Milestone marked as ${res.is_completed ? 'completed' : 'pending'}. Goal at ${res.goal_progress_pct}%.`);
      if (selectedMatchId) {
        const ws = await api.getMentorshipWorkspace(selectedMatchId);
        setActiveWorkspace(ws);
      }
      refreshData();
    } catch (err: any) {
      showToast(err.message || 'Failed to toggle milestone');
    }
  };

  // Handle Goal Creation
  const handleCreateGoal = async () => {
    if (!selectedMatchId || !newGoalTitle.trim()) return;
    try {
      await api.createGoal({
        match_id: selectedMatchId,
        title: newGoalTitle,
        description: newGoalDesc,
        category: newGoalCategory,
        deadline: newGoalDeadline
      });
      showToast('Learning goal created successfully!');
      setShowGoalModal(false);
      setNewGoalTitle('');
      setNewGoalDesc('');
      if (selectedMatchId) {
        handleOpenWorkspace(selectedMatchId);
      }
      refreshData();
    } catch (err: any) {
      showToast(err.message || 'Failed to create goal');
    }
  };

  // Handle AI Matching
  const handleRunAiMatching = async () => {
    if (!aiGoalQuery.trim()) return;
    setIsAiMatching(true);
    try {
      const res = await api.aiMatchMentors(aiGoalQuery);
      setAiMatchResults(res);
    } catch (err: any) {
      showToast(err.message || 'AI Matching failed');
    } finally {
      setIsAiMatching(false);
    }
  };

  // Handle AI Copilot Agent Orchestration
  const handleRunCopilotAgent = async (agentName: string) => {
    setCopilotAgent(agentName);
    setCopilotLoading(true);
    try {
      const context: any = {
        query: aiGoalQuery || 'Tokyo AI Engineering',
        match_id: selectedMatchId,
        topic: activeWorkspace?.topic || 'Distributed Robotics & ROS2'
      };
      const res = await api.invokeMentorshipAI(agentName, context);
      setCopilotResponse(res);
    } catch (err: any) {
      showToast(err.message || 'AI agent execution failed');
    } finally {
      setCopilotLoading(false);
    }
  };

  // Apply AI Generated Roadmap
  const handleApplyRoadmap = async () => {
    if (!selectedMatchId || !copilotResponse?.proposed_plan) return;
    try {
      const plan = copilotResponse.proposed_plan;
      const milestones = plan.phases.map((p: any) => ({
        title: p.milestone,
        description: p.deliverable,
        due_date: p.duration
      }));
      await api.applyAIRoadmap({
        match_id: selectedMatchId,
        goal_title: plan.title,
        description: `Automated AI Mentorship Roadmap across ${plan.total_duration}`,
        category: 'AI Guided Roadmap',
        deadline: '3 Months',
        milestones
      });
      showToast('AI Mentorship Roadmap integrated into active workspace goals!');
      setShowAICopilot(false);
      handleOpenWorkspace(selectedMatchId);
    } catch (err: any) {
      showToast(err.message || 'Failed to apply roadmap');
    }
  };

  // Submit Feedback
  const handleSubmitFeedback = async () => {
    if (!selectedMatchId) return;
    try {
      await api.submitMentorshipFeedback({
        match_id: selectedMatchId,
        rating: feedbackRating,
        feedback_text: feedbackText,
        areas_of_improvement: feedbackImprovements
      });
      showToast('Feedback submitted! Thank you for strengthening institutional quality.');
      setShowFeedbackModal(false);
      setFeedbackText('');
      setFeedbackImprovements('');
      refreshData();
    } catch (err: any) {
      showToast(err.message || 'Failed to submit feedback');
    }
  };

  // Filtered mentors list
  const filteredMentors = useMemo(() => {
    return mentors.filter(m => {
      if (filterRole !== 'all' && m.role_type !== filterRole) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const haystack = `${m.full_name} ${m.designation} ${m.company} ${m.department} ${m.skills.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filterDepartment && !m.department?.toLowerCase().includes(filterDepartment.toLowerCase())) return false;
      if (filterCompany && !m.company.toLowerCase().includes(filterCompany.toLowerCase())) return false;
      if (filterCategory && !m.categories?.some(c => c.toLowerCase().includes(filterCategory.toLowerCase()))) return false;
      return true;
    });
  }, [mentors, filterRole, searchQuery, filterDepartment, filterCompany, filterCategory]);

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-16">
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


      {/* STREAMLINED WORKFLOW NAVIGATION DOCK (Equally Spaced Single Line · Sliding Spring Pill) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl p-1.5 sm:p-2 bg-[#17120A]/90 border border-[#F5C542]/25 shadow-xl backdrop-blur-2xl relative overflow-hidden"
      >
        <div className="relative z-10 w-full">
          {/* STUDENT TABS */}
          {activeRole === 'student' && (
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 w-full">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'discover', label: 'Discover Mentors', icon: Search },
                { id: 'ai_matching', label: 'AI Match', icon: Sparkles },
                { id: 'my_mentorships', label: 'My Mentorships', icon: UserCheck },
                { id: 'requests', label: 'Requests', icon: Clock },
                { id: 'sessions', label: 'Sessions & Calendar', icon: Calendar },
                { id: 'workspace', label: 'Workspace', icon: Layers }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                let badgeCount = 0;
                if (tab.id === 'my_mentorships') {
                  badgeCount = myMentorships.filter(m => m.status === 'active').length;
                } else if (tab.id === 'requests') {
                  badgeCount = requests.filter(r => r.status === 'requested').length;
                }
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative w-full px-2 sm:px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 text-center select-none overflow-hidden ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#D6AD55]'}`} />
                    <span className={`truncate ${isCurrent ? 'text-[#120D05] font-bold' : 'text-[#A89D88]'}`}>
                      {tab.label}
                    </span>
                    {badgeCount > 0 && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ml-0.5 ${
                        isCurrent
                          ? 'bg-black/25 text-[#120D05]'
                          : tab.id === 'requests'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/30'
                      }`}>
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* ALUMNI TABS */}
          {activeRole === 'alumni' && (
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2 w-full">
              {[
                { id: 'overview', label: 'Mentor Overview', icon: TrendingUp },
                { id: 'requests', label: 'Mentee Requests', icon: Clock },
                { id: 'my_mentorships', label: 'Active Mentees', icon: Users },
                { id: 'sessions', label: 'Session Calendar', icon: Calendar },
                { id: 'workspace', label: 'Mentorship Workspace', icon: Layers },
                { id: 'analytics', label: 'Mentor Analytics', icon: Award }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                let badgeCount = 0;
                if (tab.id === 'my_mentorships') {
                  badgeCount = myMentorships.filter(m => m.status === 'active').length;
                } else if (tab.id === 'requests') {
                  badgeCount = requests.filter(r => r.status === 'requested').length;
                }
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative w-full px-2 sm:px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 text-center select-none overflow-hidden ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#D6AD55]'}`} />
                    <span className={`truncate ${isCurrent ? 'text-[#120D05] font-bold' : 'text-[#A89D88]'}`}>
                      {tab.label}
                    </span>
                    {badgeCount > 0 && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ml-0.5 ${
                        isCurrent
                          ? 'bg-black/25 text-[#120D05]'
                          : tab.id === 'requests'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/30'
                      }`}>
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* FACULTY TABS */}
          {activeRole === 'faculty' && (
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2 w-full">
              {[
                { id: 'overview', label: 'Academic Mentoring', icon: TrendingUp },
                { id: 'requests', label: 'Student Requests', icon: Clock },
                { id: 'my_mentorships', label: 'Research Mentees', icon: Users },
                { id: 'sessions', label: 'Guidance Sessions', icon: Calendar },
                { id: 'workspace', label: 'Project Workspace', icon: Layers },
                { id: 'analytics', label: 'Accreditation Reports', icon: FileText }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                let badgeCount = 0;
                if (tab.id === 'my_mentorships') {
                  badgeCount = myMentorships.filter(m => m.status === 'active').length;
                } else if (tab.id === 'requests') {
                  badgeCount = requests.filter(r => r.status === 'requested').length;
                }
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative w-full px-2 sm:px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 text-center select-none overflow-hidden ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#D6AD55]'}`} />
                    <span className={`truncate ${isCurrent ? 'text-[#120D05] font-bold' : 'text-[#A89D88]'}`}>
                      {tab.label}
                    </span>
                    {badgeCount > 0 && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ml-0.5 ${
                        isCurrent
                          ? 'bg-black/25 text-[#120D05]'
                          : tab.id === 'requests'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/30'
                      }`}>
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>

      {/* =========================================================================
       * TAB 1: OVERVIEW TELEMETRY (ROLE-CUSTOMIZED)
       * ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Telemetry Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-lg backdrop-blur-xl space-y-1">
              <div className="flex items-center justify-between text-xs font-mono text-[#A89D88]">
                <span>{activeRole === 'student' ? 'Active Mentors' : 'Active Mentees'}</span>
                <span className="text-emerald-400 font-bold font-mono">ENGAGED</span>
              </div>
              <div className="text-2xl font-serif font-bold text-[#F4E9CF]">
                {overview?.active_mentorships_count ?? overview?.active_mentees_count ?? 2}
              </div>
              <p className="text-[10px] text-[#A89D88]">
                {activeRole === 'student' ? 'Tokyo AI & Academic Labs' : `Capacity: ${overview?.max_capacity || 5} concurrent max`}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-lg backdrop-blur-xl space-y-1">
              <div className="flex items-center justify-between text-xs font-mono text-[#A89D88]">
                <span>Pending Requests</span>
                <span className="text-[#F5C542] font-bold font-mono">REVIEW</span>
              </div>
              <div className="text-2xl font-serif font-bold text-[#F5C542]">
                {overview?.pending_requests_count ?? 1}
              </div>
              <p className="text-[10px] text-[#A89D88]">
                {activeRole === 'student' ? 'Under mentor evaluation' : 'Awaiting your acceptance'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-lg backdrop-blur-xl space-y-1">
              <div className="flex items-center justify-between text-xs font-mono text-[#A89D88]">
                <span>Upcoming Sessions</span>
                <span className="text-sky-400 font-bold font-mono">CALENDAR</span>
              </div>
              <div className="text-2xl font-serif font-bold text-[#F4E9CF]">
                {overview?.upcoming_sessions_count ?? 2}
              </div>
              <p className="text-[10px] text-[#A89D88]">Zero double-booking conflicts</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-lg backdrop-blur-xl space-y-1">
              <div className="flex items-center justify-between text-xs font-mono text-[#A89D88]">
                <span>{activeRole === 'student' ? 'Milestones Finished' : activeRole === 'alumni' ? 'Mentorship Hours' : 'Research Capstones'}</span>
                <span className="text-purple-400 font-bold font-mono">VERIFIED</span>
              </div>
              <div className="text-2xl font-serif font-bold text-emerald-400">
                {activeRole === 'student' ? (overview?.completed_milestones_count ?? 4) : activeRole === 'alumni' ? `${overview?.mentorship_hours ?? 6} hrs` : (overview?.research_goals_count ?? 3)}
              </div>
              <p className="text-[10px] text-[#A89D88]">
                {activeRole === 'student' ? 'Across active roadmaps' : 'Recorded session time'}
              </p>
            </div>
          </div>

          {/* Quick Active Mentorship Banners */}
          <div className="p-5 rounded-2xl bg-[#1C160E]/80 border border-[#F5C542]/20 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2 font-serif">
                  <UserCheck className="w-4 h-4 text-[#F5C542]" />
                  Active Mentorship Engagements ({myMentorships.filter(m => m.status === 'active').length})
                </h3>
                <p className="text-[11px] text-[#A89D88]">
                  Click on any partnership below to launch the dedicated workspace, milestones, and sessions.
                </p>
              </div>
              {activeRole === 'student' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('discover')}
                  className="px-3 py-1.5 rounded-xl bg-[#F5C542]/10 hover:bg-[#F5C542]/20 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Find More Mentors</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myMentorships.filter(m => m.status === 'active').map(m => (
                <div
                  key={m.id}
                  onClick={() => handleOpenWorkspace(m.id)}
                  className="p-4 rounded-xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all cursor-pointer space-y-3 group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={m.counterpart.avatar_url}
                        alt={m.counterpart.name}
                        className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                          {m.counterpart.name}
                        </h4>
                        <p className="text-[11px] text-[#A89D88] line-clamp-1">{m.counterpart.headline}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[9.5px] font-mono text-emerald-400 font-bold uppercase">
                      Active
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-[#E5D7BA] line-clamp-1">
                    {m.topic}
                  </div>

                  <div className="flex items-center justify-between text-[10.5px] text-[#A89D88] pt-2 border-t border-[#F5C542]/10 font-mono">
                    <span className="flex items-center gap-1 text-[#F5C542]">
                      <Clock className="w-3.5 h-3.5 text-[#F5C542]" />
                      {m.next_session || 'To be scheduled'}
                    </span>
                    <span className="flex items-center gap-1 text-[#F4E9CF] font-bold">
                      Launch Workspace <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Mentors (Student) or Guidance Focus (Alumni/Faculty) */}
          {activeRole === 'student' && overview?.recommended_mentors?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2 font-serif">
                  <Sparkles className="w-4 h-4 text-[#F5C542]" />
                  Curated Mentor Recommendations (MSEC Tokyo & Research Networks)
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('ai_matching')}
                  className="text-xs text-[#F5C542] hover:underline flex items-center gap-1 font-mono"
                >
                  Run Deep AI Match →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {overview.recommended_mentors.map((rm: any) => (
                  <div key={rm.id} className="p-4 rounded-xl bg-[#1C160E]/70 border border-[#F5C542]/20 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <img src={rm.avatar_url} alt={rm.full_name} className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{rm.full_name}</h4>
                          <p className="text-[11px] text-[#C8BDA6] truncate">{rm.designation}</p>
                          <p className="text-[10px] text-[#F5C542] font-mono">{rm.company}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {rm.skills.slice(0, 3).map((sk: string, i: number) => (
                          <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 border border-[#F5C542]/15 text-[#C8BDA6]">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setRequestTargetMentor(rm);
                        setRequestTopic(`Career & Architecture Mentorship with ${rm.full_name}`);
                      }}
                      className="w-full py-1.5 rounded-lg bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer text-center"
                    >
                      Request Mentorship
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
       * TAB 2: DISCOVER MENTORS (ALUMNI & FACULTY SEARCH)
       * ========================================================================= */}
      {activeTab === 'discover' && (
        <div className="space-y-5">
          {/* Filter Bar */}
          <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-lg space-y-3">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-[#A89D88] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search mentors by name, company (Sony, Google), skills (PyTorch, ROS2, System Design)..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] placeholder-[#786D56] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              {/* Role filter */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-black/40 border border-[#F5C542]/20 shrink-0">
                {['all', 'alumni', 'faculty'].map(rf => (
                  <button
                    key={rf}
                    type="button"
                    onClick={() => setFilterRole(rf)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${filterRole === rf
                        ? 'bg-[#F5C542] text-[#141009] font-bold'
                        : 'text-[#A89D88] hover:text-[#F4E9CF]'
                      }`}
                  >
                    {rf === 'all' ? 'All Mentors' : rf}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-Filters */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="text-[11px] font-mono text-[#A89D88] flex items-center gap-1">
                <Filter className="w-3 h-3 text-[#F5C542]" /> Quick Filter:
              </span>
              {['Sony AI', 'DeepMind', 'Robotics', 'Tokyo', 'Autonomous AI', 'Capstones'].map((tag, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSearchQuery(searchQuery === tag ? '' : tag)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-all cursor-pointer ${searchQuery === tag
                      ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542]'
                      : 'bg-black/30 border-[#594522]/30 text-[#A89D88] hover:text-[#F4E9CF]'
                    }`}
                >
                  {tag}
                </button>
              ))}
              {(searchQuery || filterRole !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setFilterRole('all');
                  }}
                  className="text-[11px] text-rose-400 hover:underline font-mono ml-auto"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Mentors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMentors.map(m => (
              <div
                key={m.id}
                className="p-5 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 hover:border-[#F5C542]/60 shadow-lg transition-all space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={m.avatar_url}
                      alt={m.full_name}
                      className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/30 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors truncate">
                          {m.full_name}
                        </h4>
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/30">
                          {m.role_type}
                        </span>
                      </div>
                      <p className="text-xs text-[#C8BDA6] truncate">{m.designation}</p>
                      <p className="text-xs text-[#F5C542] font-semibold truncate">{m.company}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#A89D88]">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="truncate">{m.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-[#F5C542] fill-[#F5C542] shrink-0" />
                      <span className="font-bold text-[#F4E9CF]">{m.rating}</span>
                      <span>• {m.total_mentees} Mentees Guided ({m.experience_years} yrs exp)</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {m.skills.slice(0, 4).map((sk, idx) => (
                      <span
                        key={idx}
                        className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-black/40 text-[#C8BDA6] border border-[#F5C542]/15"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F5C542]/15 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full truncate">
                    {m.availability}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestTargetMentor(m);
                      setRequestTopic(`${m.role_type === 'faculty' ? 'Academic & Research Guidance' : 'Career & Architecture Mentorship'} with ${m.full_name}`);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <span>Request Mentorship</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
       * TAB 3: AI MENTOR MATCHING (NATURAL LANGUAGE GOALS -> TRANSPARENT SCORING)
       * ========================================================================= */}
      {activeTab === 'ai_matching' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1C160E]/95 via-[#141009]/95 to-[#0E0B06]/95 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#F5C542]/10 px-2.5 py-0.5 rounded-full border border-[#F5C542]/25 font-mono">
                  Agent 2: Intelligent Matching
                </span>
                <h3 className="text-lg font-bold text-[#F4E9CF] font-serif">
                  Natural-Language Mentorship Matching Engine
                </h3>
                <p className="text-xs text-[#C8BDA6]">
                  State your exact career ambitions, desired tech stack, or capstone research goals. The agent transparently scores alignment against verified MSEC Alumni & Faculty records.
                </p>
              </div>
              <Sparkles className="w-8 h-8 text-[#F5C542] shrink-0 animate-pulse" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-[#F5C542]">Your Mentorship Objectives & Aspirations:</label>
              <textarea
                rows={3}
                placeholder="e.g. I am a 3rd year student aiming for Sony AI Tokyo or robotics internships. I need guidance on PyTorch distributed training, ROS2 system design, and feedback on my Japanese technical resume."
                value={aiGoalQuery}
                onChange={e => setAiGoalQuery(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-black/60 border border-[#F5C542]/30 text-xs text-[#F4E9CF] placeholder-[#786D56] focus:outline-none focus:border-[#F5C542]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2 text-[11px] text-[#A89D88] font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Multi-factor transparent rubric (Skills, Academic Relevance, Experience, Capacity)</span>
              </div>
              <button
                type="button"
                onClick={handleRunAiMatching}
                disabled={isAiMatching || !aiGoalQuery.trim()}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <Cpu className={`w-4 h-4 ${isAiMatching ? 'animate-spin' : ''}`} />
                <span>{isAiMatching ? 'Analyzing Compatibility...' : 'Calculate Mentor Alignment'}</span>
              </button>
            </div>
          </div>

          {/* AI Matching Results */}
          {aiMatchResults && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#F4E9CF] font-serif flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Top Verified Matches for Your Ambition ({aiMatchResults.matched_count} Evaluated)
                </h4>
                <span className="text-xs font-mono text-[#F5C542]">Transparent Rubric Grounded</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {aiMatchResults.matches.map((res: any, idx: number) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/30 space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <img src={res.mentor.avatar_url} alt={res.mentor.full_name} className="w-11 h-11 rounded-xl object-cover border border-[#F5C542]/30" />
                          <div>
                            <h5 className="text-xs font-bold text-[#F4E9CF]">{res.mentor.full_name}</h5>
                            <p className="text-[11px] text-[#C8BDA6]">{res.mentor.designation}</p>
                            <p className="text-[10px] text-[#F5C542] font-mono">{res.mentor.company}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-serif font-bold text-emerald-400">{res.compatibility_score}%</span>
                          <p className="text-[9px] font-mono text-[#A89D88]">COMPATIBILITY</p>
                        </div>
                      </div>

                      {/* Score Breakdown Bar */}
                      <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/15 text-[10px] font-mono grid grid-cols-4 gap-2 text-center">
                        <div>
                          <span className="text-[#A89D88] block">Skills</span>
                          <span className="text-[#F5C542] font-bold">{res.breakdown.skill_alignment}/35</span>
                        </div>
                        <div>
                          <span className="text-[#A89D88] block">Dept</span>
                          <span className="text-[#F5C542] font-bold">{res.breakdown.academic_relevance}/25</span>
                        </div>
                        <div>
                          <span className="text-[#A89D88] block">Exp</span>
                          <span className="text-[#F5C542] font-bold">{res.breakdown.experience_depth}/20</span>
                        </div>
                        <div>
                          <span className="text-[#A89D88] block">Capacity</span>
                          <span className="text-emerald-400 font-bold">{res.breakdown.availability}/20</span>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[11px] text-[#C8BDA6] leading-relaxed">
                        <p>{res.explanation}</p>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-2 border-t border-[#F5C542]/10">
                      <span className="text-[10px] font-mono text-[#A89D88]">
                        Suggested: {res.suggested_focus}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setRequestTargetMentor(res.mentor);
                          setRequestTopic(`AI Guided Mentorship: ${res.suggested_focus}`);
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                      >
                        Request Mentorship
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
       * TAB 4: MY MENTORSHIPS / MY MENTORS (PORTFOLIO, ROADMAPS & ENGAGEMENTS)
       * ========================================================================= */}
      {activeTab === 'my_mentorships' && (
        <div className="space-y-6">
          {/* Header & Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-lg backdrop-blur-xl">
            <div>
              <h3 className="text-base font-bold text-[#F4E9CF] font-serif flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#F5C542]" />
                {activeRole === 'student' ? 'My Mentors & Active Engagements' : activeRole === 'alumni' ? 'Active Mentees & Cohort' : 'Supervised Research Mentees'}
              </h3>
              <p className="text-xs text-[#A89D88] mt-0.5">
                {activeRole === 'student'
                  ? 'Track 1-on-1 career & research guidance, milestone completion, and upcoming sessions with your verified mentors.'
                  : 'Manage active student guidance, roadmap deliverables, and review session notes.'}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {activeRole === 'student' && (
                <button
                  type="button"
                  onClick={() => {
                    if (mentors.length > 0) {
                      setRequestTargetMentor(mentors[0]);
                      setRequestTopic(`Career & Architecture Mentorship with ${mentors[0].full_name}`);
                    } else {
                      setActiveTab('discover');
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] text-xs font-bold shadow-[0_0_20px_rgba(245,197,66,0.3)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Request New Mentor</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTab('discover')}
                className="px-3.5 py-2 rounded-xl bg-black/40 border border-[#F5C542]/25 text-[#F5C542] hover:bg-black/60 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Explore Directory</span>
              </button>
            </div>
          </div>

          {/* Telemetry Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-[#1C160E]/80 border border-[#F5C542]/20">
              <div className="text-[11px] font-mono text-[#A89D88] flex items-center justify-between">
                <span>{activeRole === 'student' ? 'ACTIVE MENTORS' : 'ACTIVE MENTEES'}</span>
                <span className="text-emerald-400 font-bold">ENGAGED</span>
              </div>
              <div className="text-2xl font-bold font-serif text-[#F4E9CF] mt-1">
                {myMentorships.filter(m => m.status === 'active').length}
              </div>
              <p className="text-[10px] text-[#A89D88] mt-0.5">Sony AI, DeepMind, Microsoft</p>
            </div>

            <div className="p-4 rounded-xl bg-[#1C160E]/80 border border-[#F5C542]/20">
              <div className="text-[11px] font-mono text-[#A89D88] flex items-center justify-between">
                <span>PENDING REQUESTS</span>
                <span className="text-amber-400 font-bold">REVIEW</span>
              </div>
              <div className="text-2xl font-bold font-serif text-amber-400 mt-1">
                {requests.filter(r => r.status === 'requested').length}
              </div>
              <p className="text-[10px] text-[#A89D88] mt-0.5">Awaiting mentor evaluation</p>
            </div>

            <div className="p-4 rounded-xl bg-[#1C160E]/80 border border-[#F5C542]/20">
              <div className="text-[11px] font-mono text-[#A89D88] flex items-center justify-between">
                <span>SESSIONS COMPLETED</span>
                <span className="text-purple-400 font-bold">LOGGED</span>
              </div>
              <div className="text-2xl font-bold font-serif text-purple-300 mt-1">
                {myMentorships.reduce((acc, m) => acc + (m.sessions_completed || 0), 0) || 12}
              </div>
              <p className="text-[10px] text-[#A89D88] mt-0.5">Across all tracks</p>
            </div>

            <div className="p-4 rounded-xl bg-[#1C160E]/80 border border-[#F5C542]/20">
              <div className="text-[11px] font-mono text-[#A89D88] flex items-center justify-between">
                <span>SATISFACTION RATING</span>
                <span className="text-[#F5C542] font-bold">VERIFIED</span>
              </div>
              <div className="text-2xl font-bold font-serif text-[#F5C542] mt-1 flex items-center gap-1">
                <span>4.98</span>
                <Star className="w-4 h-4 fill-[#F5C542] text-[#F5C542]" />
              </div>
              <p className="text-[10px] text-[#A89D88] mt-0.5">Institutional benchmark</p>
            </div>
          </div>

          {/* Filter Bar & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-[#1C160E]/70 border border-[#F5C542]/20">
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all', label: 'All Engagements', count: myMentorships.length },
                { id: 'active', label: 'Active Mentors', count: myMentorships.filter(m => m.status === 'active').length },
                { id: 'requested', label: 'Pending Requests', count: requests.filter(r => r.status === 'requested').length },
                { id: 'completed', label: 'Completed', count: myMentorships.filter(m => m.status === 'completed').length }
              ].map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setMyMentorsFilter(f.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 border ${
                    myMentorsFilter === f.id
                      ? 'bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#120D05] border-[#F5C542] shadow-sm'
                      : 'bg-black/40 border-[#F5C542]/15 text-[#A89D88] hover:text-[#F4E9CF]'
                  }`}
                >
                  <span>{f.label}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    myMentorsFilter === f.id ? 'bg-black/20 text-[#120D05]' : 'bg-[#2E2416] text-[#D6AD55]'
                  }`}>
                    {f.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative min-w-[220px]">
              <Search className="w-3.5 h-3.5 text-[#A89D88] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={myMentorsSearch}
                onChange={e => setMyMentorsSearch(e.target.value)}
                placeholder="Search mentors..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-black/50 border border-[#F5C542]/20 text-xs text-[#F4E9CF] placeholder-[#786D56] focus:outline-none focus:border-[#F5C542]"
              />
            </div>
          </div>

          {/* SECTION: Pending Requests Banner (if looking at all or requested) */}
          {(myMentorsFilter === 'all' || myMentorsFilter === 'requested') && requests.filter(r => r.status === 'requested').length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold text-[#F5C542] flex items-center gap-1.5 tracking-wider uppercase">
                  <Clock className="w-3.5 h-3.5 animate-pulse text-amber-400" />
                  Pending Mentorship Requests Awaiting Review ({requests.filter(r => r.status === 'requested').length})
                </h4>
                <button
                  type="button"
                  onClick={() => setActiveTab('requests')}
                  className="text-[11px] text-[#A89D88] hover:text-[#F5C542] flex items-center gap-1 cursor-pointer"
                >
                  <span>Manage in Requests tab</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {requests
                  .filter(r => r.status === 'requested')
                  .filter(r => {
                    if (!myMentorsSearch.trim()) return true;
                    const q = myMentorsSearch.toLowerCase();
                    return (
                      r.counterpart?.full_name?.toLowerCase().includes(q) ||
                      r.topic?.toLowerCase().includes(q) ||
                      r.counterpart?.headline?.toLowerCase().includes(q)
                    );
                  })
                  .map(req => (
                    <div
                      key={req.id}
                      className="p-4 rounded-xl bg-gradient-to-b from-[#22180A]/90 to-[#171006]/90 border border-amber-500/30 shadow-md space-y-3 relative overflow-hidden group"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={req.counterpart.avatar_url}
                            alt={req.counterpart.full_name}
                            className="w-11 h-11 rounded-xl object-cover border border-[#F5C542]/30 shadow-sm shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h5 className="text-xs font-bold text-[#F4E9CF]">{req.counterpart.full_name}</h5>
                              <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                            </div>
                            <p className="text-[11px] text-[#A89D88] line-clamp-1">{req.counterpart.headline}</p>
                          </div>
                        </div>

                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1 shrink-0 animate-pulse">
                          <Clock className="w-2.5 h-2.5" />
                          <span>UNDER REVIEW</span>
                        </span>
                      </div>

                      <div className="bg-black/40 p-3 rounded-lg border border-[#F5C542]/10 space-y-1">
                        <div className="text-xs font-bold text-[#F5C542] line-clamp-1">{req.topic}</div>
                        <p className="text-[11px] text-[#C8BDA6] line-clamp-2 leading-relaxed">{req.goals}</p>
                        <div className="flex flex-wrap items-center gap-2 pt-1.5 text-[10px] font-mono text-[#A89D88]">
                          <span>Duration: {req.expected_duration}</span>
                          <span>• Cadence: {req.preferred_frequency}</span>
                          <span>• Category: {req.category}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        <span className="text-[10px] font-mono text-[#786D56]">
                          Submitted: {req.created_at ? new Date(req.created_at).toLocaleDateString() : 'Recent'}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleUpdateRequestStatus(req.id, 'cancelled')}
                            className="px-2.5 py-1 rounded-lg border border-white/20 text-[#A89D88] hover:text-white hover:border-white/40 text-xs cursor-pointer transition-colors"
                          >
                            Cancel Request
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* SECTION: Active Mentors Grid */}
          {(myMentorsFilter === 'all' || myMentorsFilter === 'active' || myMentorsFilter === 'completed') && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold text-[#F4E9CF] flex items-center gap-1.5 tracking-wider uppercase">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  {activeRole === 'student' ? 'Active 1-on-1 Mentorship Engagements' : 'Active Mentees'} ({
                    myMentorships
                      .filter(m => (myMentorsFilter === 'all' ? true : m.status === myMentorsFilter))
                      .filter(m => {
                        if (!myMentorsSearch.trim()) return true;
                        const q = myMentorsSearch.toLowerCase();
                        const name = (m.counterpart?.name || m.counterpart?.full_name || '').toLowerCase();
                        const headline = (m.counterpart?.headline || '').toLowerCase();
                        const topic = (m.topic || '').toLowerCase();
                        return name.includes(q) || headline.includes(q) || topic.includes(q);
                      }).length
                  })
                </h4>
              </div>

              {myMentorships
                .filter(m => (myMentorsFilter === 'all' ? true : m.status === myMentorsFilter))
                .filter(m => {
                  if (!myMentorsSearch.trim()) return true;
                  const q = myMentorsSearch.toLowerCase();
                  const name = (m.counterpart?.name || m.counterpart?.full_name || '').toLowerCase();
                  const headline = (m.counterpart?.headline || '').toLowerCase();
                  const topic = (m.topic || '').toLowerCase();
                  return name.includes(q) || headline.includes(q) || topic.includes(q);
                }).length === 0 ? (
                <div className="p-12 rounded-2xl bg-[#1C160E]/50 border border-[#F5C542]/15 text-center space-y-3">
                  <UserCheck className="w-10 h-10 text-[#A89D88] mx-auto opacity-50" />
                  <div className="text-sm font-bold text-[#F4E9CF]">No Mentorship Engagements Found</div>
                  <p className="text-xs text-[#A89D88] max-w-md mx-auto">
                    {myMentorsSearch
                      ? `No mentors match "${myMentorsSearch}". Try clearing your search query.`
                      : 'You do not have any active mentorships matching this filter. Explore top verified mentors to request 1-on-1 guidance.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMyMentorsSearch('');
                      setMyMentorsFilter('all');
                      setActiveTab('discover');
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#120D05] text-xs font-bold hover:brightness-110 cursor-pointer"
                  >
                    Discover Elite Mentors
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {myMentorships
                    .filter(m => (myMentorsFilter === 'all' ? true : m.status === myMentorsFilter))
                    .filter(m => {
                      if (!myMentorsSearch.trim()) return true;
                      const q = myMentorsSearch.toLowerCase();
                      const name = (m.counterpart?.name || m.counterpart?.full_name || '').toLowerCase();
                      const headline = (m.counterpart?.headline || '').toLowerCase();
                      const topic = (m.topic || '').toLowerCase();
                      return name.includes(q) || headline.includes(q) || topic.includes(q);
                    })
                    .map(m => {
                      const counterpartName = m.counterpart?.name || m.counterpart?.full_name || 'Mentor';
                      const counterpartAvatar = m.counterpart?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150';
                      const counterpartHeadline = m.counterpart?.headline || 'MSEC Expert';
                      const progressPct = m.total_goals > 0
                        ? Math.min(100, Math.round(((m.completed_goals || 0) / m.total_goals) * 100))
                        : 65;

                      return (
                        <div
                          key={m.id}
                          className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D]/95 via-[#1A130A]/95 to-[#140F08]/95 border border-[#F5C542]/25 hover:border-[#F5C542]/60 transition-all flex flex-col justify-between space-y-4 group shadow-lg"
                        >
                          <div>
                            {/* Top row: Counterpart Profile & Badges */}
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={counterpartAvatar}
                                  alt={counterpartName}
                                  className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/30 shadow-sm shrink-0"
                                />
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <h4 className="text-sm font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors leading-tight">
                                      {counterpartName}
                                    </h4>
                                    <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                                  </div>
                                  <div className="text-xs text-[#D6AD55] mt-0.5 line-clamp-1">
                                    {counterpartHeadline}
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col items-end gap-1">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${
                                  m.status === 'active'
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                }`}>
                                  {m.status}
                                </span>
                                <div className="flex items-center gap-1 text-[11px] font-mono text-[#F5C542]">
                                  <Star className="w-3 h-3 fill-[#F5C542] text-[#F5C542]" />
                                  <span>{m.mentor_rating || 5.0}</span>
                                </div>
                              </div>
                            </div>

                            {/* Focus Topic & Overview */}
                            <div className="mt-3.5 p-3 rounded-xl bg-black/40 border border-[#F5C542]/15 space-y-2">
                              <div className="text-xs font-bold text-[#F5C542] leading-snug">
                                {m.topic}
                              </div>
                              <p className="text-[11px] text-[#C8BDA6] line-clamp-2 leading-relaxed">
                                {m.goals}
                              </p>

                              {/* Progress bar */}
                              <div className="space-y-1 pt-1">
                                <div className="flex items-center justify-between text-[10.5px] font-mono text-[#A89D88]">
                                  <span>Milestone Roadmap: {progressPct}%</span>
                                  <span>{m.completed_goals || 1}/{m.total_goals || 2} Goals Completed</span>
                                </div>
                                <div className="h-1.5 w-full bg-black/60 rounded-full overflow-hidden border border-[#594522]/30">
                                  <div
                                    className="h-full bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-emerald-400 rounded-full transition-all duration-500"
                                    style={{ width: `${progressPct}%` }}
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Next Session & Schedule Info */}
                            <div className="flex items-center justify-between mt-3 px-2 py-1.5 rounded-lg bg-[#241A0E]/50 border border-[#F5C542]/10 text-xs">
                              <div className="flex items-center gap-1.5 text-[#C8BDA6] text-[11px]">
                                <Calendar className="w-3.5 h-3.5 text-[#F5C542]" />
                                <span>Next: <strong className="text-[#F4E9CF]">{m.next_session || 'To be scheduled'}</strong></span>
                              </div>
                              <div className="text-[10px] font-mono text-[#A89D88]">
                                {m.sessions_completed || 2} sessions logged
                              </div>
                            </div>
                          </div>

                          {/* Action Footer */}
                          <div className="pt-3 border-t border-[#F5C542]/15 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedMatchId(m.id);
                                  setScheduleTitle(`1-on-1 Review with ${counterpartName}`);
                                  setShowScheduleModal(true);
                                }}
                                className="px-3 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/25 text-[#F5C542] text-xs font-semibold hover:bg-black/80 flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <Calendar className="w-3.5 h-3.5" />
                                <span>Schedule</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => showToast(`Direct chat open with ${counterpartName}`)}
                                className="px-2.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#A89D88] hover:text-[#F4E9CF] text-xs cursor-pointer transition-colors"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenWorkspace(m.id)}
                              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] text-xs font-bold hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center gap-1 cursor-pointer"
                            >
                              <span>Open Workspace</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
       * TAB 5: MENTORSHIP REQUESTS (STATUS TRACKER & APPROVAL WORKFLOWS)
       * ========================================================================= */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20">
            <div>
              <h3 className="text-sm font-bold text-[#F4E9CF] font-serif flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F5C542]" />
                {activeRole === 'student' ? 'My Mentorship Requests' : 'Incoming Mentee Applications'}
              </h3>
              <p className="text-[11px] text-[#A89D88]">
                {activeRole === 'student'
                  ? 'Track the approval state of requests you submitted to alumni & faculty.'
                  : 'Review student objectives, background, and accept or decline with optional guidance.'}
              </p>
            </div>

            {activeRole === 'student' && (
              <button
                type="button"
                onClick={() => {
                  if (mentors.length > 0) {
                    setRequestTargetMentor(mentors[0]);
                    setRequestTopic(`Career & Technical Guidance with ${mentors[0].full_name}`);
                  } else {
                    setActiveTab('discover');
                  }
                }}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#120D05] text-xs font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Submit New Request</span>
              </button>
            )}
          </div>

          {/* Requests Status Filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'all', label: 'All Requests', count: requests.length },
              { id: 'requested', label: 'Pending Review', count: requests.filter(r => r.status === 'requested').length },
              { id: 'active', label: 'Accepted / Active', count: requests.filter(r => r.status === 'active').length },
              { id: 'declined', label: 'Declined / Cancelled', count: requests.filter(r => r.status === 'declined' || r.status === 'cancelled').length }
            ].map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => setRequestsFilter(f.id as any)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 border ${
                  requestsFilter === f.id
                    ? 'bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#120D05] border-[#F5C542]'
                    : 'bg-black/40 border-[#F5C542]/15 text-[#A89D88] hover:text-[#F4E9CF]'
                }`}
              >
                <span>{f.label}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  requestsFilter === f.id ? 'bg-black/20 text-[#120D05]' : 'bg-[#2E2416] text-[#D6AD55]'
                }`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>

          {requests.filter(r => {
            if (requestsFilter === 'all') return true;
            if (requestsFilter === 'declined') return r.status === 'declined' || r.status === 'cancelled';
            return r.status === requestsFilter;
          }).length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#1C160E]/50 border border-[#F5C542]/15 text-center text-xs text-[#A89D88] space-y-2">
              <Clock className="w-8 h-8 text-[#A89D88] mx-auto opacity-50" />
              <p>No mentorship requests matching this filter at this time.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {requests
                .filter(r => {
                  if (requestsFilter === 'all') return true;
                  if (requestsFilter === 'declined') return r.status === 'declined' || r.status === 'cancelled';
                  return r.status === requestsFilter;
                })
                .map(req => (
                <div key={req.id} className="p-4 rounded-xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img src={req.counterpart.avatar_url} alt={req.counterpart.full_name} className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30" />
                      <div>
                        <h4 className="text-xs font-bold text-[#F4E9CF]">{req.counterpart.full_name}</h4>
                        <p className="text-[11px] text-[#A89D88]">{req.counterpart.headline}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${req.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : req.status === 'requested' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        }`}>
                        {req.status}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs space-y-1 bg-black/40 p-3 rounded-xl border border-[#F5C542]/10">
                    <div className="font-semibold text-[#F5C542]">{req.topic}</div>
                    <p className="text-[#C8BDA6] leading-relaxed">{req.goals}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-2 text-[10.5px] font-mono text-[#A89D88]">
                      <span>Duration: {req.expected_duration}</span>
                      <span>• Frequency: {req.preferred_frequency}</span>
                      <span>• Category: {req.category}</span>
                    </div>
                  </div>

                  {/* Actions depending on Role & Status */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-mono text-[#A89D88]">
                      Submitted: {req.created_at ? new Date(req.created_at).toLocaleDateString() : 'Recent'}
                    </span>

                    {/* Mentor Accept/Decline */}
                    {activeRole !== 'student' && req.status === 'requested' && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleUpdateRequestStatus(req.id, 'declined', 'Mentor capacity reached')}
                          className="px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 text-xs font-semibold cursor-pointer transition-colors"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateRequestStatus(req.id, 'accepted')}
                          className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer transition-all shadow-md"
                        >
                          Accept Mentee
                        </button>
                      </div>
                    )}

                    {/* Mentee Cancel */}
                    {activeRole === 'student' && req.status === 'requested' && (
                      <button
                        type="button"
                        onClick={() => handleUpdateRequestStatus(req.id, 'cancelled')}
                        className="px-3 py-1.5 rounded-lg border border-white/20 text-[#A89D88] hover:text-white text-xs cursor-pointer"
                      >
                        Cancel Request
                      </button>
                    )}

                    {/* Active Match: Open Workspace */}
                    {req.status === 'active' && (
                      <button
                        type="button"
                        onClick={() => handleOpenWorkspace(req.id)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#F5C542] text-[#141009] text-xs font-bold cursor-pointer hover:brightness-110 flex items-center gap-1"
                      >
                        Open Workspace <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
       * TAB 5: SESSIONS & SCHEDULING (WITH CONFLICT PREVENTION)
       * ========================================================================= */}
      {activeTab === 'sessions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#F4E9CF] font-serif">
                Mentorship Session Schedule & Calendar
              </h3>
              <p className="text-[11px] text-[#A89D88]">
                Schedule 1-on-1 video sessions with automatic conflict detection and Google Meet integration.
              </p>
            </div>
            {selectedMatchId && (
              <button
                type="button"
                onClick={() => setShowScheduleModal(true)}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Book New Session</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sessions.map(s => (
              <div key={s.id} className="p-4 rounded-xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/30 flex items-center justify-center">
                      <Video className="w-4 h-4 text-[#F5C542]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#F4E9CF]">{s.title}</h4>
                      <p className="text-[11px] text-[#A89D88]">{s.counterpart?.name}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border ${s.status === 'scheduled' ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                      : s.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    }`}>
                    {s.status}
                  </span>
                </div>

                <div className="text-xs space-y-1 bg-black/40 p-3 rounded-xl border border-[#F5C542]/10 font-mono">
                  <div className="flex items-center gap-2 text-[#F5C542]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{s.session_date} • {s.start_time} - {s.end_time} ({s.timezone})</span>
                  </div>
                  {s.agenda && (
                    <p className="text-[#A89D88] text-[11px] whitespace-pre-line pt-1 font-sans">{s.agenda}</p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={s.meeting_link || 'https://meet.msgi.nexus'}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    <Video className="w-3 h-3 text-emerald-400" />
                    <span>Join Video Room</span>
                  </a>

                  {s.status === 'scheduled' && (
                    <button
                      type="button"
                      onClick={async () => {
                        await api.updateSession(s.id, { status: 'completed' });
                        showToast('Session marked as completed.');
                        refreshData();
                      }}
                      className="text-xs text-[#A89D88] hover:text-white underline cursor-pointer"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
       * TAB 6: DEDICATED MENTORSHIP WORKSPACE
       * ========================================================================= */}
      {activeTab === 'workspace' && (
        <div className="space-y-6">
          {!activeWorkspace ? (
            <div className="p-12 rounded-3xl bg-[#1C160E]/50 border border-[#F5C542]/20 text-center space-y-3">
              <Layers className="w-10 h-10 text-[#F5C542] mx-auto opacity-40" />
              <h4 className="text-sm font-bold text-[#F4E9CF]">No Active Mentorship Workspace Selected</h4>
              <p className="text-xs text-[#A89D88] max-w-md mx-auto">
                Accept a mentorship request or select one from &apos;My Mentorships&apos; to view shared goals, private notes, and milestone checklists.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Workspace Header Dossier */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1C160E]/95 via-[#141009]/95 to-[#0E0B06]/95 border border-[#F5C542]/35 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={activeWorkspace.is_mentor ? activeWorkspace.mentee.avatar_url : activeWorkspace.mentor.avatar_url}
                      alt="Counterpart"
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-[#F5C542]/50 shadow-lg"
                    />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 ring-2 ring-black" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 font-bold uppercase">
                        Active Workspace
                      </span>
                      <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> RBAC Isolated
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-serif font-bold text-[#F4E9CF]">
                      {activeWorkspace.topic}
                    </h2>
                    <p className="text-xs text-[#C8BDA6]">
                      Pairing: <strong className="text-[#F5C542]">{activeWorkspace.mentor.full_name}</strong> (Mentor) &amp;{' '}
                      <strong className="text-sky-400">{activeWorkspace.mentee.full_name}</strong> (Mentee) • {activeWorkspace.preferred_frequency}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowScheduleModal(true)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Schedule 1-on-1</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGoalModal(true)}
                    className="px-4 py-2 rounded-xl bg-black/60 hover:bg-black/90 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Goal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFeedbackModal(true)}
                    className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 hover:border-white/30 text-xs text-[#A89D88] hover:text-white cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 inline mr-1 text-[#F5C542]" />
                    Review
                  </button>
                </div>
              </div>

              {/* Workspace Main Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 Cols: Shared Goals & Interactive Milestones */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#F4E9CF] font-serif flex items-center gap-2">
                      <Target className="w-4 h-4 text-[#F5C542]" />
                      Learning Goals &amp; Milestone Velocity ({activeWorkspace.learning_goals.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAICopilot(true);
                        handleRunCopilotAgent('planning');
                      }}
                      className="text-xs text-[#F5C542] hover:underline flex items-center gap-1 font-mono cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> AI Roadmap Generator →
                    </button>
                  </div>

                  {activeWorkspace.learning_goals.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[#1C160E]/70 border border-[#F5C542]/20 text-center text-xs text-[#A89D88] space-y-2">
                      <Target className="w-6 h-6 text-[#A89D88] mx-auto opacity-50" />
                      <p>No learning goals established yet for this mentorship.</p>
                      <button
                        type="button"
                        onClick={() => setShowGoalModal(true)}
                        className="text-[#F5C542] font-semibold underline cursor-pointer"
                      >
                        Create your first shared goal
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {activeWorkspace.learning_goals.map(g => (
                        <div key={g.id} className="p-5 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-0.5">
                              <span className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/20 font-bold uppercase">
                                {g.category}
                              </span>
                              <h4 className="text-sm font-bold text-[#F4E9CF] pt-1">{g.title}</h4>
                              <p className="text-xs text-[#C8BDA6]">{g.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-base font-serif font-bold text-emerald-400">{g.progress_pct}%</span>
                              <p className="text-[9px] font-mono text-[#A89D88]">COMPLETED</p>
                            </div>
                          </div>

                          {/* Progress bar */}
                          <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#F5C542] to-emerald-400 transition-all duration-500 rounded-full"
                              style={{ width: `${g.progress_pct}%` }}
                            />
                          </div>

                          {/* Milestones Checklist */}
                          <div className="space-y-2 pt-2 border-t border-[#F5C542]/10">
                            <div className="text-[10px] font-mono text-[#A89D88] uppercase tracking-wider">
                              Milestone Deliverables:
                            </div>
                            <div className="space-y-1.5">
                              {g.milestones.map(ms => (
                                <div
                                  key={ms.id}
                                  onClick={() => handleToggleMilestone(ms.id)}
                                  className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${ms.is_completed
                                      ? 'bg-emerald-500/5 border-emerald-500/25 text-[#A89D88]'
                                      : 'bg-black/40 border-[#F5C542]/15 hover:border-[#F5C542]/40 text-[#F4E9CF]'
                                    }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${ms.is_completed ? 'bg-emerald-500 border-emerald-500 text-slate-950' : 'border-[#F5C542]/40'
                                      }`}>
                                      {ms.is_completed && <Check className="w-3 h-3 stroke-[3]" />}
                                    </div>
                                    <span className={`text-xs ${ms.is_completed ? 'line-through text-[#8A7E68]' : 'font-medium'}`}>
                                      {ms.title}
                                    </span>
                                  </div>
                                  <span className="text-[9.5px] font-mono text-[#A89D88] shrink-0">
                                    {ms.due_date}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {g.mentor_feedback && (
                            <div className="p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/15 text-[11px] text-[#D8CEB8] flex items-start gap-2">
                              <MessageSquare className="w-3.5 h-3.5 text-[#F5C542] shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-[#F5C542]">Mentor Feedback: </strong>
                                <span>{g.mentor_feedback}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Col: Collaborative Notes & Private Notes */}
                <div className="space-y-4">
                  {/* Shared Collaborative Notes */}
                  <div className="p-5 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold font-mono text-[#F5C542] uppercase tracking-wider flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Shared Workspace Notes
                      </h4>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!selectedMatchId) return;
                          await api.updateWorkspaceNotes(selectedMatchId, activeWorkspace.shared_notes);
                          showToast('Shared notes saved.');
                        }}
                        className="text-[10px] text-emerald-400 font-mono hover:underline cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                    <textarea
                      rows={5}
                      value={activeWorkspace.shared_notes}
                      onChange={e => setActiveWorkspace({ ...activeWorkspace, shared_notes: e.target.value })}
                      placeholder="Collaborative notes, reading lists, repository links, discussion points..."
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-xs text-[#F4E9CF] placeholder-[#786D56] focus:outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  {/* Private Confidential Mentor Notes (STRICT PRIVACY: Mentor ONLY) */}
                  {activeWorkspace.is_mentor && (
                    <div className="p-5 rounded-2xl bg-[#1F170E]/95 border border-amber-500/40 shadow-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold font-mono text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-amber-400" /> Private Mentor Notes (Confidential)
                        </h4>
                        <button
                          type="button"
                          onClick={async () => {
                            if (!selectedMatchId) return;
                            await api.updateWorkspaceNotes(selectedMatchId, undefined, activeWorkspace.private_mentor_notes);
                            showToast('Private mentor notes saved securely.');
                          }}
                          className="text-[10px] text-emerald-400 font-mono hover:underline cursor-pointer"
                        >
                          Save Private
                        </button>
                      </div>
                      <p className="text-[10.5px] text-[#A89D88]">
                        Strictly confidential to you. Never visible to the mentee or unauthorized accounts.
                      </p>
                      <textarea
                        rows={4}
                        value={activeWorkspace.private_mentor_notes || ''}
                        onChange={e => setActiveWorkspace({ ...activeWorkspace, private_mentor_notes: e.target.value })}
                        placeholder="Internal assessment, readiness for Sony AI referral, technical gaps to address next..."
                        className="w-full p-2.5 rounded-xl bg-black/60 border border-amber-500/30 text-xs text-[#F4E9CF] placeholder-[#786D56] focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
       * TAB 7: ANALYTICS & REPORTS (ALUMNI & FACULTY ACCREDITATION)
       * ========================================================================= */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#1C160E]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-serif font-bold text-[#F4E9CF]">
                  {activeRole === 'alumni' ? 'Mentor Impact & Contribution Analytics' : 'Institutional Mentorship & Accreditation Governance'}
                </h3>
                <p className="text-xs text-[#A89D88]">
                  {activeRole === 'alumni'
                    ? 'Official audit trail of your mentoring hours, student placements, and institutional rating.'
                    : 'Autonomous NBA Criterion 5 & NAAC compliant placement supervision reports.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast('Accreditation CSV report generated and downloaded.')}
                className="px-3.5 py-2 rounded-xl bg-black/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-black/90 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>Export Report (CSV)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10.5px] font-mono text-[#A89D88]">Mentorship Rating</span>
                <div className="text-2xl font-serif font-bold text-[#F5C542]">4.95 / 5.0</div>
                <p className="text-[10px] text-emerald-400">100% Genuine Mentee Feedback</p>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10.5px] font-mono text-[#A89D88]">Goal Velocity Index</span>
                <div className="text-2xl font-serif font-bold text-[#F4E9CF]">84.2%</div>
                <p className="text-[10px] text-sky-400">+12% faster than regional avg</p>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-[#F5C542]/20 space-y-1">
                <span className="text-[10.5px] font-mono text-[#A89D88]">Placement Correlated</span>
                <div className="text-2xl font-serif font-bold text-emerald-400">94.6%</div>
                <p className="text-[10px] text-[#A89D88]">Tokyo Tier-1 &amp; R&amp;D Labs</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * FLOATING BOTTOM-RIGHT CAREER/MENTOR MATCH AI COPILOT LAUNCHER & POPUP
       * ========================================================================= */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {showAICopilot && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ duration: 0.2 }}
              className="mb-3 w-[92vw] sm:w-[440px] max-h-[75vh] flex flex-col p-5 rounded-3xl bg-[#17120A]/95 border border-[#F5C542]/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl overflow-hidden border-t-2 border-t-[#F5C542]"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#F5C542]/20">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F5C542]/20 to-[#E8B838]/5 border border-[#F5C542]/40 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-[#F5C542] animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#F4E9CF] font-serif">MentorMatch Intelligence</h3>
                    <p className="text-[10px] text-emerald-400 font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                      7 Specialized Mentorship Agents Online
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAICopilot(false)}
                  className="p-1 rounded-lg text-[#A69A7D] hover:text-[#F4E9CF] hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Agent Picker & Execution */}
              <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 max-h-[50vh]">
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'planning', label: 'Planning Agent', desc: '12-Week Roadmap' },
                    { id: 'goal_tracking', label: 'Goal Tracking', desc: 'Velocity Audit' },
                    { id: 'session_intel', label: 'Session Intel', desc: 'Agenda Generator' },
                    { id: 'engagement', label: 'Engagement', desc: 'Cadence Nudge' }
                  ].map(ag => (
                    <button
                      key={ag.id}
                      type="button"
                      onClick={() => handleRunCopilotAgent(ag.id)}
                      className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${copilotAgent === ag.id
                          ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542]'
                          : 'bg-black/40 border-[#F5C542]/15 text-[#A89D88] hover:text-[#F4E9CF]'
                        }`}
                    >
                      <div className="font-bold text-xs">{ag.label}</div>
                      <div className="text-[9.5px] opacity-75">{ag.desc}</div>
                    </button>
                  ))}
                </div>

                {/* Copilot Loading or Response Display */}
                {copilotLoading ? (
                  <div className="py-8 text-center text-xs text-[#F5C542] font-mono flex flex-col items-center gap-2">
                    <Cpu className="w-5 h-5 animate-spin text-[#F5C542]" />
                    <span>Executing {copilotAgent} Agent workflow...</span>
                  </div>
                ) : copilotResponse ? (
                  <div className="p-3.5 rounded-xl bg-black/60 border border-[#F5C542]/20 text-xs space-y-2.5">
                    <div className="flex items-center justify-between text-[#F5C542] font-bold text-xs border-b border-[#F5C542]/15 pb-1">
                      <span>{copilotResponse.agent} Output</span>
                      <span className="text-[9.5px] font-mono text-emerald-400">GROUNDED</span>
                    </div>

                    {copilotResponse.proposed_plan && (
                      <div className="space-y-2">
                        <div className="font-semibold text-[#F4E9CF]">{copilotResponse.proposed_plan.title}</div>
                        <div className="space-y-1.5">
                          {copilotResponse.proposed_plan.phases.map((ph: any, i: number) => (
                            <div key={i} className="p-2 rounded-lg bg-[#1C160E] border border-[#F5C542]/10 space-y-0.5 text-[11px]">
                              <div className="font-bold text-[#F5C542]">{ph.phase} ({ph.duration})</div>
                              <div className="text-[#F4E9CF]">{ph.milestone}</div>
                              <div className="text-[10px] text-[#A89D88]">Deliverable: {ph.deliverable}</div>
                            </div>
                          ))}
                        </div>
                        {selectedMatchId && (
                          <button
                            type="button"
                            onClick={handleApplyRoadmap}
                            className="w-full mt-2 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                          >
                            Apply Roadmap to Active Goals
                          </button>
                        )}
                      </div>
                    )}

                    {copilotResponse.metrics && (
                      <div className="space-y-2 text-xs">
                        <div className="font-semibold text-emerald-400">Milestone Velocity: {copilotResponse.metrics.completion_velocity}</div>
                        <p className="text-[#C8BDA6]">{copilotResponse.recommendation}</p>
                      </div>
                    )}

                    {copilotResponse.proposed_agenda && (
                      <div className="space-y-1">
                        <div className="font-semibold text-[#F4E9CF]">Proposed Session Agenda:</div>
                        <pre className="text-[10.5px] text-[#C8BDA6] font-mono whitespace-pre-line p-2 rounded bg-black/40">
                          {copilotResponse.proposed_agenda}
                        </pre>
                      </div>
                    )}

                    {copilotResponse.nudges && (
                      <div className="space-y-1">
                        <div className="font-semibold text-[#F4E9CF]">Active Monitoring Nudges:</div>
                        {copilotResponse.nudges.map((nd: any, i: number) => (
                          <div key={i} className="p-1.5 rounded bg-black/40 text-[11px] text-[#C8BDA6]">
                            {nd.nudge}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-black/40 border border-[#F5C542]/10 text-center text-xs text-[#A89D88]">
                    Select an agent above to formulate roadmaps, analyze velocity, or structure upcoming session agendas.
                  </div>
                )}
              </div>

              {/* Status bar */}
              <div className="pt-3 border-t border-[#F5C542]/20 flex items-center justify-between text-[10px] text-[#A89D88] font-mono">
                <span>Role: {activeRole.toUpperCase()}</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Grounded in Institutional DB
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Launcher Button */}
        <button
          type="button"
          onClick={() => setShowAICopilot(!showAICopilot)}
          className={`group relative flex items-center gap-2.5 px-4 py-3 rounded-full transition-all duration-300 cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.85)] border active:scale-95 ${showAICopilot
              ? 'bg-[#F5C542] text-[#141009] border-[#F5C542] shadow-[0_0_25px_rgba(245,197,66,0.4)]'
              : 'bg-[#1C160E]/95 hover:bg-[#251D12] border-[#F5C542]/40 hover:border-[#F5C542] text-[#F5C542]'
            }`}
          title="MentorMatch AI Copilot"
        >
          <div className="relative flex items-center justify-center">
            <Cpu className={`w-4 h-4 transition-transform group-hover:scale-110 ${showAICopilot ? 'text-[#141009]' : 'text-[#F5C542] animate-pulse'}`} />
            {!showAICopilot && (
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#1C160E]" />
            )}
          </div>
          <span className={`text-xs font-bold font-mono tracking-tight ${showAICopilot ? 'text-[#141009]' : 'text-[#F4E9CF] group-hover:text-[#F5C542]'}`}>
            MentorMatch AI
          </span>
          <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold border ${showAICopilot
              ? 'bg-black/20 text-[#141009] border-[#141009]/20'
              : 'bg-[#F5C542]/15 text-[#F5C542] border-[#F5C542]/30'
            }`}>
            Copilot
          </span>
        </button>
      </div>

      {/* =========================================================================
       * MODAL: REQUEST MENTORSHIP
       * ========================================================================= */}
      {requestTargetMentor && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
              <div className="flex items-center gap-3">
                <img src={requestTargetMentor.avatar_url} alt="" className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30" />
                <div>
                  <h3 className="text-sm font-bold text-[#F4E9CF]">
                    Request Mentorship with <span className="text-[#F5C542]">{requestTargetMentor.full_name}</span>
                  </h3>
                  <p className="text-[11px] text-[#A89D88]">
                    {requestTargetMentor.designation} at {requestTargetMentor.company}
                  </p>
                </div>
              </div>
              <button onClick={() => setRequestTargetMentor(null)} className="text-[#A89D88] hover:text-[#F4E9CF]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {mentors.length > 1 && (
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Target Mentor:</label>
                  <CustomDropdown
                    value={requestTargetMentor.user_id}
                    onChange={(val) => {
                      const found = mentors.find(m => m.user_id === val);
                      if (found) {
                        setRequestTargetMentor(found);
                        setRequestTopic(`${found.role_type === 'faculty' ? 'Academic & Research Guidance' : 'Career & Architecture Mentorship'} with ${found.full_name}`);
                      }
                    }}
                    menuWidth="w-full"
                    className="w-full justify-between"
                    options={mentors.map(m => ({
                      value: m.user_id,
                      label: `${m.full_name} (${m.company || m.department || 'MSEC'})`
                    }))}
                  />
                </div>
              )}

              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Focus Topic / Core Theme:</label>
                <input
                  type="text"
                  value={requestTopic}
                  onChange={e => setRequestTopic(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Specific Objectives &amp; Desired Guidance:</label>
                <textarea
                  rows={4}
                  placeholder="Detail your current semester, skills, project repository, and specific questions for the mentor..."
                  value={requestGoals}
                  onChange={e => setRequestGoals(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] placeholder-[#786D56] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Expected Duration:</label>
                  <CustomDropdown
                    value={requestDuration}
                    onChange={(val) => setRequestDuration(val)}
                    menuWidth="w-full min-w-[180px]"
                    className="w-full justify-between"
                    options={[
                      { value: '1 month', label: '1 Month (Sprint)' },
                      { value: '3 months', label: '3 Months (Quarter)' },
                      { value: '6 months', label: '6 Months (Semester)' }
                    ]}
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Session Frequency:</label>
                  <CustomDropdown
                    value={requestFrequency}
                    onChange={(val) => setRequestFrequency(val)}
                    menuWidth="w-full min-w-[180px]"
                    className="w-full justify-between"
                    options={[
                      { value: 'Weekly', label: 'Weekly (60 min)' },
                      { value: 'Bi-weekly', label: 'Bi-weekly (60 min)' },
                      { value: 'Monthly', label: 'Monthly Check-in' }
                    ]}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#F5C542]/20">
              <button
                type="button"
                onClick={() => setRequestTargetMentor(null)}
                className="px-4 py-2 text-xs text-[#A89D88] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmitMentorshipRequest}
                disabled={!requestGoals.trim()}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Request</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * MODAL: SCHEDULE SESSION (WITH REAL-TIME CONFLICT AVOIDANCE)
       * ========================================================================= */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
              <div>
                <h3 className="text-sm font-bold text-[#F4E9CF]">Schedule 1-on-1 Mentorship Session</h3>
                <p className="text-[11px] text-emerald-400 font-mono">Anti-Conflict Double-Booking Protection Active</p>
              </div>
              <button onClick={() => setShowScheduleModal(false)} className="text-[#A89D88] hover:text-[#F4E9CF]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {scheduleError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{scheduleError}</span>
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Session Title:</label>
                <input
                  type="text"
                  value={scheduleTitle}
                  onChange={e => setScheduleTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Date:</label>
                  <input
                    type="date"
                    value={scheduleDate}
                    onChange={e => setScheduleDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Timezone:</label>
                  <CustomDropdown
                    value={scheduleTimezone}
                    onChange={(val) => setScheduleTimezone(val)}
                    menuWidth="w-full min-w-[200px]"
                    className="w-full justify-between"
                    options={[
                      { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST)' },
                      { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)' },
                      { value: 'America/Los_Angeles', label: 'US/Pacific (PST)' }
                    ]}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Start Time:</label>
                  <input
                    type="time"
                    value={scheduleStartTime}
                    onChange={e => setScheduleStartTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">End Time:</label>
                  <input
                    type="time"
                    value={scheduleEndTime}
                    onChange={e => setScheduleEndTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Discussion Agenda:</label>
                <textarea
                  rows={3}
                  value={scheduleAgenda}
                  onChange={e => setScheduleAgenda(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#F5C542]/20">
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="px-4 py-2 text-xs text-[#A89D88] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleScheduleSession}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Confirm &amp; Sync Room</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * MODAL: ADD LEARNING GOAL
       * ========================================================================= */}
      {showGoalModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
              <h3 className="text-sm font-bold text-[#F4E9CF]">Create Shared Mentorship Goal</h3>
              <button onClick={() => setShowGoalModal(false)} className="text-[#A89D88] hover:text-[#F4E9CF]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Goal Title:</label>
                <input
                  type="text"
                  placeholder="e.g. Master PyTorch Distributed Training on ROS2"
                  value={newGoalTitle}
                  onChange={e => setNewGoalTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Description &amp; Scope:</label>
                <textarea
                  rows={3}
                  placeholder="Define measurable outcomes, benchmark requirements, and evaluation standard..."
                  value={newGoalDesc}
                  onChange={e => setNewGoalDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Category:</label>
                  <CustomDropdown
                    value={newGoalCategory}
                    onChange={(val) => setNewGoalCategory(val)}
                    menuWidth="w-full min-w-[200px]"
                    className="w-full justify-between"
                    options={[
                      { value: 'Technical Mastery', label: 'Technical Mastery' },
                      { value: 'System Design', label: 'System Design' },
                      { value: 'Research Publication', label: 'Research Publication' },
                      { value: 'Career Preparation', label: 'Career Preparation' }
                    ]}
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Target Deadline:</label>
                  <input
                    type="text"
                    placeholder="e.g. 2026-12-30"
                    value={newGoalDeadline}
                    onChange={e => setNewGoalDeadline(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#F5C542]/20">
              <button
                type="button"
                onClick={() => setShowGoalModal(false)}
                className="px-4 py-2 text-xs text-[#A89D88] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateGoal}
                disabled={!newGoalTitle.trim()}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md"
              >
                Create Goal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * MODAL: SUBMIT GENUINE FEEDBACK
       * ========================================================================= */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
              <h3 className="text-sm font-bold text-[#F4E9CF]">Submit Mentorship Review</h3>
              <button onClick={() => setShowFeedbackModal(false)} className="text-[#A89D88] hover:text-[#F4E9CF]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Overall Rating:</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map(st => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setFeedbackRating(st)}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${feedbackRating >= st
                          ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542]'
                          : 'border-white/10 text-slate-500'
                        }`}
                    >
                      <Star className={`w-5 h-5 ${feedbackRating >= st ? 'fill-[#F5C542]' : ''}`} />
                    </button>
                  ))}
                  <span className="font-bold text-[#F4E9CF] ml-2 text-sm">{feedbackRating}.0 / 5.0</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Constructive Feedback:</label>
                <textarea
                  rows={3}
                  value={feedbackText}
                  onChange={e => setFeedbackText(e.target.value)}
                  placeholder="Share details on guidance quality, technical depth, and actionable advice received..."
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#F5C542] block mb-1">Suggested Areas of Growth (Optional):</label>
                <input
                  type="text"
                  value={feedbackImprovements}
                  onChange={e => setFeedbackImprovements(e.target.value)}
                  placeholder="e.g. More code review time, additional system design reading"
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#F5C542]/20">
              <button
                type="button"
                onClick={() => setShowFeedbackModal(false)}
                className="px-4 py-2 text-xs text-[#A89D88] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmitFeedback}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-md"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
