import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Job } from '../types';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Search,
  MapPin,
  Building,
  CheckCircle2,
  Send,
  Plus,
  FileText,
  X,
  ChevronRight,
  ChevronLeft,
  Filter,
  Sparkles,
  Users,
  Award,
  Calendar,
  Clock,
  ArrowRight,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  TrendingUp,
  Cpu,
  Target,
  FileCheck,
  Download,
  AlertCircle,
  Eye,
  Check,
  Edit,
  GraduationCap,
  Layers,
  BarChart3,
  UserCheck,
  Radio,
  FileSearch,
  MessageSquare,
  HelpCircle,
  ShieldCheck,
  Printer,
  ChevronDown
} from 'lucide-react';

export const CareerBridge: React.FC = () => {
  const { user } = useAuth();

  // Active Persona State (Defaults to authenticated role)
  const [activeRole, setActiveRole] = useState<'student' | 'alumni' | 'faculty' | 'recruiter'>(
    (user?.role as any) === 'recruiter' ? 'recruiter'
      : (user?.role as any) === 'faculty' ? 'faculty'
        : (user?.role as any) === 'alumni' ? 'alumni'
          : 'student'
  );

  useEffect(() => {
    if (user?.role) {
      const r = user.role.toLowerCase() as 'student' | 'alumni' | 'faculty' | 'recruiter';
      if (['student', 'alumni', 'faculty', 'recruiter'].includes(r)) {
        setActiveRole(r);
      }
    }
  }, [user?.role]);

  // Active Tab & Navigation State
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [exploreSubView, setExploreSubView] = useState<'all' | 'recommended' | 'internships' | 'tracker' | 'saved'>('all');
  const [resumeSuiteMode, setResumeSuiteMode] = useState<'analyzer' | 'builder'>('analyzer');

  // Core Data State
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [recruiterApplicants, setRecruiterApplicants] = useState<any[]>([]);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [talentPool, setTalentPool] = useState<any[]>([]);
  const [facultyInsights, setFacultyInsights] = useState<any | null>(null);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [recruiterAnalytics, setRecruiterAnalytics] = useState<any | null>(null);
  const [savedJobs, setSavedJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterWorkType, setFilterWorkType] = useState<string>('all');
  const [filterJobType, setFilterJobType] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');
  const [filterDepartment, setFilterDepartment] = useState<string>('all');

  // Selected Job for Detail / Apply Modal
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [coverNote, setCoverNote] = useState<string>('');
  const [applyResult, setApplyResult] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // AI Orchestrator HUD Modal
  const [showAIOrchestrator, setShowAIOrchestrator] = useState<boolean>(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<any | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  // Resume Analyzer State
  const [resumeText, setResumeText] = useState<string>(
    `Aryan Sen — Final Year B.E. Computer Science & Engineering\nMeenakshi Sundararajan Engineering College (Autonomous)\nCGPA: 8.94 / 10.0 (Top 5% Cohort)\n\nSKILLS: Python, PyTorch, CUDA, FastAPI, ROS2, Distributed Systems, Git, React, TypeScript\n\nPROJECTS:\n1. Neural Perception Graph for Robotics (Capstone Distinction - 9.5 GPA)\n- Built real-time object tracking using PyTorch and TensorRT FP16 quantization.\n- Reduced model latency from 45ms to 12ms on NVIDIA Jetson.\n\n2. Distributed Agent Orchestrator\n- Developed high-throughput microservices using FastAPI and Redis queues.\n\nTARGET: AI Systems Engineer (Tokyo Corridor / Sony AI / Rakuten)`
  );

  // Resume Builder State
  const [builderData, setBuilderData] = useState({
    fullName: user?.full_name || 'Aryan Sen',
    email: user?.email || 'aryan.sen@msgi.nexus',
    phone: '+91 98401 23456',
    department: 'Computer Science & Engineering',
    college: 'Meenakshi Sundararajan Engineering College (Autonomous)',
    batch: 'Class of 2025',
    cgpa: '8.94',
    targetRole: 'AI Systems Engineer (Tokyo Corridor)',
    summary: 'Final-year Computer Science engineer specializing in low-latency neural inference, CUDA kernel acceleration, and autonomous physical intelligence.',
    skills: 'Python, PyTorch, CUDA, TensorRT, ROS2, C++, FastAPI, Docker, Distributed Systems',
    experience: 'Undergraduate Research Fellow, MSEC Autonomous AI Lab (2024-Present)\n- Optimized real-time computer vision inference pipelines using TensorRT.\n- Collaborated with alumni fellows at Sony AI Tokyo on benchmark evaluations.',
    projects: '1. Neural Edge Perception Pipeline: PyTorch, CUDA, TensorRT (Latency: 12ms)\n2. Distributed Agent Task Orchestrator: FastAPI, Redis, Docker',
    certifications: 'Autonomous Honors Distinction, JLPT N3 Business Japanese Track'
  });
  const [resumeTemplate, setResumeTemplate] = useState<'tech' | 'executive' | 'academic'>('tech');

  // Skill Gap Modal
  const [skillGapJob, setSkillGapJob] = useState<Job | null>(null);
  const [skillGapResult, setSkillGapResult] = useState<any | null>(null);

  // Interview Prep State
  const [interviewPrepRole, setInterviewPrepRole] = useState<{ title: string; company: string }>({
    title: 'Lead AI Systems & Perception Engineer',
    company: 'Sony AI'
  });
  const [interviewQuestions, setInterviewQuestions] = useState<any[]>([]);

  // Post Job / Recruitment Drive Modal
  const [showCreateJob, setShowCreateJob] = useState<boolean>(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: user?.role === 'alumni' ? 'Sony AI Tokyo Chapter' : 'Corporate Recruitment Partner',
    location: 'Tokyo, Japan (Hybrid)',
    work_type: 'hybrid',
    job_type: 'full-time',
    salary_range: '¥8,500,000 - ¥13,000,000 / yr',
    description: '',
    requirements: 'Python, PyTorch, CUDA, FastAPI, Docker',
    department_affinity: 'Computer Science & Engineering'
  });

  // Schedule Interview Modal (for recruiters)
  const [interviewModalApplicant, setInterviewModalApplicant] = useState<any | null>(null);
  const [scheduleData, setScheduleData] = useState({
    title: 'Technical Screen & Architecture Evaluation',
    type: 'technical',
    date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 16),
    timezone: 'Asia/Tokyo',
    meetingLink: 'https://meet.google.com/sony-ai-msec-screen'
  });

  // Recruiter Note Modal
  const [noteModalApp, setNoteModalApp] = useState<any | null>(null);
  const [newNoteText, setNewNoteText] = useState<string>('');
  const [appNotesList, setAppNotesList] = useState<any[]>([]);

  // Referral Modal (for Alumni)
  const [showReferralModal, setShowReferralModal] = useState<boolean>(false);
  const [referralTargetJob, setReferralTargetJob] = useState<string>('');
  const [referralTargetStudent, setReferralTargetStudent] = useState<string>('');
  const [referralNote, setReferralNote] = useState<string>('Strong candidate with verified capstone distinction in PyTorch & CUDA.');

  // Placement Announcement Modal (for Faculty)
  const [showAnnouncementModal, setShowAnnouncementModal] = useState<boolean>(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    priority: 'high',
    department: 'Computer Science & Engineering'
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Initial Data Fetching
  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [
        jobsRes,
        appsRes,
        applicantsRes,
        refsRes,
        intsRes,
        talentRes,
        insightsRes,
        annRes,
        analyticsRes,
        savedRes
      ] = await Promise.all([
        api.getJobs({
          q: searchQuery || undefined,
          work_type: filterWorkType !== 'all' ? filterWorkType : undefined,
          job_type: filterJobType !== 'all' ? filterJobType : undefined,
          location: filterLocation !== 'all' ? filterLocation : undefined,
          department: filterDepartment !== 'all' ? filterDepartment : undefined,
        }),
        api.getUserApplications(),
        api.getRecruiterApplicants(),
        api.getReferrals(),
        api.getInterviews(),
        api.searchTalent(),
        api.getFacultyPlacementInsights(),
        api.getPlacementAnnouncements(),
        api.getRecruiterAnalytics(),
        api.getSavedJobs()
      ]);

      setJobs(jobsRes || []);
      setApplications(appsRes || []);
      setRecruiterApplicants(applicantsRes || []);
      setReferrals(refsRes || []);
      setInterviews(intsRes || []);
      setTalentPool(talentRes || []);
      setFacultyInsights(insightsRes || null);
      setAnnouncements(annRes || []);
      setRecruiterAnalytics(analyticsRes || null);
      setSavedJobs(savedRes || []);
    } catch (err) {
      console.error('Failed to load CareerBridge data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, [searchQuery, filterWorkType, filterJobType, filterLocation, filterDepartment]);

  // Handle Application
  const handleApplySubmit = async () => {
    if (!selectedJob) return;
    try {
      const res = await api.applyToJob(selectedJob.id, coverNote);
      setApplyResult(res);
      showToast(`Application submitted successfully! AI Match Score: ${res.match_score}%`);
      setTimeout(() => {
        setApplyResult(null);
        setSelectedJob(null);
        setCoverNote('');
        loadAllData();
      }, 1500);
    } catch (err) {
      showToast('Error submitting application. Please try again.');
    }
  };

  // Toggle Save Job
  const handleToggleSave = async (jobId: string) => {
    try {
      const res = await api.toggleSaveJob(jobId);
      showToast(res.message);
      loadAllData();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Recruiter Status Change
  const handleStageTransition = async (appId: string, newStage: string, reason?: string) => {
    try {
      await api.updateApplicationStatus(appId, newStage, reason);
      showToast(`Candidate stage transitioned to ${newStage.replace('_', ' ').toUpperCase()}`);
      loadAllData();
    } catch (err) {
      showToast('Error updating candidate stage.');
    }
  };

  // Open Notes for an Applicant
  const handleOpenNotes = async (app: any) => {
    setNoteModalApp(app);
    try {
      const notes = await api.getApplicationNotes(app.id);
      setAppNotesList(notes);
    } catch (err) {
      setAppNotesList([]);
    }
  };

  const handleAddNoteSubmit = async () => {
    if (!noteModalApp || !newNoteText.trim()) return;
    try {
      await api.addApplicationNote(noteModalApp.id, newNoteText.trim());
      setNewNoteText('');
      const notes = await api.getApplicationNotes(noteModalApp.id);
      setAppNotesList(notes);
      showToast('Internal recruiter note recorded');
      loadAllData();
    } catch (err) {
      showToast('Error recording note.');
    }
  };

  // Handle Schedule Interview Submit
  const handleScheduleSubmit = async () => {
    if (!interviewModalApplicant) return;
    try {
      await api.scheduleInterview({
        job_id: interviewModalApplicant.job_id,
        candidate_id: interviewModalApplicant.applicant.id,
        application_id: interviewModalApplicant.id,
        title: scheduleData.title,
        interview_type: scheduleData.type,
        scheduled_at: scheduleData.date,
        timezone: scheduleData.timezone,
        meeting_link: scheduleData.meetingLink
      });
      showToast(`Interview scheduled with ${interviewModalApplicant.applicant.name}`);
      setInterviewModalApplicant(null);
      loadAllData();
    } catch (err) {
      showToast('Error scheduling interview.');
    }
  };

  // Handle Referral Submit
  const handleReferralSubmit = async () => {
    if (!referralTargetJob || !referralTargetStudent) {
      showToast('Please select a job and candidate');
      return;
    }
    try {
      await api.createReferral(referralTargetJob, referralTargetStudent, referralNote);
      showToast('Alumni referral voucher issued successfully');
      setShowReferralModal(false);
      loadAllData();
    } catch (err) {
      showToast('Error issuing referral voucher.');
    }
  };

  // Handle Create Job
  const handleCreateJobSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createJob(newJob);
      showToast('Opportunity published to MSEC CareerBridge');
      setShowCreateJob(false);
      loadAllData();
    } catch (err) {
      showToast('Error publishing job.');
    }
  };

  // Handle AI Resume Analysis
  const handleRunResumeAnalyzer = async () => {
    setIsAiLoading(true);
    try {
      const res = await api.aiAnalyzeResume(resumeText, 'AI Systems Engineer (Tokyo Corridor)');
      setAiAnalysisResult(res);
      showToast(`AI Analysis complete! Overall Resume Score: ${res.overall_score}/100`);
    } catch (err) {
      showToast('Error running AI Resume Analysis.');
    } finally {
      setIsAiLoading(false);
    }
  };

  // Handle AI Skill Gap
  const handleRunSkillGap = async (job: Job) => {
    setSkillGapJob(job);
    setIsAiLoading(true);
    try {
      const res = await api.aiAnalyzeSkillGap(job.id);
      setSkillGapResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Handle AI Interview Prep Generator
  const handleRunInterviewPrep = async (title: string, company: string, reqs?: string) => {
    setIsAiLoading(true);
    setInterviewPrepRole({ title, company });
    try {
      const res = await api.aiInterviewPrep(title, company, reqs);
      setInterviewQuestions(res.questions || []);
      showToast(`Generated 5 tailored interview questions for ${company}`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Export Faculty CSV
  const handleExportFacultyReport = () => {
    window.open('http://127.0.0.1:8000/api/v1/career/faculty/export-report', '_blank');
    showToast('Downloading Autonomous Institutional Placement Report (CSV)');
  };

  // Print/Export Resume
  const handlePrintResume = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-12">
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

      {/* 1. CareerBridge Executive Identity Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl p-6 sm:p-8 relative overflow-hidden bg-gradient-to-br from-[#231C12]/95 via-[#1D170E]/95 to-[#151009]/95 border border-[#F5C542]/35 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-2xl space-y-6"
      >
        {/* Ambient Gold Radial Flare & Grid Accent */}
        <div className="absolute right-0 top-0 bottom-0 w-[420px] gold-grid-bg opacity-15 pointer-events-none" />
        <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-[#F5C542]/12 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#E8B838]/5 blur-3xl pointer-events-none" />

        {/* Main Hero Body: Greeting + Telemetry HUD */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left Column */}
          <div className="space-y-4 max-w-3xl flex-1">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-serif font-bold text-[#F4E9CF] tracking-tight leading-tight">
                {activeRole === 'student' && 'Student Career Command & '}
                {activeRole === 'alumni' && 'Alumni Opportunity Desk & '}
                {activeRole === 'faculty' && 'Department Placement Governance & '}
                {activeRole === 'recruiter' && 'Enterprise Recruitment & '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] drop-shadow-[0_2px_15px_rgba(245,197,66,0.3)]">
                  {activeRole === 'student' && 'Opportunity Radar'}
                  {activeRole === 'alumni' && 'Referral Network'}
                  {activeRole === 'faculty' && 'Industry Drives'}
                  {activeRole === 'recruiter' && 'Applicant Tracking (ATS)'}
                </span>
              </h1>

              {/* Dynamic Credentials & Specialization Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                {activeRole === 'student' && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#241B10] border border-[#F5C542]/30 text-[#F5C542] font-mono font-medium">
                      <GraduationCap className="w-3.5 h-3.5 text-[#F5C542]" />
                      Computer Science &amp; Engineering
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-black/40 border border-[#594522]/40 text-[#C8BDA6] font-mono">
                      Class of 2025 · Sem 7
                    </span>
                  </>
                )}
                {activeRole === 'alumni' && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#241B10] border border-[#F5C542]/30 text-[#F5C542] font-mono font-medium">
                      <Award className="w-3.5 h-3.5 text-[#F5C542]" />
                      Senior AI Engineer · Sony AI Tokyo
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-black/40 border border-[#594522]/40 text-[#C8BDA6] font-mono">
                      Class of 2021
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-semibold">
                      <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                      Verified Referral Authority
                    </span>
                  </>
                )}
                {activeRole === 'faculty' && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#241B10] border border-[#F5C542]/30 text-[#F5C542] font-mono font-medium">
                      <Building className="w-3.5 h-3.5 text-[#F5C542]" />
                      CSE &amp; AI Robotics Placement Cell
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-black/40 border border-[#594522]/40 text-[#C8BDA6] font-mono">
                      Autonomous Reg-2023
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      NBA Criterion 5 Lead
                    </span>
                  </>
                )}
                {activeRole === 'recruiter' && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#241B10] border border-[#F5C542]/30 text-[#F5C542] font-mono font-medium">
                      <Briefcase className="w-3.5 h-3.5 text-[#F5C542]" />
                      Sony AI Tokyo &amp; Global Partners
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-black/40 border border-[#594522]/40 text-[#C8BDA6] font-mono">
                      Tier-1 Partner Account
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      Verified Institutional Hirer
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Context Prose per Role */}
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed max-w-2xl">
              {activeRole === 'student' &&
                'Explore verified international recruitment drives, 8-stage ATS application workflows, AI resume analysis, and direct senior alumni referrals synchronized with your MSEC autonomous syllabus.'}
              {activeRole === 'alumni' &&
                'Share corporate openings from your global employer, issue verified referral vouchers to eligible MSEC students, and discover top engineering talent across Tokyo, Bay Area, and Bengaluru corridors.'}
              {activeRole === 'faculty' &&
                'Monitor departmental placement telemetry (94.6% cohort placement rate), coordinate approved campus drives, and generate autonomous NBA Tier-1 and NAAC compliance placement reports with CSV export.'}
              {activeRole === 'recruiter' &&
                'Manage your campus hiring funnel across 8 canonical recruitment stages, evaluate real-time candidate skill match scores, schedule technical interviews, and issue verified institutional job offers.'}
            </p>

            {/* Primary Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAIOrchestrator(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold text-xs shadow-[0_0_25px_rgba(245,197,66,0.35)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-[#141009]" />
                <span>Launch CareerBridge AI Copilot</span>
              </button>

              {['alumni', 'recruiter', 'faculty'].includes(activeRole) && (
                <button
                  type="button"
                  onClick={() => setShowCreateJob(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#1C160E]/90 hover:bg-[#251D12] border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer hover:border-[#F5C542]/60"
                >
                  <Plus className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>
                    {activeRole === 'alumni' ? 'Share Referral Requisition'
                      : activeRole === 'faculty' ? 'Post Placement Drive'
                        : 'Publish Job Listing'}
                  </span>
                </button>
              )}

              {activeRole === 'faculty' && (
                <button
                  type="button"
                  onClick={handleExportFacultyReport}
                  className="px-4 py-2.5 rounded-xl bg-black/60 hover:bg-black/90 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer hover:border-emerald-500/60"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Export Report (CSV)</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Autonomous Career Copilot & Quick Dispatch Hub */}
          <div className="shrink-0 w-full lg:w-[410px] p-5 rounded-2xl bg-gradient-to-b from-[#1C160E]/95 via-[#161009]/95 to-[#100C07]/95 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl flex flex-col justify-between space-y-4">
            {/* Header: Title & Live Pulse Status */}
            <div className="flex items-center justify-between border-b border-[#F5C542]/20 pb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#F5C542] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5C542] animate-pulse" />
                {activeRole === 'student' && 'Autonomous Career Copilot'}
                {activeRole === 'alumni' && 'Alumni Talent Dispatch'}
                {activeRole === 'faculty' && 'Placement Cell Live Command'}
                {activeRole === 'recruiter' && 'Talent Sourcing Radar'}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9.5px] font-mono text-emerald-400 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                LIVE SYNC
              </span>
            </div>

            {/* Middle Section: Radial Progress & Micro KPIs */}
            <div className="p-3.5 rounded-xl bg-black/40 border border-[#F5C542]/20 flex items-center gap-4">
              {/* Circular Gauge */}
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    stroke="rgba(245, 197, 66, 0.15)"
                    strokeWidth="5"
                    fill="transparent"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    stroke="url(#copilotGradient)"
                    strokeWidth="5"
                    fill="transparent"
                    strokeDasharray={163.36}
                    strokeDashoffset={163.36 * (1 - 0.94)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="copilotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F5C542" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs font-bold font-serif text-[#F4E9CF] leading-none">94%</span>
                  <span className="text-[7.5px] font-mono text-[#A69A7D] uppercase mt-0.5 tracking-tighter">Ready</span>
                </div>
              </div>

              {/* Micro KPI Columns */}
              <div className="flex-1 space-y-1.5 text-xs">
                {activeRole === 'student' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">ATS Resume Score</span>
                      <span className="font-mono font-bold text-emerald-400">92 / 100</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Tokyo Track Sync</span>
                      <span className="font-mono font-bold text-[#F5C542]">82% Correlated</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Applications</span>
                      <span className="font-mono font-bold text-[#F4E9CF]">{applications.length} In Review</span>
                    </div>
                  </>
                )}
                {activeRole === 'alumni' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Candidates Referred</span>
                      <span className="font-mono font-bold text-emerald-400">14 (4 Placed)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Live Requisitions</span>
                      <span className="font-mono font-bold text-[#F5C542]">5 Open Drives</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Talent Match</span>
                      <span className="font-mono font-bold text-[#F4E9CF]">94.6% Direct</span>
                    </div>
                  </>
                )}
                {activeRole === 'faculty' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Cohort Placement</span>
                      <span className="font-mono font-bold text-emerald-400">94.6% Placed</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Verified Companies</span>
                      <span className="font-mono font-bold text-[#F5C542]">18 Active Drives</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">NBA Criterion 5.2</span>
                      <span className="font-mono font-bold text-emerald-400">100% Compliant</span>
                    </div>
                  </>
                )}
                {activeRole === 'recruiter' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Applicant Pool</span>
                      <span className="font-mono font-bold text-[#F4E9CF]">{recruiterApplicants.length || 34} Candidates</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Shortlisted</span>
                      <span className="font-mono font-bold text-emerald-400">12 Verified</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#A69A7D]">Conversion Benchmark</span>
                      <span className="font-mono font-bold text-[#F5C542]">24.5% ATS</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Next Action Priority Card */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-[#261A0C] to-[#1A1208] border border-[#F5C542]/25 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-bold text-[#F5C542] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#F5C542]" />
                  Priority Next Action
                </span>
                <span className="text-[9.5px] font-mono text-emerald-400 font-semibold">ACTIONABLE</span>
              </div>
              {activeRole === 'student' && (
                interviews.length > 0 ? (
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div className="min-w-0">
                      <div className="font-bold text-[#F4E9CF] truncate">{interviews[0].title}</div>
                      <div className="text-[10.5px] text-[#A69A7D]">{interviews[0].company} · {new Date(interviews[0].scheduled_at).toLocaleDateString()}</div>
                    </div>
                    <a
                      href={interviews[0].meeting_link}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-[#F5C542] text-[#141009] text-[10.5px] font-bold flex items-center gap-1 shrink-0 hover:brightness-110 cursor-pointer"
                    >
                      <span>Join Meet</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div>
                      <div className="font-bold text-[#F4E9CF]">Sony AI Referral Voucher</div>
                      <div className="text-[10.5px] text-[#A69A7D]">Endorsed by Kenji Sato (MSEC Alumni)</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('explore');
                        setExploreSubView('tracker');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#F5C542] text-[#141009] text-[10.5px] font-bold flex items-center gap-1 shrink-0 hover:brightness-110 cursor-pointer"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )
              )}
              {activeRole === 'alumni' && (
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <div>
                    <div className="font-bold text-[#F4E9CF]">Refer Eligible Students</div>
                    <div className="text-[10.5px] text-[#A69A7D]">3 MSEC seniors match Sony AI requisitions</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowReferralModal(true)}
                    className="px-2.5 py-1 rounded-lg bg-[#F5C542] text-[#141009] text-[10.5px] font-bold shrink-0 hover:brightness-110 cursor-pointer"
                  >
                    Refer
                  </button>
                </div>
              )}
              {activeRole === 'faculty' && (
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <div>
                    <div className="font-bold text-[#F4E9CF]">Autumn Placement Drive Active</div>
                    <div className="text-[10.5px] text-[#A69A7D]">18 companies verified for Tokyo Corridor</div>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportFacultyReport}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500 text-[#141009] text-[10.5px] font-bold shrink-0 hover:brightness-110 cursor-pointer"
                  >
                    Export
                  </button>
                </div>
              )}
              {activeRole === 'recruiter' && (
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <div>
                    <div className="font-bold text-[#F4E9CF]">12 Candidates Shortlisted</div>
                    <div className="text-[10.5px] text-[#A69A7D]">Ready for technical screen scheduling</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCreateJob(true)}
                    className="px-2.5 py-1 rounded-lg bg-[#F5C542] text-[#141009] text-[10.5px] font-bold shrink-0 hover:brightness-110 cursor-pointer"
                  >
                    + Job
                  </button>
                </div>
              )}
            </div>

            {/* Quick 1-Click Launch Bar */}
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {activeRole === 'student' && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('resume_suite');
                      setResumeSuiteMode('analyzer');
                    }}
                    className="p-2 rounded-xl bg-black/50 hover:bg-[#251B0E] border border-[#F5C542]/20 hover:border-[#F5C542]/50 text-center transition-all cursor-pointer group"
                  >
                    <Cpu className="w-3.5 h-3.5 text-[#F5C542] mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-semibold text-[#C8BDA6] group-hover:text-[#F4E9CF] block leading-tight">ATS Audit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('skill_gap')}
                    className="p-2 rounded-xl bg-black/50 hover:bg-[#251B0E] border border-[#F5C542]/20 hover:border-[#F5C542]/50 text-center transition-all cursor-pointer group"
                  >
                    <Target className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-semibold text-[#C8BDA6] group-hover:text-[#F4E9CF] block leading-tight">Skill Gap</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('explore');
                      setExploreSubView('all');
                    }}
                    className="p-2 rounded-xl bg-black/50 hover:bg-[#251B0E] border border-[#F5C542]/20 hover:border-[#F5C542]/50 text-center transition-all cursor-pointer group"
                  >
                    <Search className="w-3.5 h-3.5 text-[#F5C542] mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-semibold text-[#C8BDA6] group-hover:text-[#F4E9CF] block leading-tight">Jobs Hub</span>
                  </button>
                </>
              )}
              {activeRole !== 'student' && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('explore');
                      setExploreSubView('all');
                    }}
                    className="p-2 rounded-xl bg-black/50 hover:bg-[#251B0E] border border-[#F5C542]/20 hover:border-[#F5C542]/50 text-center transition-all cursor-pointer group"
                  >
                    <Search className="w-3.5 h-3.5 text-[#F5C542] mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-semibold text-[#C8BDA6] group-hover:text-[#F4E9CF] block leading-tight">Explore</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeRole === 'alumni') setShowReferralModal(true);
                      else if (activeRole === 'faculty') handleExportFacultyReport();
                      else setShowCreateJob(true);
                    }}
                    className="p-2 rounded-xl bg-black/50 hover:bg-[#251B0E] border border-[#F5C542]/20 hover:border-[#F5C542]/50 text-center transition-all cursor-pointer group"
                  >
                    <Plus className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-semibold text-[#C8BDA6] group-hover:text-[#F4E9CF] block leading-tight">Action</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className="p-2 rounded-xl bg-black/50 hover:bg-[#251B0E] border border-[#F5C542]/20 hover:border-[#F5C542]/50 text-center transition-all cursor-pointer group"
                  >
                    <TrendingUp className="w-3.5 h-3.5 text-[#F5C542] mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-semibold text-[#C8BDA6] group-hover:text-[#F4E9CF] block leading-tight">Analytics</span>
                  </button>
                </>
              )}
            </div>

            {/* Bottom Security / Autonomous Engine Footer */}
            <div className="pt-2 border-t border-[#F5C542]/15 flex items-center justify-between text-[10px] font-mono text-[#A69A7D]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Gemini 2.5 Placement Agent
              </span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Autonomous Sync
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Streamlined Workflow Navigation Dock */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="rounded-2xl p-2 sm:p-2.5 bg-[#17120A]/90 border border-[#F5C542]/25 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-[#F5C542]/5 to-transparent blur-2xl pointer-events-none" />

        {/* The Tabs Container & Live Telemetry Balance */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          {/* Navigation Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* STUDENT TABS (Consolidated Ecosystem: 6 Core Hubs with Semantic Telemetry) */}
            {activeRole === 'student' &&
              [
                { id: 'overview', label: 'Career Overview', icon: TrendingUp, badge: '94% READY', semanticData: 'Tokyo Pathway' },
                { id: 'explore', label: 'Explore Jobs', icon: Search, badge: jobs.length > 0 ? `${jobs.length} ACTIVE` : '12 ACTIVE', semanticData: '3 AI Matched' },
                { id: 'resume_suite', label: 'AI Resume Suite', icon: Sparkles, badge: 'ATS 92', semanticData: 'Vector Studio' },
                { id: 'skill_gap', label: 'Skill Gap Analysis', icon: Target, badge: '88% FIT', semanticData: '2 Priority Gaps' },
                { id: 'interview_prep', label: 'Interview Preparation', icon: HelpCircle, badge: '4 MOCKS', semanticData: 'Meet Launcher' },
                { id: 'profile', label: 'Career Profile', icon: GraduationCap, badge: '8.94 CGPA', semanticData: 'STD-2024-042' }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2.5 group ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#120D05] shadow-[0_4px_18px_rgba(245,197,66,0.32)] ring-1 ring-[#FFF2B2]/40 scale-[1.02]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04] active:scale-[0.98]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-colors shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#A89D88] group-hover:text-[#F5C542]'}`} />
                    <div className="flex flex-col items-start leading-tight">
                      <div className="flex items-center gap-1.5">
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded transition-colors ${
                              isCurrent
                                ? 'bg-black/25 text-[#120D05]'
                                : 'bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/25'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </div>
                      {tab.semanticData && (
                        <span
                          className={`text-[9px] font-mono transition-opacity flex items-center gap-1 mt-0.5 ${
                            isCurrent ? 'text-[#120D05]/80 font-medium' : 'text-[#A89D88]/70 group-hover:text-[#F5C542]/80'
                          }`}
                        >
                          <span className={`w-1 h-1 rounded-full ${isCurrent ? 'bg-[#120D05]' : 'bg-emerald-400'}`} />
                          {tab.semanticData}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

            {/* ALUMNI TABS (11 Required Views with Semantic Telemetry) */}
            {activeRole === 'alumni' &&
              [
                { id: 'overview', label: 'Career Overview', icon: TrendingUp, badge: 'ALM-2024-012', semanticData: 'Senior AI Lead' },
                { id: 'explore', label: 'Explore Opportunities', icon: Search, badge: '38 ROLES', semanticData: 'Tokyo / Global' },
                { id: 'recommended', label: 'Recommended Jobs', icon: Sparkles, badge: '96% FIT', semanticData: 'Staff AI Reqs' },
                { id: 'applications', label: 'My Applications', icon: FileText, badge: applications.length > 0 ? `${applications.length} APPS` : '2 APPS', semanticData: 'Executive Tier' },
                { id: 'profile', label: 'My Professional Profile', icon: Award, badge: 'VERIFIED', semanticData: 'Batch 2019' },
                { id: 'portfolio', label: 'Resume & Portfolio', icon: Layers, badge: 'PORTFOLIO', semanticData: 'Patents & Git' },
                { id: 'post_job', label: 'Post a Job', icon: Plus, badge: 'FAST TRACK', semanticData: 'MSEC Referral' },
                { id: 'refer_alumni', label: 'Refer Alumni', icon: UserCheck, badge: 'HOT', semanticData: '12 Vouchers' },
                { id: 'talent', label: 'Talent Discovery', icon: Users, badge: '250 POOL', semanticData: 'Vector Search' },
                { id: 'my_listings', label: 'My Job Listings', icon: Briefcase, badge: jobs.length > 0 ? `${jobs.length} LIVE` : '4 LIVE', semanticData: '34 Applicants' },
                { id: 'hiring_activity', label: 'Hiring Activity', icon: BarChart3, badge: '92% FILL', semanticData: 'Q4 Placement' }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2.5 group ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#120D05] shadow-[0_4px_18px_rgba(245,197,66,0.32)] ring-1 ring-[#FFF2B2]/40 scale-[1.02]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04] active:scale-[0.98]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-colors shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#A89D88] group-hover:text-[#F5C542]'}`} />
                    <div className="flex flex-col items-start leading-tight">
                      <div className="flex items-center gap-1.5">
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded transition-colors ${
                              isCurrent
                                ? 'bg-black/25 text-[#120D05]'
                                : 'bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/25'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </div>
                      {tab.semanticData && (
                        <span
                          className={`text-[9px] font-mono transition-opacity flex items-center gap-1 mt-0.5 ${
                            isCurrent ? 'text-[#120D05]/80 font-medium' : 'text-[#A89D88]/70 group-hover:text-[#F5C542]/80'
                          }`}
                        >
                          <span className={`w-1 h-1 rounded-full ${isCurrent ? 'bg-[#120D05]' : 'bg-emerald-400'}`} />
                          {tab.semanticData}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

            {/* FACULTY TABS (10 Required Views with Semantic Telemetry) */}
            {activeRole === 'faculty' &&
              [
                { id: 'overview', label: 'Career Overview', icon: TrendingUp, badge: 'FAC-2024-008', semanticData: 'CSE HoD Office' },
                { id: 'dept_opportunities', label: 'Department Opportunities', icon: Briefcase, badge: '42 DRIVES', semanticData: 'Tier-1 MNCs' },
                { id: 'placement_insights', label: 'Student Placement Insights', icon: BarChart3, badge: '91.4%', semanticData: 'Batch 2025' },
                { id: 'eligible_students', label: 'Eligible Students', icon: GraduationCap, badge: '250 POOL', semanticData: 'CGPA > 7.5' },
                { id: 'internships', label: 'Internship Opportunities', icon: Clock, badge: '68 PPOs', semanticData: 'Summer Cycle' },
                { id: 'activities', label: 'Placement Activities', icon: Calendar, badge: '6 SYNC', semanticData: 'Weekly Reviews' },
                { id: 'recruitment_drives', label: 'Recruitment Drives', icon: Target, badge: '8 ON-CAMPUS', semanticData: 'Tokyo / Global' },
                { id: 'industry_connections', label: 'Industry Connections', icon: Building, badge: '34 MoUs', semanticData: 'Global Consortia' },
                { id: 'skill_insights', label: 'Department Skill Insights', icon: Cpu, badge: 'CUDA/AI', semanticData: 'Curriculum Fit' },
                { id: 'placement_reports', label: 'Placement Reports', icon: FileCheck, badge: 'CSV/PDF', semanticData: 'Institutional' }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2.5 group ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#120D05] shadow-[0_4px_18px_rgba(245,197,66,0.32)] ring-1 ring-[#FFF2B2]/40 scale-[1.02]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04] active:scale-[0.98]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-colors shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#A89D88] group-hover:text-[#F5C542]'}`} />
                    <div className="flex flex-col items-start leading-tight">
                      <div className="flex items-center gap-1.5">
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded transition-colors ${
                              isCurrent
                                ? 'bg-black/25 text-[#120D05]'
                                : 'bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/25'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </div>
                      {tab.semanticData && (
                        <span
                          className={`text-[9px] font-mono transition-opacity flex items-center gap-1 mt-0.5 ${
                            isCurrent ? 'text-[#120D05]/80 font-medium' : 'text-[#A89D88]/70 group-hover:text-[#F5C542]/80'
                          }`}
                        >
                          <span className={`w-1 h-1 rounded-full ${isCurrent ? 'bg-[#120D05]' : 'bg-emerald-400'}`} />
                          {tab.semanticData}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

            {/* RECRUITER TABS (11 Required Views with Semantic Telemetry) */}
            {activeRole === 'recruiter' &&
              [
                { id: 'overview', label: 'Hiring Overview', icon: TrendingUp, badge: 'REC-MNC-001', semanticData: 'Sony AI Tokyo' },
                { id: 'post_job', label: 'Post a Job', icon: Plus, badge: 'INSTANT', semanticData: 'AI Match Feed' },
                { id: 'my_listings', label: 'My Job Listings', icon: Briefcase, badge: jobs.length > 0 ? `${jobs.length} LIVE` : '12 ROLES', semanticData: 'Tokyo AI Track' },
                { id: 'applicant_management', label: 'Applicant Management', icon: Users, badge: recruiterApplicants.length > 0 ? `${recruiterApplicants.length} APPS` : '88 APPS', semanticData: 'Ranked & Vetted' },
                { id: 'talent', label: 'Talent Search', icon: Search, badge: '250 POOL', semanticData: 'Semantic Search' },
                { id: 'shortlisted', label: 'Shortlisted Candidates', icon: CheckCircle2, badge: '14 FINAL', semanticData: 'Round 2 Ready' },
                { id: 'interview_management', label: 'Interview Management', icon: Calendar, badge: interviews.length > 0 ? `${interviews.length} ACTIVE` : '6 MEETS', semanticData: 'Google Meet' },
                { id: 'assessments', label: 'Assessments', icon: Cpu, badge: 'PROCTORED', semanticData: 'CUDA / PyTorch' },
                { id: 'analytics', label: 'Recruitment Analytics', icon: BarChart3, badge: '94.2%', semanticData: 'Conversion Rate' },
                { id: 'company_profile', label: 'Company Profile', icon: Building, badge: 'TIER-1', semanticData: 'Tokyo HQ' },
                { id: 'settings', label: 'Hiring Settings', icon: ShieldCheck, badge: 'RBAC', semanticData: 'Zero Trust' }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2.5 group ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#120D05] shadow-[0_4px_18px_rgba(245,197,66,0.32)] ring-1 ring-[#FFF2B2]/40 scale-[1.02]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04] active:scale-[0.98]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-colors shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#A89D88] group-hover:text-[#F5C542]'}`} />
                    <div className="flex flex-col items-start leading-tight">
                      <div className="flex items-center gap-1.5">
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded transition-colors ${
                              isCurrent
                                ? 'bg-black/25 text-[#120D05]'
                                : 'bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/25'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </div>
                      {tab.semanticData && (
                        <span
                          className={`text-[9px] font-mono transition-opacity flex items-center gap-1 mt-0.5 ${
                            isCurrent ? 'text-[#120D05]/80 font-medium' : 'text-[#A89D88]/70 group-hover:text-[#F5C542]/80'
                          }`}
                        >
                          <span className={`w-1 h-1 rounded-full ${isCurrent ? 'bg-[#120D05]' : 'bg-emerald-400'}`} />
                          {tab.semanticData}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
          </div>

          {/* Right-Side Telemetry Indicator to eliminate empty space */}
          <div className="hidden xl:flex items-center gap-3 px-3.5 py-2 rounded-xl bg-black/40 border border-[#F5C542]/15 text-xs text-[#A89D88]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono text-[#E6DCB8]">
                {activeRole === 'student' ? '6 Hubs Synchronized' : `${activeRole.toUpperCase()} Console`}
              </span>
            </div>
            <div className="w-px h-3.5 bg-white/10" />
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>RBAC Verified</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. DYNAMIC ROLE DASHBOARD CONTENT */}

      {/* =========================================================================
          STUDENT VIEW IMPLEMENTATION
         ========================================================================= */}
      {activeRole === 'student' && (
        <div className="space-y-6">
          {/* TAB 1: Career Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Telemetry Indicator Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D]/95 to-[#140F08]/95 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-[#A69A7D]">
                    <span>Career Readiness</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold">TOP 5%</span>
                  </div>
                  <div className="my-2">
                    <div className="text-3xl font-serif font-bold text-[#F4E9CF]">88%</div>
                    <div className="text-[11px] text-[#A69A7D] mt-0.5">Target: Tokyo AI Systems Track</div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-[#F5C542] w-[88%]" />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D]/95 to-[#140F08]/95 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-[#A69A7D]">
                    <span>Resume Optimization</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] font-mono text-[10px] font-bold">ATS 92/100</span>
                  </div>
                  <div className="my-2">
                    <div className="text-3xl font-serif font-bold text-[#F4E9CF]">92%</div>
                    <div className="text-[11px] text-[#A69A7D] mt-0.5">CUDA &amp; Capstone Quantified</div>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('resume_suite');
                      setResumeSuiteMode('analyzer');
                    }}
                    className="text-[11px] font-mono text-[#F5C542] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Run AI Re-check</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D]/95 to-[#140F08]/95 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-[#A69A7D]">
                    <span>Active Applications</span>
                    <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400 font-mono text-[10px] font-bold">2 IN PIPELINE</span>
                  </div>
                  <div className="my-2">
                    <div className="text-3xl font-serif font-bold text-[#F4E9CF]">{applications.length} Active</div>
                    <div className="text-[11px] text-[#A69A7D] mt-0.5">Sony AI &amp; DeepMind Fellow</div>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('explore');
                      setExploreSubView('tracker');
                    }}
                    className="text-[11px] font-mono text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>View 8-Stage Tracker ({applications.length})</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D]/95 to-[#140F08]/95 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-[#A69A7D]">
                    <span>Alumni Referral Vouchers</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold">1 ACCEPTED</span>
                  </div>
                  <div className="my-2">
                    <div className="text-3xl font-serif font-bold text-[#F5C542]">Kenji Sato</div>
                    <div className="text-[11px] text-[#A69A7D] mt-0.5">Sony AI Tokyo Direct Voucher</div>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Technical Interview Fast-Track</span>
                  </div>
                </div>
              </div>

              {/* Recommended Jobs & Upcoming Interviews */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left 7 Cols: Recommended Jobs */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#F5C542]" />
                      AI Recommended Jobs (Tokyo &amp; Global AI Track)
                    </h3>
                    <button
                      onClick={() => setActiveTab('explore')}
                      className="text-xs text-[#F5C542] hover:underline font-semibold"
                    >
                      View All {jobs.length} Opportunities →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {jobs.slice(0, 3).map(j => (
                      <div
                        key={j.id}
                        className="p-4 rounded-2xl bg-gradient-to-b from-[#20180D]/90 to-[#140F08]/90 border border-[#F5C542]/20 hover:border-[#F5C542]/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <img
                            src={j.company_logo}
                            alt={j.company}
                            className="w-11 h-11 rounded-xl object-cover border border-[#F5C542]/30 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-[#F4E9CF] truncate">{j.title}</h4>
                              <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-mono font-bold">
                                {j.match_score || 94}% MATCH
                              </span>
                            </div>
                            <div className="text-xs text-[#D6AD55] mt-0.5">{j.company} · {j.location}</div>
                            <div className="text-[11px] font-mono text-[#A69A7D] mt-1 flex flex-wrap gap-1">
                              {j.requirements.slice(0, 4).map((r, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded bg-black/40 border border-[#594522]/30 text-[#C8BDA6]">
                                  {r}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                          <button
                            onClick={() => handleToggleSave(j.id)}
                            className="p-2 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#A69A7D] hover:text-[#F5C542] transition-colors"
                          >
                            {j.is_saved ? <BookmarkCheck className="w-4 h-4 text-[#F5C542]" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => setSelectedJob(j)}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                          >
                            {j.has_applied ? 'Applied' : 'Apply Now'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 5 Cols: Upcoming Interviews & Placement Notice */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#F5C542]" />
                      Upcoming Technical Screens
                    </h3>
                    <span className="text-xs font-mono text-emerald-400 font-bold">LIVE SYNC</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-b from-[#20180D]/90 to-[#140F08]/90 border border-[#F5C542]/25 space-y-3">
                    {interviews.length > 0 ? (
                      interviews.map(i => (
                        <div key={i.id} className="p-3 rounded-xl bg-black/50 border border-[#F5C542]/20 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#F4E9CF]">{i.company}</span>
                            <span className="px-2 py-0.5 rounded text-[9.5px] font-mono font-bold bg-emerald-500/15 text-emerald-400">
                              ROUND 1 SCREEN
                            </span>
                          </div>
                          <div className="text-xs text-[#D6AD55]">{i.title}</div>
                          <div className="text-[11px] font-mono text-[#A69A7D] flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-[#F5C542]" />
                            <span>{new Date(i.scheduled_at).toLocaleDateString()} at {new Date(i.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({i.timezone})</span>
                          </div>
                          <div className="pt-1 flex items-center justify-between">
                            <a
                              href={i.meeting_link}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1 rounded-lg bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center gap-1.5"
                            >
                              <span>Join Google Meet</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <button
                              onClick={() => {
                                setActiveTab('interview_prep');
                                handleRunInterviewPrep(i.title, i.company);
                              }}
                              className="text-[11px] text-[#F5C542] hover:underline"
                            >
                              Practice Prep Bank →
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-[#A69A7D]">No interviews scheduled at this time.</p>
                    )}
                  </div>

                  {/* Institutional Placement Announcements Banner */}
                  <div className="p-4 rounded-2xl bg-[#1C160E] border border-[#F5C542]/20 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#F5C542] font-bold flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-[#F5C542]" />
                        MSEC Placement Cell Notice
                      </span>
                      <span className="text-[#A69A7D] text-[10px] font-mono">AUTUMN 2026</span>
                    </div>
                    {announcements.slice(0, 1).map(ann => (
                      <div key={ann.id}>
                        <div className="text-xs font-bold text-[#F4E9CF]">{ann.title}</div>
                        <p className="text-[11px] text-[#A69A7D] mt-1 leading-relaxed line-clamp-2">
                          {ann.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Explore Jobs Hub (Consolidated Opportunities, Recommended, Internships, Application Tracker & Saved Jobs) */}
          {(activeTab === 'explore' || activeTab === 'recommended' || activeTab === 'internships' || activeTab === 'tracker' || activeTab === 'applications' || activeTab === 'saved_jobs') && (
            <div className="space-y-5">
              {/* Explore Jobs Sub-Navigation Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/20">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: 'All Opportunities', count: jobs.length, icon: Search },
                    { id: 'recommended', label: 'Recommended Jobs', badge: 'AI MATCH', icon: Sparkles },
                    { id: 'internships', label: 'Internships', count: jobs.filter(j => j.job_type === 'internship').length, icon: Clock },
                    { id: 'tracker', label: 'Application Tracker', count: applications.length, badge: '8 STAGES', icon: Radio },
                    { id: 'saved', label: 'Saved Jobs', count: savedJobs.length, icon: Bookmark }
                  ].map(tab => {
                    const isSubActive = (activeTab === 'explore' && exploreSubView === tab.id) ||
                      (activeTab === 'recommended' && tab.id === 'recommended') ||
                      (activeTab === 'internships' && tab.id === 'internships') ||
                      ((activeTab === 'tracker' || activeTab === 'applications') && tab.id === 'tracker') ||
                      (activeTab === 'saved_jobs' && tab.id === 'saved');
                    const SubIcon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveTab('explore');
                          setExploreSubView(tab.id as any);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                          isSubActive
                            ? 'bg-[#F5C542] text-[#141009] font-bold shadow-[0_0_12px_rgba(245,197,66,0.3)]'
                            : 'bg-black/40 text-[#C8BDA6] border border-[#F5C542]/15 hover:text-[#F4E9CF] hover:bg-black/60'
                        }`}
                      >
                        <SubIcon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                        {tab.count !== undefined && (
                          <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                            isSubActive ? 'bg-black/25 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'
                          }`}>
                            {tab.count}
                          </span>
                        )}
                        {tab.badge && (
                          <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full ${
                            isSubActive ? 'bg-black/25 text-[#141009]' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          }`}>
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="text-[11px] font-mono text-[#A69A7D] px-2 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Autonomous Opportunity Feed Active</span>
                </div>
              </div>

              {/* Sub-view: Application Tracker & 8-Stage ATS Pipeline */}
              {((activeTab === 'explore' && exploreSubView === 'tracker') || activeTab === 'tracker' || activeTab === 'applications') && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                        <Radio className="w-4 h-4 text-[#F5C542] animate-pulse" />
                        Application Tracker &amp; 8-Stage ATS Pipeline
                      </h3>
                      <p className="text-xs text-[#A69A7D]">Tracking real-time status across all 8 verified institutional recruitment milestones.</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono text-emerald-400 font-bold">
                      {applications.length} ACTIVE APPLICATIONS
                    </span>
                  </div>

                  {applications.length > 0 ? (
                    <div className="space-y-4">
                      {applications.map(app => {
                        const stages = [
                          { id: 'applied', label: 'Applied' },
                          { id: 'under_review', label: 'Resume Review' },
                          { id: 'shortlisted', label: 'Shortlisted' },
                          { id: 'assessment', label: 'Assessment' },
                          { id: 'interview_scheduled', label: 'Interview Scheduled' },
                          { id: 'selected', label: 'Selected / Offer' },
                        ];

                        const getStageIdx = (st: string) => {
                          const map: Record<string, number> = {
                            applied: 0,
                            submitted: 0,
                            under_review: 1,
                            shortlisted: 2,
                            assessment: 3,
                            interview_scheduled: 4,
                            selected: 5,
                            rejected: -1,
                            withdrawn: -2
                          };
                          return map[st] ?? 0;
                        };

                        const currentIdx = getStageIdx(app.status);

                        return (
                          <div
                            key={app.id}
                            className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D]/95 to-[#140F08]/95 border border-[#F5C542]/25 space-y-4 shadow-xl"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="text-base font-bold text-[#F4E9CF]">{app.job_title}</h4>
                                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                                    {app.company}
                                  </span>
                                </div>
                                <div className="text-xs text-[#A69A7D] mt-0.5">Applied on: {new Date(app.applied_at).toLocaleDateString()} · Location: {app.location}</div>
                              </div>

                              <div className="flex items-center gap-3">
                                <span className="text-xs font-mono text-emerald-400 font-bold">
                                  Match Score: {app.match_score}%
                                </span>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold uppercase ${app.status === 'rejected' ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                                  : app.status === 'selected' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                    : 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/40'
                                  }`}>
                                  {app.status.replace('_', ' ')}
                                </span>
                              </div>
                            </div>

                            {/* 8-Stage Progress Stepper */}
                            <div className="pt-2">
                              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                                {stages.map((st, sIdx) => {
                                  const isCompleted = currentIdx >= sIdx;
                                  const isCurrent = currentIdx === sIdx;
                                  return (
                                    <div
                                      key={st.id}
                                      className={`p-2.5 rounded-xl border text-center transition-all ${isCurrent
                                        ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542] shadow-[0_0_10px_rgba(245,197,66,0.2)]'
                                        : isCompleted
                                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                                          : 'bg-black/30 border-[#594522]/20 text-[#A69A7D]'
                                        }`}
                                    >
                                      <div className="text-[10px] font-mono font-bold">STAGE 0{sIdx + 1}</div>
                                      <div className="text-xs font-semibold mt-0.5">{st.label}</div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Interview Details if Present */}
                            {app.interview && (
                              <div className="p-3.5 rounded-xl bg-black/50 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                                <div>
                                  <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                                    Technical Interview Confirmed: {app.interview.title}
                                  </span>
                                  <span className="text-[11px] text-[#A69A7D] mt-0.5 block">
                                    Scheduled for {new Date(app.interview.scheduled_at).toLocaleString()} ({app.interview.timezone})
                                  </span>
                                </div>
                                <a
                                  href={app.interview.meeting_link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="px-3 py-1.5 rounded-lg bg-emerald-500 text-[#141009] font-bold shrink-0 text-xs flex items-center gap-1.5"
                                >
                                  <span>Open Meet Room</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            )}

                            {/* Match Reasons */}
                            <div className="text-xs text-[#A69A7D] bg-black/40 p-3 rounded-xl border border-[#594522]/20">
                              <strong className="text-[#D6AD55]">AI Match Rationale: </strong>
                              {app.match_reasons}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-8 rounded-2xl bg-black/40 border border-[#F5C542]/20 text-center space-y-2">
                      <Radio className="w-8 h-8 text-[#A69A7D] mx-auto" />
                      <div className="text-sm font-bold text-[#F4E9CF]">No active applications tracked yet</div>
                      <p className="text-xs text-[#A69A7D]">Browse opportunities below and click "Apply" to submit your verified profile.</p>
                      <button
                        onClick={() => setExploreSubView('all')}
                        className="mt-2 px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold cursor-pointer"
                      >
                        Browse All Opportunities
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Sub-view: Saved Jobs */}
              {((activeTab === 'explore' && exploreSubView === 'saved') || activeTab === 'saved_jobs') && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                        <Bookmark className="w-4 h-4 text-[#F5C542]" />
                        Saved &amp; Bookmarked Opportunities ({savedJobs.length})
                      </h3>
                      <p className="text-xs text-[#A69A7D]">Quickly access your shortlisted roles and submit when ready.</p>
                    </div>
                  </div>

                  {savedJobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {savedJobs.map(s => (
                        <div key={s.saved_id} className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="text-sm font-bold text-[#F4E9CF]">{s.job.title}</h4>
                              <button onClick={() => handleToggleSave(s.job.id)} className="text-[#F5C542] cursor-pointer">
                                <BookmarkCheck className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="text-xs text-[#D6AD55] mt-0.5">{s.job.company} · {s.job.location}</div>
                            <div className="text-xs font-mono text-emerald-400 mt-2">{s.job.salary_range}</div>
                          </div>
                          <button
                            onClick={() => setSelectedJob(s.job)}
                            className="w-full py-2 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer"
                          >
                            Apply Now
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 rounded-2xl bg-black/40 border border-[#F5C542]/20 text-center space-y-2">
                      <Bookmark className="w-8 h-8 text-[#A69A7D] mx-auto" />
                      <div className="text-sm font-bold text-[#F4E9CF]">No saved jobs yet</div>
                      <p className="text-xs text-[#A69A7D]">Click the bookmark icon on any opportunity card to save it for easy access.</p>
                      <button
                        onClick={() => setExploreSubView('all')}
                        className="mt-2 px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold cursor-pointer"
                      >
                        Explore Opportunities
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Sub-views: All, Recommended, Internships (Filter Bar + Job Cards) */}
              {(exploreSubView === 'all' || exploreSubView === 'recommended' || exploreSubView === 'internships' || activeTab === 'recommended' || activeTab === 'internships') && (
                <div className="space-y-4">
                  {/* Context Banner for Recommended & Internships */}
                  {(exploreSubView === 'recommended' || activeTab === 'recommended') && (
                    <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#2A1E0E] via-[#21180D] to-[#1C160E] border border-[#F5C542]/30 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5">
                        <Sparkles className="w-4 h-4 text-[#F5C542] shrink-0" />
                        <div>
                          <span className="font-bold text-[#F4E9CF]">AI Recommended Opportunities (Tokyo &amp; Global AI Track)</span>
                          <span className="text-[11px] text-[#A69A7D] block">Filtered for 85%+ alignment with verified competencies in PyTorch, CUDA, and distributed inference.</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#F5C542]/15 text-[#F5C542] font-mono text-[10px] font-bold shrink-0">
                        85%+ MATCH
                      </span>
                    </div>
                  )}

                  {(exploreSubView === 'internships' || activeTab === 'internships') && (
                    <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#2A1E0E] via-[#21180D] to-[#1C160E] border border-[#F5C542]/30 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#F5C542] shrink-0" />
                        <div>
                          <span className="font-bold text-[#F4E9CF]">Student Internships &amp; Research Fellowships</span>
                          <span className="text-[11px] text-[#A69A7D] block">Pre-screened roles eligible for institutional academic credit, mentorship vouchers, and monthly stipends.</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold shrink-0">
                        ACADEMIC CREDIT
                      </span>
                    </div>
                  )}

                  {/* Filter Bar */}
                  <div className="p-4 rounded-2xl bg-[#20180D]/90 border border-[#F5C542]/20 flex flex-wrap gap-3 items-center justify-between">
                    <div className="flex-1 min-w-[240px] relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A69A7D]" />
                      <input
                        type="text"
                        placeholder="Search by job title, company (Sony AI, DeepMind), or skills (CUDA, PyTorch)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF] text-xs focus:outline-none focus:border-[#F5C542]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <select
                        value={filterWorkType}
                        onChange={(e) => setFilterWorkType(e.target.value)}
                        className="px-3 py-2 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#C8BDA6] focus:outline-none"
                      >
                        <option value="all">Work Mode: All</option>
                        <option value="remote">Remote</option>
                        <option value="hybrid">Hybrid</option>
                        <option value="onsite">On-Site</option>
                      </select>

                      <select
                        value={filterJobType}
                        onChange={(e) => setFilterJobType(e.target.value)}
                        className="px-3 py-2 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#C8BDA6] focus:outline-none"
                      >
                        <option value="all">Type: All</option>
                        <option value="full-time">Full-Time</option>
                        <option value="internship">Internship</option>
                      </select>

                      <select
                        value={filterLocation}
                        onChange={(e) => setFilterLocation(e.target.value)}
                        className="px-3 py-2 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#C8BDA6] focus:outline-none"
                      >
                        <option value="all">Location: All</option>
                        <option value="Tokyo">Tokyo Corridor</option>
                        <option value="London">London / Europe</option>
                        <option value="Bengaluru">Bengaluru Hub</option>
                        <option value="San Francisco">San Francisco</option>
                      </select>
                    </div>
                  </div>

                  {/* Jobs Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {jobs
                      .filter(j => {
                        if (exploreSubView === 'internships' || activeTab === 'internships') {
                          return j.job_type === 'internship';
                        }
                        if (exploreSubView === 'recommended' || activeTab === 'recommended') {
                          return (j.match_score || 0) >= 85;
                        }
                        return true;
                      })
                      .map(j => (
                        <div
                          key={j.id}
                          className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D]/95 via-[#1A130A]/95 to-[#140F08]/95 border border-[#F5C542]/25 hover:border-[#F5C542]/65 transition-all flex flex-col justify-between space-y-4 group"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={j.company_logo}
                                  alt={j.company}
                                  className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/30 shrink-0"
                                />
                                <div>
                                  <h4 className="text-sm font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors leading-tight">
                                    {j.title}
                                  </h4>
                                  <div className="text-xs text-[#D6AD55] mt-0.5">{j.company}</div>
                                </div>
                              </div>
                              <button
                                onClick={() => handleToggleSave(j.id)}
                                className="p-1.5 rounded-lg bg-black/50 border border-[#F5C542]/20 text-[#A69A7D] hover:text-[#F5C542] cursor-pointer"
                              >
                                {j.is_saved ? <BookmarkCheck className="w-4 h-4 text-[#F5C542]" /> : <Bookmark className="w-4 h-4" />}
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] font-mono">
                              <span className="px-2 py-0.5 rounded bg-black/50 border border-[#594522]/30 text-[#C8BDA6] flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-[#F5C542]" />
                                {j.location}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
                                {j.salary_range}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-black/50 border border-[#594522]/30 text-[#D6AD55] uppercase">
                                {j.work_type}
                              </span>
                            </div>

                            <p className="text-xs text-[#A69A7D] mt-2.5 line-clamp-2 leading-relaxed">
                              {j.description}
                            </p>

                            <div className="flex flex-wrap gap-1 mt-3">
                              {j.requirements.slice(0, 4).map((r, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#2C2112] text-[#D6AD55] border border-[#F5C542]/20">
                                  {r}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-[#F5C542]/15 flex items-center justify-between">
                            <div className="text-xs">
                              <span className="text-[#A69A7D]">Match: </span>
                              <span className="text-emerald-400 font-mono font-bold">{j.match_score || 88}%</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleRunSkillGap(j)}
                                className="px-2.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/25 text-[#F5C542] text-xs font-semibold hover:bg-black/70 cursor-pointer"
                              >
                                Skill Gap
                              </button>
                              <button
                                onClick={() => setSelectedJob(j)}
                                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer"
                              >
                                {j.has_applied ? 'Applied' : 'Apply'}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Unified AI Resume & Structured Builder Suite */}
          {(activeTab === 'resume_suite' || activeTab === 'resume_analyzer' || activeTab === 'resume_builder') && (
            <div className="space-y-6">
              {/* Header with Mode Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#1C160E] border border-[#F5C542]/20">
                <div>
                  <h3 className="text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#F5C542]" />
                    AI Resume Intelligence &amp; Structured Builder Suite
                  </h3>
                  <p className="text-xs text-[#A69A7D]">
                    Unified career studio: Deep ATS Intelligence, keyword optimization, and institutional PDF export.
                  </p>
                </div>

                {/* Mode Selector */}
                <div className="flex items-center rounded-xl bg-black/50 border border-[#F5C542]/25 p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setResumeSuiteMode('analyzer')}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-all cursor-pointer ${
                      resumeSuiteMode === 'analyzer' && activeTab !== 'resume_builder'
                        ? 'bg-[#F5C542] text-[#141009] font-bold shadow-sm'
                        : 'text-[#C8BDA6] hover:text-[#F4E9CF]'
                    }`}
                  >
                    <FileSearch className="w-3.5 h-3.5" />
                    <span>AI Resume Analyzer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeSuiteMode('builder')}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-all cursor-pointer ${
                      resumeSuiteMode === 'builder' || activeTab === 'resume_builder'
                        ? 'bg-[#F5C542] text-[#141009] font-bold shadow-sm'
                        : 'text-[#C8BDA6] hover:text-[#F4E9CF]'
                    }`}
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Resume Builder &amp; PDF</span>
                  </button>
                </div>
              </div>

              {/* MODE 1: AI Resume Analyzer */}
              {((resumeSuiteMode === 'analyzer' && activeTab !== 'resume_builder') || activeTab === 'resume_analyzer') && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                        <FileSearch className="w-4 h-4 text-[#F5C542]" />
                        Deep ATS Scoring &amp; Tokyo Pathway Alignment
                      </h4>
                      <p className="text-xs text-[#A69A7D]">Deep analysis of structure, keywords, quantitative metrics, and role alignment.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const syncedMarkdown = `# ${builderData.fullName}\nEmail: ${builderData.email} | Phone: ${builderData.phone}\nDepartment: ${builderData.department} (${builderData.batch})\nCGPA: ${builderData.cgpa} / 10.0\nTarget Role: ${builderData.targetRole}\n\n## Professional Summary\n${builderData.summary}\n\n## Technical Competencies\n${builderData.skills}\n\n## Experience & Capstone Projects\n${builderData.projects}`;
                          setResumeText(syncedMarkdown);
                          showToast('Synced candidate data from Resume Builder into Markdown editor!');
                        }}
                        className="px-3 py-2 rounded-xl bg-black/50 border border-[#F5C542]/25 text-[#D6AD55] text-xs font-semibold hover:bg-black/70 cursor-pointer"
                      >
                        Sync from Builder
                      </button>
                      <button
                        type="button"
                        onClick={handleRunResumeAnalyzer}
                        disabled={isAiLoading}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                      >
                        <Cpu className="w-4 h-4 text-[#141009]" />
                        <span>{isAiLoading ? 'Analyzing...' : 'Execute Deep Analysis'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left 6 cols: Resume Editor / Paste */}
                    <div className="lg:col-span-6 space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#A69A7D]">
                        <span>Raw Resume Markdown / Text</span>
                        <span className="text-[#F5C542] font-mono">Editable Payload</span>
                      </div>
                      <textarea
                        rows={18}
                        value={resumeText}
                        onChange={(e) => setResumeText(e.target.value)}
                        className="w-full p-4 rounded-2xl bg-black/50 border border-[#F5C542]/25 text-[#F4E9CF] text-xs font-mono leading-relaxed focus:outline-none focus:border-[#F5C542]"
                      />
                    </div>

                    {/* Right 6 cols: AI Analysis Dashboard */}
                    <div className="lg:col-span-6 space-y-4">
                      {aiAnalysisResult ? (
                        <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/30 space-y-4 shadow-xl">
                          <div className="flex items-center justify-between border-b border-[#F5C542]/20 pb-3">
                            <div>
                              <span className="text-xs text-[#A69A7D] uppercase font-mono">Overall ATS Score</span>
                              <div className="text-3xl font-serif font-bold text-emerald-400">{aiAnalysisResult.overall_score} / 100</div>
                            </div>
                            <div className="text-right">
                              <span className="text-xs text-[#A69A7D] uppercase font-mono">Readability Index</span>
                              <div className="text-xl font-mono font-bold text-[#F5C542]">{aiAnalysisResult.readability_score}%</div>
                            </div>
                          </div>

                          {/* Strengths */}
                          <div>
                            <h4 className="text-xs font-bold text-[#F4E9CF] uppercase font-mono flex items-center gap-1.5 text-emerald-400">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Key Strengths Identified
                            </h4>
                            <ul className="mt-1.5 space-y-1 text-xs text-[#C8BDA6]">
                              {aiAnalysisResult.strengths.map((str: string, idx: number) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-emerald-400">•</span>
                                  <span>{str}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Missing Sections */}
                          <div>
                            <h4 className="text-xs font-bold text-[#F4E9CF] uppercase font-mono flex items-center gap-1.5 text-amber-400">
                              <AlertCircle className="w-4 h-4 text-amber-400" /> Missing Critical Areas
                            </h4>
                            <ul className="mt-1.5 space-y-1 text-xs text-[#C8BDA6]">
                              {aiAnalysisResult.missing_sections.map((m: string, idx: number) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-amber-400">•</span>
                                  <span>{m}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Recommended Keywords */}
                          <div>
                            <h4 className="text-xs font-bold text-[#F4E9CF] uppercase font-mono flex items-center gap-1.5 text-sky-400">
                              <TagIcon className="w-4 h-4 text-sky-400" /> High-Impact Tokyo Keywords to Embed
                            </h4>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {aiAnalysisResult.recommended_keywords.map((kw: string, idx: number) => (
                                <span key={idx} className="px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-mono">
                                  +{kw}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Action items */}
                          <div className="p-3.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-xs text-[#D6AD55]">
                            <strong className="text-[#F4E9CF]">Immediate Action Items:</strong>
                            <ul className="mt-1 space-y-1 text-[#A69A7D]">
                              {aiAnalysisResult.action_items.map((act: string, idx: number) => (
                                <li key={idx}>✓ {act}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ) : (
                        <div className="p-12 rounded-2xl bg-black/40 border border-[#F5C542]/20 text-center space-y-3">
                          <Cpu className="w-10 h-10 text-[#F5C542] mx-auto animate-pulse" />
                          <h4 className="text-sm font-bold text-[#F4E9CF]">Click "Execute Deep Analysis" to inspect resume</h4>
                          <p className="text-xs text-[#A69A7D] max-w-sm mx-auto">
                            Evaluates quantitative impact metrics, low-level systems keywords, and Tokyo placement eligibility.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* MODE 2: Structured Resume Builder */}
              {((resumeSuiteMode === 'builder' || activeTab === 'resume_builder') && activeTab !== 'resume_analyzer') && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                        <Edit className="w-4 h-4 text-[#F5C542]" />
                        Candidate Profile Builder &amp; Institutional Templates
                      </h4>
                      <p className="text-xs text-[#A69A7D]">Edit details, choose institutional templates, and generate print-ready resumes.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-xl bg-black/50 border border-[#F5C542]/25 p-1 text-xs">
                        {(['tech', 'executive', 'academic'] as const).map(tmpl => (
                          <button
                            key={tmpl}
                            type="button"
                            onClick={() => setResumeTemplate(tmpl)}
                            className={`px-3 py-1 rounded-lg capitalize cursor-pointer ${resumeTemplate === tmpl ? 'bg-[#F5C542] text-[#141009] font-bold' : 'text-[#C8BDA6]'
                              }`}
                          >
                            {tmpl}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handlePrintResume}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold text-xs flex items-center gap-1.5 shadow-md hover:brightness-110 cursor-pointer"
                      >
                        <Printer className="w-4 h-4 text-[#141009]" />
                        <span>Print / PDF</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left 6 cols: Form Editor */}
                    <div className="lg:col-span-6 space-y-4 p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#F5C542] uppercase font-mono">Candidate Data Fields</h4>
                        <button
                          type="button"
                          onClick={() => {
                            const formatted = `# ${builderData.fullName}\nEmail: ${builderData.email} | Phone: ${builderData.phone}\nDepartment: ${builderData.department} (${builderData.batch})\nCGPA: ${builderData.cgpa} / 10.0\nTarget Role: ${builderData.targetRole}\n\n## Professional Summary\n${builderData.summary}\n\n## Technical Competencies\n${builderData.skills}\n\n## Experience & Capstone Projects\n${builderData.projects}`;
                            setResumeText(formatted);
                            setResumeSuiteMode('analyzer');
                            showToast('Loaded into AI Resume Analyzer! Click "Execute Deep Analysis".');
                          }}
                          className="text-[11px] font-mono text-[#F5C542] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Sparkles className="w-3 h-3 text-[#F5C542]" />
                          <span>Test in AI Analyzer →</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="text-[#A69A7D] block mb-1">Full Name</label>
                          <input
                            type="text"
                            value={builderData.fullName}
                            onChange={(e) => setBuilderData({ ...builderData, fullName: e.target.value })}
                            className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                          />
                        </div>
                        <div>
                          <label className="text-[#A69A7D] block mb-1">Email</label>
                          <input
                            type="text"
                            value={builderData.email}
                            onChange={(e) => setBuilderData({ ...builderData, email: e.target.value })}
                            className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="text-[#A69A7D] block mb-1">Department</label>
                          <input
                            type="text"
                            value={builderData.department}
                            onChange={(e) => setBuilderData({ ...builderData, department: e.target.value })}
                            className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                          />
                        </div>
                        <div>
                          <label className="text-[#A69A7D] block mb-1">Graduation &amp; CGPA</label>
                          <input
                            type="text"
                            value={builderData.cgpa}
                            onChange={(e) => setBuilderData({ ...builderData, cgpa: e.target.value })}
                            className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                          />
                        </div>
                      </div>

                      <div className="text-xs">
                        <label className="text-[#A69A7D] block mb-1">Professional Summary</label>
                        <textarea
                          rows={3}
                          value={builderData.summary}
                          onChange={(e) => setBuilderData({ ...builderData, summary: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                        />
                      </div>

                      <div className="text-xs">
                        <label className="text-[#A69A7D] block mb-1">Core Technical Skills</label>
                        <input
                          type="text"
                          value={builderData.skills}
                          onChange={(e) => setBuilderData({ ...builderData, skills: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                        />
                      </div>

                      <div className="text-xs">
                        <label className="text-[#A69A7D] block mb-1">Capstone Projects</label>
                        <textarea
                          rows={3}
                          value={builderData.projects}
                          onChange={(e) => setBuilderData({ ...builderData, projects: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                        />
                      </div>
                    </div>

                    {/* Right 6 cols: Live Resume Document Preview */}
                    <div className="lg:col-span-6 p-6 rounded-2xl bg-white text-slate-900 font-sans shadow-2xl space-y-4 border border-slate-300">
                      <div className="border-b-2 border-amber-600 pb-3">
                        <h2 className="text-2xl font-bold tracking-tight text-slate-900">{builderData.fullName}</h2>
                        <p className="text-xs font-semibold text-amber-700 mt-0.5">{builderData.targetRole}</p>
                        <div className="flex flex-wrap gap-2 text-[10px] text-slate-600 mt-1">
                          <span>{builderData.email}</span> • <span>{builderData.phone}</span> • <span>MSEC Autonomous</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider border-b border-slate-200 pb-0.5">
                          Academic Education
                        </h3>
                        <div className="flex justify-between text-xs mt-1">
                          <span className="font-bold text-slate-800">{builderData.college}</span>
                          <span className="text-slate-600 font-mono">{builderData.batch}</span>
                        </div>
                        <div className="text-[11px] text-slate-600">
                          B.E. {builderData.department} · Cumulative CGPA: <strong>{builderData.cgpa} / 10.0</strong> (First Class Distinction)
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider border-b border-slate-200 pb-0.5">
                          Professional Summary
                        </h3>
                        <p className="text-[11px] text-slate-700 mt-1 leading-relaxed">{builderData.summary}</p>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider border-b border-slate-200 pb-0.5">
                          Technical Competencies
                        </h3>
                        <p className="text-[11px] text-slate-800 font-mono mt-1">{builderData.skills}</p>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider border-b border-slate-200 pb-0.5">
                          Engineering Capstones &amp; Experience
                        </h3>
                        <pre className="text-[11px] text-slate-700 font-sans mt-1 whitespace-pre-wrap leading-relaxed">
                          {builderData.projects}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 7: Interview Preparation AI Generator */}
          {activeTab === 'interview_prep' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#F5C542]" />
                    AI Interview Preparation &amp; Technical Question Bank
                  </h3>
                  <p className="text-xs text-[#A69A7D]">Role-specific questions engineered for Tokyo robotics and global AI labs.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRunInterviewPrep('Lead AI Systems Engineer', 'Sony AI Tokyo')}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer"
                  >
                    Load Sony AI Questions
                  </button>
                  <button
                    onClick={() => handleRunInterviewPrep('Research Fellow', 'Google DeepMind')}
                    className="px-3.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-black/70 cursor-pointer"
                  >
                    Load DeepMind Questions
                  </button>
                </div>
              </div>

              {/* Semantic Requisition & Candidate Telemetry Matrix */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#2A1E0E] via-[#20180D] to-[#17120B] border border-[#F5C542]/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#F4E9CF]">Candidate Dossier: STD-2024-042 (Kanish K)</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold">
                        SEMANTIC FIT: 88.4%
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] font-mono text-[10px] font-bold">
                        4 MOCKS ACTIVE
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D] mt-0.5">
                      Target Corridor: <strong className="text-[#F5C542]">Sony AI Tokyo Robotics Track</strong> · Evaluated by Gemini 2.5 Placement Agent &amp; Institutional Rubric v2.4
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href="https://meet.google.com/msec-tokyo-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[#141009] text-xs font-bold hover:brightness-110 flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Launch Live Google Meet Room</span>
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                {interviewQuestions.length > 0 ? (
                  interviewQuestions.map((q, idx) => (
                    <div key={q.id || idx} className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                          {q.type} · QUESTION 0{idx + 1}
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${q.difficulty === 'Hard' ? 'bg-red-500/15 text-red-400' : 'bg-emerald-500/15 text-emerald-400'
                          }`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-[#F4E9CF]">{q.question}</h4>
                      <div className="p-3 rounded-xl bg-black/50 text-xs text-[#A69A7D]">
                        <strong className="text-[#D6AD55]">Key Conceptual Rubric: </strong>
                        {q.key_concepts}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-10 rounded-2xl bg-black/40 border border-[#F5C542]/20 text-center space-y-3">
                    <HelpCircle className="w-8 h-8 text-[#F5C542] mx-auto animate-pulse" />
                    <h4 className="text-sm font-bold text-[#F4E9CF]">Click a company button above to generate technical screen questions</h4>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 8: Semantic Skill Gap Analysis Hub */}
          {activeTab === 'skill_gap' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-[#21180D] via-[#1A130A] to-[#140F08] border border-[#F5C542]/30 shadow-xl">
                <div>
                  <h3 className="text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                    <Target className="w-5 h-5 text-[#F5C542]" />
                    Semantic Skill Gap &amp; Vector Alignment Studio
                  </h3>
                  <p className="text-xs text-[#A69A7D] mt-1">
                    Multi-dimensional cosine similarity matching candidate <strong className="text-[#F4E9CF]">STD-2024-042</strong> against Tokyo Tier-1 Requisitions.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-xs font-mono text-[#D6AD55]">
                    Vector Embeddings: <strong>16 Dimensions</strong>
                  </span>
                  <button
                    onClick={() => showToast('Re-computed cosine distance against live Tokyo requisitions!')}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer shadow-sm"
                  >
                    Re-compute Vectors
                  </button>
                </div>
              </div>

              {/* Semantic Readiness Overview Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                  <div className="flex justify-between text-xs text-[#A69A7D]">
                    <span>Cosine Similarity</span>
                    <span className="text-emerald-400 font-bold font-mono">TIER-1 READY</span>
                  </div>
                  <div className="text-3xl font-serif font-bold text-[#F4E9CF]">88.4%</div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#F5C542] w-[88.4%]" />
                  </div>
                  <p className="text-[11px] text-[#A69A7D]">Target: Lead AI Systems Engineer (Sony AI Tokyo)</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                  <div className="flex justify-between text-xs text-[#A69A7D]">
                    <span>Verified Skill Vectors</span>
                    <span className="text-[#F5C542] font-bold font-mono">14 / 16 MATCH</span>
                  </div>
                  <div className="text-3xl font-serif font-bold text-[#F4E9CF]">87.5%</div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                    <div className="h-full rounded-full bg-emerald-500 w-[87.5%]" />
                  </div>
                  <p className="text-[11px] text-emerald-400">Core Deep Learning &amp; ROS2 fully verified</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                  <div className="flex justify-between text-xs text-[#A69A7D]">
                    <span>Critical Priority Gaps</span>
                    <span className="text-amber-400 font-bold font-mono">2 DETECTED</span>
                  </div>
                  <div className="text-3xl font-serif font-bold text-amber-400">2 Gaps</div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                    <div className="h-full rounded-full bg-amber-400 w-[25%]" />
                  </div>
                  <p className="text-[11px] text-[#A69A7D]">NCCL Ring All-Reduce &amp; Triton GPU Fusions</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                  <div className="flex justify-between text-xs text-[#A69A7D]">
                    <span>Time to Full Clearance</span>
                    <span className="text-[#F5C542] font-bold font-mono">ESTIMATED</span>
                  </div>
                  <div className="text-3xl font-serif font-bold text-[#F4E9CF]">14 Days</div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                    <div className="h-full rounded-full bg-sky-400 w-[80%]" />
                  </div>
                  <p className="text-[11px] text-[#A69A7D]">Via MSEC Faculty Elective &amp; Alumni Mentor</p>
                </div>
              </div>

              {/* Multi-Dimensional Competency Breakdown */}
              <div className="p-6 rounded-3xl bg-[#1A140D] border border-[#F5C542]/25 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#F5C542]" />
                      Semantic Vector Embeddings Breakdown (STD-2024-042 vs Tokyo Benchmark)
                    </h4>
                    <p className="text-xs text-[#A69A7D] mt-0.5">Vector weights calculated from Capstone projects, MSEC exam scores, and GitHub commit audits.</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-xs font-bold">
                    88.4% AGGREGATE
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'PyTorch 2.0 & Distributed Autograd', score: 96, status: 'MATCH', verifiedBy: 'STD-2024-042 Capstone Project' },
                    { name: 'CUDA C++ & GPU Kernel Optimization', score: 88, status: 'MATCH', verifiedBy: 'TensorRT Acceleration Lab' },
                    { name: 'ROS2 Humble Perception & Navigation2', score: 92, status: 'MATCH', verifiedBy: 'Tokyo Robotics Autonomous Stack' },
                    { name: 'Computer Vision & Multi-Camera Fusion', score: 90, status: 'MATCH', verifiedBy: 'MSEC Computer Vision Honors' },
                    { name: 'NCCL Multi-Node Interconnects', score: 68, status: 'CRITICAL GAP', verifiedBy: 'Missing: Ring All-Reduce Distributed Lab', isGap: true },
                    { name: 'OpenAI Triton Kernel Fusions', score: 64, status: 'GAP', verifiedBy: 'Missing: FlashAttention Triton Implementation', isGap: true },
                    { name: 'Docker, Linux Kernel & eBPF Telemetry', score: 94, status: 'MATCH', verifiedBy: 'Production Infrastructure Verified' },
                    { name: 'Technical Japanese for Robotics (JLPT N3)', score: 84, status: 'MATCH', verifiedBy: 'MSGI Institutional Language Certification' }
                  ].map((dim, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#F4E9CF]">{dim.name}</span>
                        <span className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] ${
                          dim.isGap ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        }`}>
                          {dim.status} ({dim.score}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${dim.isGap ? 'bg-amber-400' : 'bg-gradient-to-r from-emerald-500 to-[#F5C542]'}`}
                          style={{ width: `${dim.score}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-[#A69A7D] flex items-center justify-between">
                        <span>{dim.verifiedBy}</span>
                        <span className="font-mono text-[#D6AD55]">Weight: 0.125</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Plan: Bridge Gaps via Faculty & Alumni */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D] to-[#140F08] border border-[#F5C542]/25 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F5C542]">
                    <GraduationCap className="w-4 h-4 text-[#F5C542]" />
                    <span>Academic Bridge Course (FAC-2024-008)</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#F4E9CF]">Advanced NCCL &amp; Multi-GPU Distributed Communication</h4>
                  <p className="text-xs text-[#A69A7D]">
                    4-week intensive elective supervised by Dr. R. Ramanathan (Professor &amp; HoD CSE). Covers Ring All-Reduce, InfiniBand RDMA, and PyTorch DDP optimization.
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] font-mono text-emerald-400">Grants 3 Academic Credits</span>
                    <button
                      onClick={() => showToast('Enrolled in Advanced NCCL Coursework! Faculty notified.')}
                      className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer"
                    >
                      Enroll in Elective
                    </button>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D] to-[#140F08] border border-[#F5C542]/25 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                    <UserCheck className="w-4 h-4 text-emerald-400" />
                    <span>Alumni Mentorship Bridge (ALM-2024-012)</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#F4E9CF]">1:1 Triton GPU Kernel Coaching with Priya Ramanathan</h4>
                  <p className="text-xs text-[#A69A7D]">
                    Senior AI Architect @ Sony AI Tokyo (Batch 2019). Direct technical code reviews and architectural walkthrough of FlashAttention kernel fusions.
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] font-mono text-[#D6AD55]">Next Slot: Thursday 6:00 PM JST</span>
                    <button
                      onClick={() => showToast('Mentorship session request sent to Priya Ramanathan (ALM-2024-012)!')}
                      className="px-3.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-black/70 cursor-pointer"
                    >
                      Book 1:1 Vector Review
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: Institutional Semantic Career Profile Hub */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Hero Dossier */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-[#21180D] via-[#1A130A] to-[#140F08] border border-[#F5C542]/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-32 bg-[#F5C542]/5 blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F5C542] to-[#B8871E] flex items-center justify-center text-[#141009] text-2xl font-bold shadow-xl shrink-0 font-serif">
                      KK
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-bold text-[#F4E9CF]">Kanish K</h2>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30">
                          STD-2024-042
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] font-mono text-[10px] font-bold border border-[#F5C542]/30">
                          TOP 5% PEER GROUP
                        </span>
                      </div>
                      <p className="text-xs text-[#A69A7D] mt-1">
                        B.E. Computer Science and Engineering · Class of 2025 · Cumulative CGPA: <strong className="text-[#F5C542]">8.94 / 10.0</strong> (First Class Distinction)
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-2 text-[10px] font-mono text-[#D6AD55]">
                        <span>Institutional Semantic Hash: 0x7F2A9C4E3B89D104EFA8</span>
                        <span>•</span>
                        <span className="text-emerald-400">Cryptographically Verified</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setActiveTab('resume_suite');
                        setResumeSuiteMode('builder');
                      }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 shadow-md cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit Resume Dossier</span>
                    </button>
                    <button
                      onClick={() => showToast('Exported verified institutional dossier PDF with cryptographic seal!')}
                      className="px-4 py-2 rounded-xl bg-black/50 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-black/70 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export Dossier (PDF)</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Tripartite Semantic Network Linkages */}
              <div className="p-6 rounded-3xl bg-[#1A140D] border border-[#F5C542]/25 space-y-4">
                <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#F5C542]" />
                      Tripartite Institutional Semantic Network (Student · Alumni · Faculty)
                    </h4>
                    <p className="text-xs text-[#A69A7D] mt-0.5">Direct institutional mentorship links paired from the MSGI MSEC 550-member semantic database.</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#F5C542]/15 text-[#F5C542] font-mono text-xs font-bold">
                    3 ACTIVE CONNECTIONS
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  {/* Alumni Mentor 1 */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold">
                        ALM-2024-012
                      </span>
                      <span className="text-[#A69A7D] font-mono text-[10px]">Batch 2019</span>
                    </div>
                    <div className="font-bold text-[#F4E9CF]">Priya Ramanathan</div>
                    <div className="text-[11px] text-[#D6AD55]">Senior AI Architect @ Sony AI Tokyo</div>
                    <p className="text-[10px] text-[#A69A7D]">Specialization: Physical AI, ROS2 Perception, Robot Manipulation</p>
                    <button
                      onClick={() => showToast('Direct message channel opened with Priya Ramanathan!')}
                      className="w-full mt-1 px-3 py-1.5 rounded-lg bg-[#F5C542]/10 border border-[#F5C542]/25 text-[#F5C542] text-[11px] font-semibold hover:bg-[#F5C542]/20 cursor-pointer text-center"
                    >
                      Message Mentor
                    </button>
                  </div>

                  {/* Alumni Mentor 2 */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold">
                        ALM-2024-045
                      </span>
                      <span className="text-[#A69A7D] font-mono text-[10px]">Batch 2018</span>
                    </div>
                    <div className="font-bold text-[#F4E9CF]">Arjun V.</div>
                    <div className="text-[11px] text-[#D6AD55]">Staff Systems Engineer @ DeepMind London</div>
                    <p className="text-[10px] text-[#A69A7D]">Specialization: Distributed Tensor Parallelism &amp; TPU Supercomputers</p>
                    <button
                      onClick={() => showToast('Direct message channel opened with Arjun V.!')}
                      className="w-full mt-1 px-3 py-1.5 rounded-lg bg-[#F5C542]/10 border border-[#F5C542]/25 text-[#F5C542] text-[11px] font-semibold hover:bg-[#F5C542]/20 cursor-pointer text-center"
                    >
                      Message Mentor
                    </button>
                  </div>

                  {/* Faculty Advisor */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-400 font-mono text-[10px] font-bold">
                        FAC-2024-008
                      </span>
                      <span className="text-[#A69A7D] font-mono text-[10px]">HoD CSE</span>
                    </div>
                    <div className="font-bold text-[#F4E9CF]">Dr. R. Ramanathan</div>
                    <div className="text-[11px] text-[#D6AD55]">Professor &amp; Distributed Systems Chair</div>
                    <p className="text-[10px] text-[#A69A7D]">Institutional Mentor &amp; Tokyo Pathway Academic Sponsor</p>
                    <button
                      onClick={() => showToast('Office hours booking request submitted to Dr. Ramanathan!')}
                      className="w-full mt-1 px-3 py-1.5 rounded-lg bg-[#F5C542]/10 border border-[#F5C542]/25 text-[#F5C542] text-[11px] font-semibold hover:bg-[#F5C542]/20 cursor-pointer text-center"
                    >
                      Book Office Hours
                    </button>
                  </div>
                </div>
              </div>

              {/* Verified Technical Vector Competencies */}
              <div className="p-6 rounded-3xl bg-[#1A140D] border border-[#F5C542]/25 space-y-4">
                <h4 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Verified Semantic Vector Competencies (24 Validated Tags)
                </h4>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  {[
                    'PyTorch 2.0', 'CUDA C++', 'TensorRT', 'NCCL', 'OpenAI Triton', 'ROS2 Humble',
                    'Computer Vision', 'Distributed Systems', 'Docker', 'Kubernetes', 'Linux Kernel',
                    'C++20', 'Python 3.12', 'Ray Distributed', 'vLLM Inference', 'LoRA Fine-tuning',
                    'FP8 Quantization', 'JAX', 'FlashAttention-2', 'eBPF', 'Eigen3', 'ONNX Runtime',
                    'JLPT N3 Japanese', 'Autonomous Navigation'
                  ].map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/25 text-[#F4E9CF] flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          ALUMNI VIEW IMPLEMENTATION
         ========================================================================= */}
      {activeRole === 'alumni' && (
        <div className="space-y-6">
          {/* Alumni Dashboard Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
              <span className="text-xs font-mono text-[#A69A7D]">Referred Candidates</span>
              <div className="text-3xl font-bold text-[#F4E9CF]">{referrals.length} Vouchers</div>
              <p className="text-[11px] text-emerald-400">Direct technical fast-track to Sony AI Tokyo</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
              <span className="text-xs font-mono text-[#A69A7D]">Open Team Requisitions</span>
              <div className="text-3xl font-bold text-[#F5C542]">{jobs.filter(j => j.recruiter_id === user?.id).length || 2} Active</div>
              <p className="text-[11px] text-[#A69A7D]">Autonomous physical systems cluster</p>
            </div>
            <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
              <span className="text-xs font-mono text-[#A69A7D]">Verified Chapter Network</span>
              <div className="text-3xl font-bold text-[#F4E9CF]">32 Nations</div>
              <p className="text-[11px] text-emerald-400">Tokyo &amp; Bay Area Hub Lead</p>
            </div>
          </div>

          {/* ALUMNI REFERRAL SYSTEM DESK (Section 3 Requirement) */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#21180D] to-[#140F08] border border-[#F5C542]/30 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-emerald-400" />
                  Alumni Referral Desk — Fast-Track MSEC Engineers
                </h3>
                <p className="text-xs text-[#A69A7D]">Issue authorized corporate referral invitations to eligible junior cohorts.</p>
              </div>
              <button
                onClick={() => setShowReferralModal(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[#141009] font-bold text-xs hover:brightness-110 flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Issue Referral Voucher</span>
              </button>
            </div>

            <div className="space-y-3">
              {referrals.map(ref => (
                <div key={ref.id} className="p-4 rounded-xl bg-black/50 border border-[#F5C542]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#F4E9CF]">{ref.candidate_name}</span>
                      <span className="text-[#A69A7D]">referred for</span>
                      <span className="font-bold text-[#F5C542]">{ref.job_title} ({ref.company})</span>
                    </div>
                    <div className="text-[11px] text-[#A69A7D] mt-1 font-mono">
                      Voucher Note: "{ref.notes}"
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    STATUS: {ref.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Talent Discovery for Alumni Teams */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
              <Users className="w-4 h-4 text-[#F5C542]" />
              Discover MSEC Student Talent for Your Team
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {talentPool.map(t => (
                <div key={t.id} className="p-4 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-3">
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full border border-[#F5C542]/30 object-cover" />
                    <div>
                      <h4 className="text-sm font-bold text-[#F4E9CF]">{t.name}</h4>
                      <div className="text-[11px] text-[#A69A7D]">{t.department} · Batch {t.batch}</div>
                    </div>
                  </div>
                  <div className="text-xs font-mono text-emerald-400">CGPA: {t.cgpa} · Readiness: {t.readiness_score}%</div>
                  <div className="flex flex-wrap gap-1">
                    {t.skills.slice(0, 3).map((sk: string, idx: number) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-black/40 text-[#D6AD55] text-[10px] font-mono">
                        {sk}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setReferralTargetStudent(t.id);
                      setShowReferralModal(true);
                    }}
                    className="w-full py-1.5 rounded-xl bg-[#F5C542] text-[#141009] font-bold text-xs hover:brightness-110"
                  >
                    Refer to My Company
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          FACULTY VIEW IMPLEMENTATION
         ========================================================================= */}
      {activeRole === 'faculty' && (
        <div className="space-y-6">
          {/* Department Placement Insights Overview */}
          {facultyInsights && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Verified Placement Rate</span>
                <div className="text-3xl font-bold text-emerald-400">{facultyInsights.verified_placement_conversion}%</div>
                <p className="text-[11px] text-[#A69A7D]">NBA Tier-1 Target: &gt;= 75% (Surpassed)</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Eligible Cohort</span>
                <div className="text-3xl font-bold text-[#F4E9CF]">{facultyInsights.eligible_students} Students</div>
                <p className="text-[11px] text-[#A69A7D]">{facultyInsights.students_with_complete_profile} complete profiles</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Highest Compensation</span>
                <div className="text-2xl font-bold text-[#F5C542]">{facultyInsights.highest_package}</div>
                <p className="text-[11px] text-[#A69A7D]">Avg CTC: {facultyInsights.average_ctc}</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Autonomous Drives</span>
                <div className="text-3xl font-bold text-sky-400">{facultyInsights.active_drives_count} Active</div>
                <p className="text-[11px] text-[#A69A7D]">Tokyo, London &amp; Bengaluru</p>
              </div>
            </div>
          )}

          {/* Action Row: Export Audit Report & Announce Drive */}
          <div className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-[#F4E9CF]">Institutional Placement Audit &amp; SAR Governance</h4>
              <p className="text-xs text-[#A69A7D]">Export verified CSV records for NBA Criteria 5 (Student Support and Progression).</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAnnouncementModal(true)}
                className="px-4 py-2 rounded-xl bg-[#251D12] border border-[#F5C542]/30 text-[#F5C542] text-xs font-bold hover:bg-[#332718]"
              >
                + New Placement Drive Notice
              </button>
              <button
                onClick={handleExportFacultyReport}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Audit CSV Report</span>
              </button>
            </div>
          </div>

          {/* Department Skill Insights & Corridors */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-3">
              <h3 className="text-sm font-bold text-[#F4E9CF]">Department Skill Gap &amp; Industry Alignment</h3>
              {facultyInsights?.skill_gap_analysis.map((sk: any, idx: number) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#F4E9CF] font-medium">{sk.skill}</span>
                    <span className="text-[#F5C542] font-mono">{sk.cohort_readiness}% Readiness ({sk.status})</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#F5C542] to-emerald-400" style={{ width: `${sk.cohort_readiness}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-3">
              <h3 className="text-sm font-bold text-[#F4E9CF]">Global Recruiting Corridors</h3>
              {facultyInsights?.top_recruiting_corridors.map((c: any, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-black/40 border border-[#594522]/20 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#F4E9CF]">{c.hub}</span>
                    <div className="text-[11px] text-[#A69A7D]">{c.top_company}</div>
                  </div>
                  <span className="font-mono text-emerald-400 font-bold">{c.offers} Verified Offers</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          RECRUITER / HIRER VIEW IMPLEMENTATION
         ========================================================================= */}
      {activeRole === 'recruiter' && (
        <div className="space-y-6">
          {/* Recruiter Metrics Overview */}
          {recruiterAnalytics && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Active Requisitions</span>
                <div className="text-3xl font-bold text-[#F4E9CF]">{recruiterAnalytics.active_jobs_count} Roles</div>
                <p className="text-[11px] text-[#A69A7D]">Tokyo &amp; Global AI Platforms</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Total Applicants</span>
                <div className="text-3xl font-bold text-[#F5C542]">{recruiterApplicants.length} Candidates</div>
                <p className="text-[11px] text-emerald-400">{recruiterAnalytics.shortlisting_rate}% Shortlist Rate</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Scheduled Screens</span>
                <div className="text-3xl font-bold text-sky-400">{interviews.length} Interviews</div>
                <p className="text-[11px] text-[#A69A7D]">Technical &amp; Systems Architecture</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#20180D] border border-[#F5C542]/25 space-y-2">
                <span className="text-xs font-mono text-[#A69A7D]">Application Conversion</span>
                <div className="text-3xl font-bold text-emerald-400">{recruiterAnalytics.application_conversion_rate}%</div>
                <p className="text-[11px] text-[#A69A7D]">High intent campus pipeline</p>
              </div>
            </div>
          )}

          {/* APPLICANT MANAGEMENT ATS TABLE (Section 5 Requirement) */}
          <div className="p-6 rounded-3xl bg-[#20180D] border border-[#F5C542]/30 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#F5C542]" />
                  Applicant Management &amp; ATS Pipeline
                </h3>
                <p className="text-xs text-[#A69A7D]">Inspect candidate profiles, move across recruitment stages, schedule screens, and record recruiter notes.</p>
              </div>

              <button
                onClick={() => setShowCreateJob(true)}
                className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4 text-[#141009]" />
                <span>Create New Requisition</span>
              </button>
            </div>

            {/* Applicant Cards List */}
            <div className="space-y-3">
              {recruiterApplicants.map(app => (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl bg-black/50 border border-[#F5C542]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-[#F4E9CF] text-sm">{app.applicant.name}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {app.match_score}% MATCH
                      </span>
                      <span className="text-xs text-[#A69A7D]">for {app.job_title}</span>
                    </div>

                    <div className="text-xs text-[#C8BDA6] font-mono flex flex-wrap gap-2 pt-0.5">
                      <span>{app.applicant.department}</span> • <span>CGPA: {app.applicant.cgpa}</span> • <span>Applied: {new Date(app.applied_at).toLocaleDateString()}</span>
                    </div>

                    <p className="text-xs text-[#A69A7D] line-clamp-1 italic">"{app.cover_note || 'Interested in contributing to the Tokyo research cluster.'}"</p>
                  </div>

                  {/* Recruiter ATS Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {/* Stage Transition Selector */}
                    <select
                      value={app.status}
                      onChange={(e) => handleStageTransition(app.id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-black/70 border border-[#F5C542]/30 text-xs font-mono font-bold text-[#F5C542] focus:outline-none"
                    >
                      <option value="applied">Applied</option>
                      <option value="under_review">Under Review</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="assessment">Assessment</option>
                      <option value="interview_scheduled">Interview Scheduled</option>
                      <option value="selected">Selected / Offer</option>
                      <option value="rejected">Rejected</option>
                    </select>

                    <button
                      onClick={() => setInterviewModalApplicant(app)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/25 flex items-center gap-1"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Schedule Screen</span>
                    </button>

                    <button
                      onClick={() => handleOpenNotes(app)}
                      className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-[#332718] flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Notes ({app.notes_count || 0})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODALS & OVERLAYS
         ========================================================================= */}

      {/* APPLY MODAL */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">{selectedJob.title}</h3>
                  <div className="text-xs text-[#D6AD55]">{selectedJob.company} · {selectedJob.location}</div>
                </div>
                <button onClick={() => setSelectedJob(null)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-xs text-[#A69A7D] bg-black/40 p-3 rounded-xl border border-[#594522]/30 space-y-1">
                <span className="font-bold text-emerald-400">Verified Credentials Attached:</span>
                <div>• Aryan Sen (B.E. CSE '25 · CGPA 8.94 / Top 5%)</div>
                <div>• Verified PyTorch &amp; CUDA Capstone Portfolio</div>
              </div>

              <div>
                <label className="text-xs text-[#A69A7D] block mb-1">Cover Note to Hiring Lead</label>
                <textarea
                  rows={4}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Summarize your systems capstone, latency reductions, and alignment with this opening..."
                  className="w-full p-3 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF] text-xs focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 rounded-xl text-xs text-[#A69A7D] hover:text-[#F4E9CF]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApplySubmit}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold text-xs hover:brightness-110 active:scale-95 transition-all shadow-md"
                >
                  Submit Application
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SCHEDULE INTERVIEW MODAL */}
      <AnimatePresence>
        {interviewModalApplicant && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">Schedule Interview Screen</h3>
                  <div className="text-xs text-[#D6AD55]">Candidate: {interviewModalApplicant.applicant.name}</div>
                </div>
                <button onClick={() => setInterviewModalApplicant(null)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[#A69A7D] block mb-1">Interview Round Title</label>
                  <input
                    type="text"
                    value={scheduleData.title}
                    onChange={(e) => setScheduleData({ ...scheduleData, title: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#A69A7D] block mb-1">Interview Type</label>
                    <select
                      value={scheduleData.type}
                      onChange={(e) => setScheduleData({ ...scheduleData, type: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                    >
                      <option value="technical">Technical Screen</option>
                      <option value="system_design">System Architecture</option>
                      <option value="behavioral">Behavioral &amp; Culture</option>
                      <option value="hr">HR &amp; Executive</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[#A69A7D] block mb-1">Date &amp; Time</label>
                    <input
                      type="datetime-local"
                      value={scheduleData.date}
                      onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#A69A7D] block mb-1">Google Meet / Conference URL</label>
                  <input
                    type="text"
                    value={scheduleData.meetingLink}
                    onChange={(e) => setScheduleData({ ...scheduleData, meetingLink: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setInterviewModalApplicant(null)}
                  className="px-4 py-2 rounded-xl text-xs text-[#A69A7D]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleScheduleSubmit}
                  className="px-5 py-2 rounded-xl bg-[#F5C542] text-[#141009] font-bold text-xs hover:brightness-110"
                >
                  Confirm &amp; Send Invitation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RECRUITER NOTES MODAL */}
      <AnimatePresence>
        {noteModalApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">Internal Recruiter Notes</h3>
                  <div className="text-xs text-[#D6AD55]">Candidate: {noteModalApp.applicant.name}</div>
                </div>
                <button onClick={() => setNoteModalApp(null)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Notes History */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {appNotesList.length > 0 ? (
                  appNotesList.map(n => (
                    <div key={n.id} className="p-2.5 rounded-xl bg-black/50 border border-[#594522]/20 text-xs">
                      <div className="flex justify-between text-[10px] font-mono text-[#A69A7D]">
                        <span>{n.author_name}</span>
                        <span>{new Date(n.created_at).toLocaleString()}</span>
                      </div>
                      <p className="text-[#F4E9CF] mt-1">{n.note_text}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-[#A69A7D]">No notes recorded yet.</p>
                )}
              </div>

              <div>
                <label className="text-xs text-[#A69A7D] block mb-1">Add Private Note</label>
                <textarea
                  rows={3}
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Record screen impressions, salary expectations, or code assessment results..."
                  className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button onClick={() => setNoteModalApp(null)} className="px-4 py-2 text-xs text-[#A69A7D]">Close</button>
                <button
                  onClick={handleAddNoteSubmit}
                  className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#141009] font-bold text-xs hover:brightness-110"
                >
                  Save Note
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SKILL GAP MODAL */}
      <AnimatePresence>
        {skillGapJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">Skill Gap Intelligence Analysis</h3>
                  <div className="text-xs text-[#D6AD55]">{skillGapJob.title} · {skillGapJob.company}</div>
                </div>
                <button onClick={() => setSkillGapJob(null)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {skillGapResult ? (
                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-black/50 border border-[#F5C542]/20">
                    <span className="text-[#A69A7D]">Overall Match Readiness</span>
                    <span className="text-2xl font-serif font-bold text-emerald-400">{skillGapResult.match_percentage}%</span>
                  </div>

                  <div>
                    <span className="font-bold text-emerald-400 block mb-1">✓ Verified Profile Matches</span>
                    <div className="flex flex-wrap gap-1">
                      {skillGapResult.verified_skills.map((s: string, idx: number) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-bold text-amber-400 block mb-1">⚠ Critical Gaps for this Role</span>
                    <div className="flex flex-wrap gap-1">
                      {skillGapResult.missing_skills.map((s: string, idx: number) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-[#F5C542]/20 space-y-1.5">
                    <span className="font-bold text-[#F4E9CF] block">Recommended Learning Academy Modules:</span>
                    {skillGapResult.recommended_courses.map((c: any, idx: number) => (
                      <div key={idx} className="flex justify-between text-[#A69A7D]">
                        <span>• {c.title}</span>
                        <span className="text-[#F5C542] font-mono">{c.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-[#A69A7D]">Evaluating skill ontology matrix...</div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSkillGapJob(null)}
                  className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#141009] font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CREATE JOB / REQUISITION MODAL */}
      <AnimatePresence>
        {showCreateJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <h3 className="text-base font-bold text-[#F4E9CF]">
                  {activeRole === 'alumni' ? 'Share Referral Requisition' : activeRole === 'faculty' ? 'Post Placement Drive' : 'Publish New Job Requisition'}
                </h3>
                <button onClick={() => setShowCreateJob(false)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateJobSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="text-[#A69A7D] block mb-1">Job Title</label>
                  <input
                    type="text"
                    required
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    placeholder="e.g. Junior Autonomous Perception Engineer"
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#A69A7D] block mb-1">Company Name</label>
                    <input
                      type="text"
                      required
                      value={newJob.company}
                      onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                    />
                  </div>
                  <div>
                    <label className="text-[#A69A7D] block mb-1">Location</label>
                    <input
                      type="text"
                      value={newJob.location}
                      onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[#A69A7D] block mb-1">Work Mode</label>
                    <select
                      value={newJob.work_type}
                      onChange={(e) => setNewJob({ ...newJob, work_type: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                    >
                      <option value="hybrid">Hybrid</option>
                      <option value="remote">Remote</option>
                      <option value="onsite">On-Site</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[#A69A7D] block mb-1">Job Type</label>
                    <select
                      value={newJob.job_type}
                      onChange={(e) => setNewJob({ ...newJob, job_type: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                    >
                      <option value="full-time">Full-Time</option>
                      <option value="internship">Internship</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[#A69A7D] block mb-1">Salary / Stipend</label>
                    <input
                      type="text"
                      value={newJob.salary_range}
                      onChange={(e) => setNewJob({ ...newJob, salary_range: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#A69A7D] block mb-1">Required Skills (Comma-Separated)</label>
                  <input
                    type="text"
                    value={newJob.requirements}
                    onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>

                <div>
                  <label className="text-[#A69A7D] block mb-1">Job Description</label>
                  <textarea
                    rows={3}
                    required
                    value={newJob.description}
                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setShowCreateJob(false)} className="px-4 py-2 text-xs text-[#A69A7D]">Cancel</button>
                  <button type="submit" className="px-5 py-2 rounded-xl bg-[#F5C542] text-[#141009] font-bold text-xs hover:brightness-110">
                    Publish Requisition
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REFERRAL VOUCHER MODAL */}
      <AnimatePresence>
        {showReferralModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <h3 className="text-base font-bold text-[#F4E9CF]">Issue Alumni Referral Voucher</h3>
                <button onClick={() => setShowReferralModal(false)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[#A69A7D] block mb-1">Target Opening</label>
                  <select
                    value={referralTargetJob}
                    onChange={(e) => setReferralTargetJob(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  >
                    <option value="">Select an active requisition...</option>
                    {jobs.map(j => (
                      <option key={j.id} value={j.id}>{j.title} ({j.company})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[#A69A7D] block mb-1">Candidate</label>
                  <select
                    value={referralTargetStudent}
                    onChange={(e) => setReferralTargetStudent(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  >
                    <option value="">Select an eligible MSEC candidate...</option>
                    {talentPool.map(t => (
                      <option key={t.id} value={t.id}>{t.name} (B.E. {t.department} · CGPA {t.cgpa})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[#A69A7D] block mb-1">Alumni Recommendation Note</label>
                  <textarea
                    rows={3}
                    value={referralNote}
                    onChange={(e) => setReferralNote(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button onClick={() => setShowReferralModal(false)} className="px-4 py-2 text-xs text-[#A69A7D]">Cancel</button>
                <button
                  onClick={handleReferralSubmit}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-[#141009] font-bold text-xs hover:brightness-110"
                >
                  Send Referral Invitation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PLACEMENT ANNOUNCEMENT MODAL */}
      <AnimatePresence>
        {showAnnouncementModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <h3 className="text-base font-bold text-[#F4E9CF]">Post Campus Placement Drive Announcement</h3>
                <button onClick={() => setShowAnnouncementModal(false)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[#A69A7D] block mb-1">Announcement Title</label>
                  <input
                    type="text"
                    value={newAnnouncement.title}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                    placeholder="e.g. Sony AI Tokyo Drive: Technical Round Registration"
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>

                <div>
                  <label className="text-[#A69A7D] block mb-1">Details &amp; Eligibility</label>
                  <textarea
                    rows={4}
                    value={newAnnouncement.content}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                    placeholder="Provide eligibility criteria (CGPA >= 8.5), interview dates, and schedule details..."
                    className="w-full p-2.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button onClick={() => setShowAnnouncementModal(false)} className="px-4 py-2 text-xs text-[#A69A7D]">Cancel</button>
                <button
                  onClick={async () => {
                    await api.createPlacementAnnouncement(newAnnouncement);
                    showToast('Placement drive notice published to department');
                    setShowAnnouncementModal(false);
                    loadAllData();
                  }}
                  className="px-5 py-2 rounded-xl bg-[#F5C542] text-[#141009] font-bold text-xs hover:brightness-110"
                >
                  Publish Announcement
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI ORCHESTRATOR HUD MODAL */}
      <AnimatePresence>
        {showAIOrchestrator && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl p-6 rounded-3xl bg-[#1C160E] border border-[#F5C542]/40 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between border-b border-[#F5C542]/20 pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#F5C542]" />
                  <div>
                    <h3 className="text-base font-bold text-[#F4E9CF]">CareerBridge Agent Orchestrator</h3>
                    <p className="text-[11px] text-emerald-400 font-mono">7 Specialised Recruitment Agents Online</p>
                  </div>
                </div>
                <button onClick={() => setShowAIOrchestrator(false)} className="text-[#A69A7D] hover:text-[#F4E9CF]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { name: 'Job Matching Agent', desc: 'Analyzes student profile skills and calculates dynamic job match %.', status: 'Active (Gemini 2.5)' },
                  { name: 'Resume Intelligence Agent', desc: 'Extracts structure, detects missing sections, and suggests Tokyo keywords.', status: 'Active' },
                  { name: 'Skill Gap Agent', desc: 'Compares verified skills against requisitions and links Learning Academy courses.', status: 'Active' },
                  { name: 'Interview Intelligence Agent', desc: 'Generates company-specific technical and behavioral rubrics.', status: 'Active' },
                  { name: 'Recruitment Workflow Agent', desc: 'Tracks applicants across all 8 stages and flags pending actions.', status: 'Active' },
                  { name: 'Candidate Matching Agent', desc: 'Ranks candidate pools for recruiters against job specifications.', status: 'Active' },
                  { name: 'Career Path Agent', desc: 'Maps 2-year and 5-year trajectories for Tokyo AI engineering.', status: 'Active' }
                ].map((ag, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-black/50 border border-[#F5C542]/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#F4E9CF]">{ag.name}</span>
                      <span className="text-[9.5px] font-mono text-emerald-400">{ag.status}</span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D]">{ag.desc}</p>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-black/60 border border-[#F5C542]/20 text-xs text-[#A69A7D] flex items-center justify-between">
                <span>Orchestrator Mode: {activeRole.toUpperCase()} CONTEXT</span>
                <span className="text-emerald-400 font-mono font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  RBAC Grounded
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Simple Tag Icon helper component
const TagIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
    <path d="M7 7h.01" />
  </svg>
);
