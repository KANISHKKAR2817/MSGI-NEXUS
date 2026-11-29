import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Job } from '../types';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomDropdown } from '../components/common/CustomDropdown';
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
  Terminal,
  Bot,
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
  const [interviewQuestions, setInterviewQuestions] = useState<any[]>([
    {
      id: 'q1',
      type: 'Technical Architecture',
      question: 'At Sony AI, how would you design a low-latency real-time inference pipeline that ingests 60 FPS multi-camera video streams without causing GPU memory fragmentation?',
      key_concepts: 'TensorRT, Double Buffering, CUDA Streams, Shared Memory IPC',
      difficulty: 'Hard'
    },
    {
      id: 'q2',
      type: 'Algorithm & Systems',
      question: 'Explain the architectural difference between PyTorch DataParallel (DP) and DistributedDataParallel (DDP). Why is DDP preferred for cluster training?',
      key_concepts: 'Multi-process vs Multi-thread, GIL avoidance, Ring-AllReduce gradient sync',
      difficulty: 'Medium'
    },
    {
      id: 'q3',
      type: 'Robotics & Perception',
      question: 'How do you handle drift and cumulative sensor noise when fusing IMU and visual odometry data in ROS2?',
      key_concepts: 'Extended Kalman Filter (EKF), Factor Graph Optimization, robot_localization package',
      difficulty: 'Hard'
    },
    {
      id: 'q4',
      type: 'Behavioral & Cross-Cultural',
      question: 'Describe a scenario where you had to debug a failing production microservice under tight deadlines while collaborating with engineers across timezones (e.g. Tokyo and London).',
      key_concepts: 'Root cause analysis, asynchronous documentation, post-mortem blameless culture',
      difficulty: 'Behavioral'
    },
    {
      id: 'q5',
      type: 'System Design',
      question: 'Design an AI-driven resume matching and ranking system that processes 100,000 applicant documents with sub-second vector similarity retrieval.',
      key_concepts: 'HNSW Vector Indexing, Embeddings, Asynchronous Queues, Redis Caching',
      difficulty: 'Hard'
    }
  ]);

  // Skill Gap Benchmark Target
  const [selectedSkillGapTarget, setSelectedSkillGapTarget] = useState<'sony_ai' | 'deepmind' | 'nvidia' | 'tesla' | 'zoho'>('sony_ai');

  // Corridor Filter in Explore
  const [selectedLocationCorridor, setSelectedLocationCorridor] = useState<string>('all');

  // Interview Sandbox State
  const [activeSandboxQuestionId, setActiveSandboxQuestionId] = useState<string | null>(null);
  const [sandboxAnswer, setSandboxAnswer] = useState<string>('');
  const [sandboxEvalResult, setSandboxEvalResult] = useState<any | null>(null);
  const [isSandboxEvaluating, setIsSandboxEvaluating] = useState<boolean>(false);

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
        }).catch(err => { console.error('getJobs error:', err); return []; }),
        api.getUserApplications().catch(() => []),
        api.getRecruiterApplicants().catch(() => []),
        api.getReferrals().catch(() => []),
        api.getInterviews().catch(() => []),
        api.searchTalent().catch(() => []),
        api.getFacultyPlacementInsights().catch(() => null),
        api.getPlacementAnnouncements().catch(() => []),
        api.getRecruiterAnalytics().catch(() => null),
        api.getSavedJobs().catch(() => [])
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

  useEffect(() => {
    if (activeTab === 'interview_prep' && interviewQuestions.length === 0) {
      handleRunInterviewPrep(interviewPrepRole.title, interviewPrepRole.company);
    }
  }, [activeTab]);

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

  // Handle Mock Answer Evaluation in Interview Sandbox
  const handleEvaluateMockAnswer = async (q: any) => {
    if (!sandboxAnswer.trim()) {
      showToast('Please draft your answer in the sandbox before evaluating.');
      return;
    }
    setIsSandboxEvaluating(true);
    try {
      const res = await api.aiInterviewEval(
        interviewPrepRole.company,
        interviewPrepRole.title,
        q.question,
        q.key_concepts,
        sandboxAnswer
      );
      setSandboxEvalResult(res);
      showToast(`Evaluation complete! Score: ${res.score}%`);
    } catch (err) {
      showToast('Error evaluating response. Please try again.');
    } finally {
      setIsSandboxEvaluating(false);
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

      {/* 2. Streamlined Workflow Navigation Dock (Equally Spaced Single Line · Topics Only) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="rounded-2xl p-1.5 sm:p-2 bg-[#17120A]/90 border border-[#F5C542]/25 shadow-xl backdrop-blur-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#F5C542]/5 to-transparent blur-2xl pointer-events-none" />

        {/* The Tabs Container - Perfectly Full-Width & Equally Spaced */}
        <div className="relative z-10 w-full">
          {/* STUDENT TABS (Exact 6-Column Grid: 100% Full Width · Mathematically Equal Spacing) */}
          {activeRole === 'student' && (
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2 w-full">
              {[
                { id: 'overview', label: 'Career Overview', icon: TrendingUp },
                { id: 'explore', label: 'Explore Jobs', icon: Search },
                { id: 'resume_suite', label: 'AI Resume Suite', icon: Sparkles },
                { id: 'skill_gap', label: 'Skill Gap Analysis', icon: Target },
                { id: 'interview_prep', label: 'Interview Preparation', icon: HelpCircle },
                { id: 'profile', label: 'Career Profile', icon: GraduationCap }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id === 'explore') {
                        setExploreSubView('all');
                      }
                    }}
                    className={`relative w-full px-2 sm:px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 text-center select-none overflow-hidden ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#D6AD55]'}`} />
                    <span className={`truncate ${isCurrent ? 'text-[#120D05] font-bold' : 'text-[#A89D88]'}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* ALUMNI TABS (Equally Distributed Across Bar) */}
          {activeRole === 'alumni' && (
            <div className="flex items-center gap-1.5 sm:gap-2 w-full overflow-x-auto no-scrollbar">
              {[
                { id: 'overview', label: 'Career Overview', icon: TrendingUp },
                { id: 'explore', label: 'Explore Opportunities', icon: Search },
                { id: 'recommended', label: 'Recommended Jobs', icon: Sparkles },
                { id: 'applications', label: 'My Applications', icon: FileText },
                { id: 'profile', label: 'My Professional Profile', icon: Award },
                { id: 'portfolio', label: 'Resume & Portfolio', icon: Layers },
                { id: 'post_job', label: 'Post a Job', icon: Plus },
                { id: 'refer_alumni', label: 'Refer Alumni', icon: UserCheck },
                { id: 'talent', label: 'Talent Discovery', icon: Users },
                { id: 'my_listings', label: 'My Job Listings', icon: Briefcase },
                { id: 'hiring_activity', label: 'Hiring Activity', icon: BarChart3 }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id === 'explore') {
                        setExploreSubView('all');
                      }
                    }}
                    className={`relative flex-1 min-w-fit px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 text-center select-none overflow-hidden ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#D6AD55]'}`} />
                    <span className={`truncate ${isCurrent ? 'text-[#120D05] font-bold' : 'text-[#A89D88]'}`}>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* FACULTY TABS (Equally Distributed Across Bar) */}
          {activeRole === 'faculty' && (
            <div className="flex items-center gap-1.5 sm:gap-2 w-full overflow-x-auto no-scrollbar">
              {[
                { id: 'overview', label: 'Career Overview', icon: TrendingUp },
                { id: 'dept_opportunities', label: 'Department Opportunities', icon: Briefcase },
                { id: 'placement_insights', label: 'Student Placement Insights', icon: BarChart3 },
                { id: 'eligible_students', label: 'Eligible Students', icon: GraduationCap },
                { id: 'internships', label: 'Internship Opportunities', icon: Clock },
                { id: 'activities', label: 'Placement Activities', icon: Calendar },
                { id: 'recruitment_drives', label: 'Recruitment Drives', icon: Target },
                { id: 'industry_connections', label: 'Industry Connections', icon: Building },
                { id: 'skill_insights', label: 'Department Skill Insights', icon: Cpu },
                { id: 'placement_reports', label: 'Placement Reports', icon: FileCheck }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id === 'explore') {
                        setExploreSubView('all');
                      }
                    }}
                    className={`relative flex-1 min-w-fit px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 text-center select-none overflow-hidden ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#D6AD55]'}`} />
                    <span className={`truncate ${isCurrent ? 'text-[#120D05] font-bold' : 'text-[#A89D88]'}`}>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* RECRUITER TABS (Equally Distributed Across Bar) */}
          {activeRole === 'recruiter' && (
            <div className="flex items-center gap-1.5 sm:gap-2 w-full overflow-x-auto no-scrollbar">
              {[
                { id: 'overview', label: 'Hiring Overview', icon: TrendingUp },
                { id: 'post_job', label: 'Post a Job', icon: Plus },
                { id: 'my_listings', label: 'My Job Listings', icon: Briefcase },
                { id: 'applicant_management', label: 'Applicant Management', icon: Users },
                { id: 'talent', label: 'Talent Search', icon: Search },
                { id: 'shortlisted', label: 'Shortlisted Candidates', icon: CheckCircle2 },
                { id: 'interview_management', label: 'Interview Management', icon: Calendar },
                { id: 'assessments', label: 'Assessments', icon: Cpu },
                { id: 'analytics', label: 'Recruitment Analytics', icon: BarChart3 },
                { id: 'company_profile', label: 'Company Profile', icon: Building },
                { id: 'settings', label: 'Hiring Settings', icon: ShieldCheck }
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id === 'explore') {
                        setExploreSubView('all');
                      }
                    }}
                    className={`relative flex-1 min-w-fit px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 text-center select-none overflow-hidden ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#F5C542] via-[#F8D572] to-[#E5AE2E] text-[#120D05] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'text-[#A89D88] hover:text-[#F4E9CF] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-[#120D05]' : 'text-[#D6AD55]'}`} />
                    <span className={`truncate ${isCurrent ? 'text-[#120D05] font-bold' : 'text-[#A89D88]'}`}>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          )}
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
                    <span className="text-xs font-mono text-emerald-400 font-bold">LIVE SYNC ({interviews.length})</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-b from-[#20180D]/90 to-[#140F08]/90 border border-[#F5C542]/25 space-y-3 max-h-[380px] overflow-y-auto">
                    {interviews.length > 0 ? (
                      interviews.map(i => (
                        <div key={i.id} className="p-3.5 rounded-xl bg-black/50 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#F4E9CF]">{i.company}</span>
                            <span className="px-2 py-0.5 rounded text-[9.5px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              {i.status === 'scheduled' ? 'ROUND 1 SCREEN' : i.status.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-xs text-[#D6AD55] font-medium">{i.title}</div>
                          <div className="text-[11px] font-mono text-[#A69A7D] flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-[#F5C542]" />
                            <span>{new Date(i.scheduled_at).toLocaleDateString()} at {new Date(i.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({i.timezone})</span>
                          </div>
                          <div className="pt-1 flex items-center justify-between">
                            <a
                              href={i.meeting_link}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center gap-1.5 shadow-sm"
                            >
                              <span>Join Google Meet</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <button
                              onClick={() => {
                                setActiveTab('interview_prep');
                                handleRunInterviewPrep(i.title, i.company);
                              }}
                              className="text-[11px] text-[#F5C542] hover:underline font-medium cursor-pointer"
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
                  <div className="p-4 rounded-2xl bg-[#1C160E] border border-[#F5C542]/20 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#F5C542] font-bold flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-[#F5C542]" />
                        MSEC Placement Cell Notices ({announcements.length})
                      </span>
                      <span className="text-[#A69A7D] text-[10px] font-mono">AUTUMN 2026</span>
                    </div>
                    <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
                      {announcements.map(ann => (
                        <div key={ann.id} className="p-3 rounded-xl bg-black/40 border border-[#594522]/20 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#F4E9CF] truncate">{ann.title}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold shrink-0 ${
                              ann.priority === 'high' ? 'bg-red-500/15 text-red-400 border border-red-500/30' : 'bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30'
                            }`}>
                              {ann.priority.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#A69A7D] leading-relaxed">
                            {ann.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Global Placement Corridors Matrix */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#F5C542]" />
                    Global Placement Corridors &amp; Cohort Demand
                  </h3>
                  <span className="text-xs font-mono text-[#D6AD55]">AUTONOMOUS COHORT 2026</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      name: 'Tokyo Autonomous AI Corridor',
                      roles: '12 Active Requisitions',
                      salary: '¥11.0M - ¥16.5M',
                      fit: '88.4%',
                      companies: 'Sony AI, Woven by Toyota, Rakuten',
                      accent: 'border-[#F5C542]/30',
                      badge: 'TIER-1 FAST-TRACK'
                    },
                    {
                      name: 'Silicon Valley Frontier Track',
                      roles: '8 Active Requisitions',
                      salary: '$165,000 - $310,000',
                      fit: '86.2%',
                      companies: 'OpenAI, Anthropic, Nvidia, Apple',
                      accent: 'border-emerald-500/30',
                      badge: 'REASONING & GPU'
                    },
                    {
                      name: 'European Cyber-Physical Track',
                      roles: '7 Active Requisitions',
                      salary: '€72,000 - €110,000',
                      fit: '82.5%',
                      companies: 'DeepMind, ASML, Siemens Mobility',
                      accent: 'border-sky-500/30',
                      badge: 'DEEPTECH CLUSTERS'
                    },
                    {
                      name: 'India High-Tech GCC Core',
                      roles: '15 Active Requisitions',
                      salary: '₹22.0 - ₹55.0 LPA',
                      fit: '94.0%',
                      companies: 'Zoho, Goldman Sachs, Qualcomm, AWS',
                      accent: 'border-purple-500/30',
                      badge: 'CAMPUS DIRECT'
                    }
                  ].map((corridor, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl bg-[#1C160E] border ${corridor.accent} hover:border-[#F5C542]/70 transition-all space-y-2`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-[#F5C542] border border-[#F5C542]/20 font-bold">
                          {corridor.badge}
                        </span>
                        <span className="text-xs font-mono text-emerald-400 font-bold">{corridor.fit} FIT</span>
                      </div>
                      <div className="text-sm font-bold text-[#F4E9CF]">{corridor.name}</div>
                      <div className="text-xs font-mono text-[#D6AD55]">{corridor.salary}</div>
                      <p className="text-[11px] text-[#A69A7D]">{corridor.roles} · {corridor.companies}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Career Milestones & Live Pipeline Stream */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#21180D] via-[#1A140B] to-[#140F08] border border-[#F5C542]/25 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Verified Candidate Milestones (Aryan Sen — STD-2024-042)
                  </h4>
                  <span className="text-[11px] font-mono text-[#A69A7D]">INSTITUTIONAL SYNC VERIFIED</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-black/40 border border-[#594522]/25 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#F4E9CF]">Sony AI Tokyo Screen</span>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[9.5px] font-bold">SCHEDULED</span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D]">Round 1 Technical Architecture screen confirmed via Google Meet. Mentored by Kenji Sato.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-black/40 border border-[#594522]/25 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#F4E9CF]">DeepMind Research Track</span>
                      <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400 font-mono text-[9.5px] font-bold">DEAN NOMINATED</span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D]">Shortlisted for London/Tokyo reasoning fellowship. Capstone distinction approved.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-black/40 border border-[#594522]/25 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#F4E9CF]">CUDA Systems Assessment</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] font-mono text-[9.5px] font-bold">INVITE READY</span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D]">Nvidia campus recruitment committee issued technical screen invite for 4x Jetson speedup capstone.</p>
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

                  {/* Regional Corridor Selector Pills */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 pb-1">
                    <span className="text-[11px] font-mono text-[#D6AD55] font-semibold flex items-center gap-1 mr-1">
                      <MapPin className="w-3.5 h-3.5 text-[#F5C542]" />
                      REGIONAL CORRIDOR:
                    </span>
                    {[
                      { id: 'all', label: 'All Global Corridors', count: jobs.length },
                      { id: 'tokyo', label: 'Tokyo & Japan Track', count: jobs.filter(j => j.location.toLowerCase().includes('tokyo') || j.location.toLowerCase().includes('japan') || j.location.toLowerCase().includes('osaka')).length },
                      { id: 'na', label: 'North America / US', count: jobs.filter(j => j.location.toLowerCase().includes('francisco') || j.location.toLowerCase().includes('alto') || j.location.toLowerCase().includes('cupertino') || j.location.toLowerCase().includes('redmond') || j.location.toLowerCase().includes('seattle') || j.location.toLowerCase().includes('austin') || j.location.toLowerCase().includes('toronto') || j.location.toLowerCase().includes('sunnyvale') || j.location.toLowerCase().includes('jose') || j.location.toLowerCase().includes('usa')).length },
                      { id: 'europe', label: 'Europe & UK Cluster', count: jobs.filter(j => j.location.toLowerCase().includes('london') || j.location.toLowerCase().includes('munich') || j.location.toLowerCase().includes('veldhoven') || j.location.toLowerCase().includes('dublin') || j.location.toLowerCase().includes('zurich') || j.location.toLowerCase().includes('geneva') || j.location.toLowerCase().includes('paris') || j.location.toLowerCase().includes('cambridge') || j.location.toLowerCase().includes('france') || j.location.toLowerCase().includes('germany') || j.location.toLowerCase().includes('uk') || j.location.toLowerCase().includes('switzerland')).length },
                      { id: 'india', label: 'India High-Tech Hubs', count: jobs.filter(j => j.location.toLowerCase().includes('bengaluru') || j.location.toLowerCase().includes('chennai') || j.location.toLowerCase().includes('india')).length }
                    ].map(corridor => {
                      const isCorridorActive = selectedLocationCorridor === corridor.id;
                      return (
                        <button
                          key={corridor.id}
                          type="button"
                          onClick={() => setSelectedLocationCorridor(corridor.id)}
                          className={`px-3 py-1 rounded-xl text-xs transition-all cursor-pointer flex items-center gap-1.5 border ${
                            isCorridorActive
                              ? 'bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] font-bold border-[#F5C542] shadow-[0_0_10px_rgba(245,197,66,0.3)]'
                              : 'bg-black/50 border-[#F5C542]/20 text-[#A69A7D] hover:text-[#F4E9CF] hover:bg-black/80'
                          }`}
                        >
                          <span>{corridor.label}</span>
                          <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                            isCorridorActive ? 'bg-black/25 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'
                          }`}>
                            {corridor.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Filter Bar */}
                  <div className="p-4 rounded-2xl bg-[#20180D]/90 border border-[#F5C542]/20 flex flex-wrap gap-3 items-center justify-between">
                    <div className="flex-1 min-w-[240px] relative">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#A69A7D]" />
                      <input
                        type="text"
                        placeholder="Search by job title, company (OpenAI, Sony AI, DeepMind), or skills (CUDA, PyTorch)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF] text-xs focus:outline-none focus:border-[#F5C542]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <CustomDropdown
                        value={filterWorkType}
                        onChange={(val) => setFilterWorkType(val)}
                        label="Work Mode"
                        menuWidth="w-48"
                        options={[
                          { value: 'all', label: 'All Modes' },
                          { value: 'remote', label: 'Remote' },
                          { value: 'hybrid', label: 'Hybrid' },
                          { value: 'onsite', label: 'On-Site' }
                        ]}
                      />

                      <CustomDropdown
                        value={filterJobType}
                        onChange={(val) => setFilterJobType(val)}
                        label="Job Type"
                        menuWidth="w-44"
                        options={[
                          { value: 'all', label: 'All Types' },
                          { value: 'full-time', label: 'Full-Time' },
                          { value: 'internship', label: 'Internship' }
                        ]}
                      />

                      <CustomDropdown
                        value={filterLocation}
                        onChange={(val) => setFilterLocation(val)}
                        label="Location"
                        menuWidth="w-52"
                        options={[
                          { value: 'all', label: 'All Locations' },
                          { value: 'Tokyo', label: 'Tokyo Corridor' },
                          { value: 'London', label: 'London / Europe' },
                          { value: 'Bengaluru', label: 'Bengaluru Hub' },
                          { value: 'San Francisco', label: 'San Francisco' }
                        ]}
                      />
                    </div>
                  </div>

                  {/* Jobs Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(() => {
                      const filtered = jobs.filter(j => {
                        if (searchQuery.trim()) {
                          const q = searchQuery.toLowerCase();
                          const matchTitle = j.title?.toLowerCase().includes(q);
                          const matchCompany = j.company?.toLowerCase().includes(q);
                          const matchLoc = j.location?.toLowerCase().includes(q);
                          const matchReq = Array.isArray(j.requirements)
                            ? j.requirements.some(r => r.toLowerCase().includes(q))
                            : false;
                          if (!matchTitle && !matchCompany && !matchLoc && !matchReq) return false;
                        }
                        if (filterWorkType !== 'all' && j.work_type?.toLowerCase() !== filterWorkType.toLowerCase()) {
                          return false;
                        }
                        if (filterJobType !== 'all' && j.job_type?.toLowerCase() !== filterJobType.toLowerCase()) {
                          return false;
                        }
                        if (filterLocation !== 'all' && !j.location?.toLowerCase().includes(filterLocation.toLowerCase())) {
                          return false;
                        }
                        if (exploreSubView === 'internships' || activeTab === 'internships') {
                          return j.job_type === 'internship';
                        }
                        if (exploreSubView === 'recommended' || activeTab === 'recommended') {
                          return (j.match_score || 0) >= 85;
                        }
                        if (selectedLocationCorridor === 'tokyo') {
                          return j.location.toLowerCase().includes('tokyo') || j.location.toLowerCase().includes('japan') || j.location.toLowerCase().includes('osaka');
                        }
                        if (selectedLocationCorridor === 'na') {
                          return j.location.toLowerCase().includes('francisco') || j.location.toLowerCase().includes('alto') || j.location.toLowerCase().includes('cupertino') || j.location.toLowerCase().includes('redmond') || j.location.toLowerCase().includes('seattle') || j.location.toLowerCase().includes('austin') || j.location.toLowerCase().includes('toronto') || j.location.toLowerCase().includes('sunnyvale') || j.location.toLowerCase().includes('jose') || j.location.toLowerCase().includes('usa');
                        }
                        if (selectedLocationCorridor === 'europe') {
                          return j.location.toLowerCase().includes('london') || j.location.toLowerCase().includes('munich') || j.location.toLowerCase().includes('veldhoven') || j.location.toLowerCase().includes('dublin') || j.location.toLowerCase().includes('zurich') || j.location.toLowerCase().includes('geneva') || j.location.toLowerCase().includes('paris') || j.location.toLowerCase().includes('cambridge') || j.location.toLowerCase().includes('france') || j.location.toLowerCase().includes('germany') || j.location.toLowerCase().includes('uk') || j.location.toLowerCase().includes('switzerland');
                        }
                        if (selectedLocationCorridor === 'india') {
                          return j.location.toLowerCase().includes('bengaluru') || j.location.toLowerCase().includes('chennai') || j.location.toLowerCase().includes('india');
                        }
                        return true;
                      });

                      if (filtered.length === 0) {
                        return (
                          <div className="col-span-full p-12 text-center rounded-2xl bg-[#1C160E] border border-[#F5C542]/20">
                            <Briefcase className="w-12 h-12 text-[#F5C542]/40 mx-auto mb-3" />
                            <h4 className="text-base font-bold text-[#F4E9CF]">No opportunities found matching your criteria</h4>
                            <p className="text-xs text-[#A69A7D] mt-1 max-w-md mx-auto">
                              Try resetting the corridor filter or clearing the search query to explore opportunities across all regions.
                            </p>
                            <button
                              onClick={() => {
                                setSelectedLocationCorridor('all');
                                setSearchQuery('');
                                setFilterWorkType('all');
                                setFilterJobType('all');
                                setFilterLocation('all');
                                setExploreSubView('all');
                              }}
                              className="mt-4 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer"
                            >
                              Clear All Filters ({jobs.length} total jobs)
                            </button>
                          </div>
                        );
                      }

                      return filtered.map(j => (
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
                              {(Array.isArray(j.requirements)
                                ? j.requirements
                                : typeof j.requirements === 'string'
                                ? (j.requirements as string).split(',').map(s => s.trim())
                                : []
                              ).slice(0, 4).map((r, idx) => (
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
                      ));
                    })()}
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
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#F5C542]" />
                    AI Interview Preparation &amp; Technical Question Bank
                  </h3>
                  <p className="text-xs text-[#A69A7D]">Role-specific questions engineered for Tokyo robotics, Silicon Valley tech giants, and global AI labs.</p>
                </div>
              </div>

              {/* Company Selector Quick-Switch Buttons */}
              <div className="p-3.5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/20 space-y-2">
                <div className="text-[11px] font-mono text-[#D6AD55] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                  SELECT TARGET COMPANY QUESTION BANK:
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { company: 'Sony AI', role: 'Lead AI Systems & Perception Engineer', badge: 'Tokyo Track' },
                    { company: 'Google DeepMind', role: 'Research Scientist — Autonomous Reasoning', badge: 'London / Tokyo' },
                    { company: 'OpenAI', role: 'Frontier AI Research Engineer — Reasoning & Alignment', badge: 'San Francisco' },
                    { company: 'Anthropic', role: 'Interpretability & Frontier Alignment Scientist', badge: 'San Francisco' },
                    { company: 'DeepSeek AI Lab', role: 'Large Language Model Scaling & Architecture Engineer', badge: 'Frontier LLM' },
                    { company: 'Nvidia', role: 'Senior CUDA & TensorRT Systems Engineer', badge: 'Accelerated GPU' },
                    { company: 'Apple', role: 'CoreOS & Low-Level Systems Runtime Engineer', badge: 'Cupertino' },
                    { company: 'Tesla', role: 'Autopilot Navigation & Controls Engineer', badge: 'Autonomous FSD' },
                    { company: 'Qualcomm', role: 'NPU Compiler & Edge AI Inference Architect', badge: 'Edge AI Silicon' },
                    { company: 'Zoho Corporation', role: 'Core Product Architect — Zoho Creator Engine', badge: 'High-Concurrency' },
                    { company: 'Amazon AWS', role: 'Distributed Systems & Cloud Architect', badge: 'Cloud Fabric' }
                  ].map(c => {
                    const isSelected = interviewPrepRole.company.toLowerCase().includes(c.company.toLowerCase()) ||
                      c.company.toLowerCase().includes(interviewPrepRole.company.toLowerCase());
                    return (
                      <button
                        key={c.company}
                        onClick={() => handleRunInterviewPrep(c.role, c.company)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] border-[#F5C542] shadow-[0_0_12px_rgba(245,197,66,0.3)]'
                            : 'bg-black/50 border-[#F5C542]/25 text-[#D6AD55] hover:bg-black/80 hover:border-[#F5C542]/50'
                        }`}
                      >
                        <span>{c.company}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono font-bold ${
                          isSelected ? 'bg-black/20 text-[#141009]' : 'bg-[#F5C542]/10 text-[#A69A7D]'
                        }`}>
                          {c.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Semantic Requisition & Candidate Telemetry Matrix */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#2A1E0E] via-[#20180D] to-[#17120B] border border-[#F5C542]/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542] shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#F4E9CF]">Candidate Dossier: {user?.full_name || 'Aryan Sen'} (CSE Dept)</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold">
                        SEMANTIC FIT: 94.2%
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] font-mono text-[10px] font-bold">
                        {interviewQuestions.length} QUESTIONS LOADED
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D] mt-0.5">
                      Target Role: <strong className="text-[#F5C542]">{interviewPrepRole.title}</strong> @ <strong className="text-[#F4E9CF]">{interviewPrepRole.company}</strong> · Evaluated by Gemini 2.5 Placement Agent
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href="https://meet.google.com/sony-ai-msec-screen"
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

                      {/* Mock Answer Practice Sandbox Button */}
                      <div className="pt-2 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeSandboxQuestionId === (q.id || String(idx))) {
                              setActiveSandboxQuestionId(null);
                              setSandboxEvalResult(null);
                            } else {
                              setActiveSandboxQuestionId(q.id || String(idx));
                              setSandboxAnswer('');
                              setSandboxEvalResult(null);
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-black/40 hover:bg-[#2C2114] border border-[#F5C542]/30 text-xs font-semibold text-[#F4E9CF] flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          <Terminal className="w-3.5 h-3.5 text-[#F5C542]" />
                          <span>{activeSandboxQuestionId === (q.id || String(idx)) ? 'Close Practice Sandbox' : 'Practice Answering with AI Rubric'}</span>
                        </button>
                      </div>

                      {/* Expanded Sandbox */}
                      {activeSandboxQuestionId === (q.id || String(idx)) && (
                        <div className="p-4 rounded-xl bg-black/60 border border-[#F5C542]/30 space-y-3 animate-in fade-in">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#F5C542] flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                              Candidate Response Sandbox (Evaluated in Real-Time)
                            </span>
                            <span className="text-[10px] font-mono text-[#A69A7D]">TARGET: {interviewPrepRole.company}</span>
                          </div>
                          <textarea
                            rows={4}
                            value={sandboxAnswer}
                            onChange={(e) => setSandboxAnswer(e.target.value)}
                            placeholder="Draft your architectural approach, code snippets, or system tradeoffs here..."
                            className="w-full p-3 rounded-xl bg-[#120E08] border border-[#F5C542]/20 text-[#F4E9CF] text-xs font-mono focus:outline-none focus:border-[#F5C542] leading-relaxed resize-none"
                          />
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-[#A69A7D]">
                              {sandboxAnswer.length} characters typed
                            </span>
                            <button
                              type="button"
                              disabled={isSandboxEvaluating}
                              onClick={() => handleEvaluateMockAnswer(q)}
                              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-md flex items-center gap-2"
                            >
                              {isSandboxEvaluating ? (
                                <>
                                  <div className="w-3 h-3 rounded-full border-2 border-black border-t-transparent animate-spin" />
                                  <span>Evaluating against rubric...</span>
                                </>
                              ) : (
                                <>
                                  <Bot className="w-3.5 h-3.5" />
                                  <span>Evaluate with AI Rubric</span>
                                </>
                              )}
                            </button>
                          </div>

                          {/* Evaluation Scorecard */}
                          {sandboxEvalResult && (
                            <div className="p-4 rounded-xl bg-[#1A140B] border border-[#F5C542]/40 space-y-3 mt-3 animate-in fade-in">
                              <div className="flex items-center justify-between border-b border-[#F5C542]/20 pb-2">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-[#F4E9CF]">Gemini Placement Evaluation:</span>
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                                    sandboxEvalResult.score >= 80 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-300'
                                  }`}>
                                    SCORE: {sandboxEvalResult.score}% · {sandboxEvalResult.verdict}
                                  </span>
                                </div>
                                <span className="text-[10px] font-mono text-[#D6AD55]">{sandboxEvalResult.evaluated_at}</span>
                              </div>

                              <p className="text-xs text-[#D6AD55] leading-relaxed">
                                {sandboxEvalResult.coaching_feedback}
                              </p>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                                  <span className="font-bold text-emerald-400 block text-[11px]">Matched Strengths:</span>
                                  <ul className="list-disc list-inside space-y-0.5 text-[#C8BDA6] text-[11px]">
                                    {(sandboxEvalResult.rubric_matched || []).map((m: string, i: number) => (
                                      <li key={i}>{m}</li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-1">
                                  <span className="font-bold text-amber-300 block text-[11px]">Recommended Refinements:</span>
                                  <ul className="list-disc list-inside space-y-0.5 text-[#C8BDA6] text-[11px]">
                                    {(sandboxEvalResult.missing_concepts || []).map((c: string, i: number) => (
                                      <li key={i}>{c}</li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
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
          {activeTab === 'skill_gap' && (() => {
            const skillGapProfiles: Record<string, {
              targetName: string;
              targetRole: string;
              company: string;
              cosineSimilarity: string;
              fitTag: string;
              vectorCount: string;
              vectorPercentage: string;
              criticalGapsCount: string;
              criticalGapsDesc: string;
              clearanceTime: string;
              clearanceSubtitle: string;
              dimensions: Array<{ name: string; score: number; status: string; verifiedBy: string; isGap?: boolean }>;
              academicCourse: {
                code: string;
                title: string;
                instructor: string;
                description: string;
                credits: string;
              };
              alumniBridge: {
                id: string;
                mentor: string;
                designation: string;
                company: string;
                batch: string;
                focus: string;
                slot: string;
              };
            }> = {
              sony_ai: {
                targetName: 'Tokyo Robotics & AI Corridor',
                targetRole: 'Lead AI Systems Engineer',
                company: 'Sony AI Tokyo',
                cosineSimilarity: '88.4%',
                fitTag: 'TIER-1 READY',
                vectorCount: '14 / 16 MATCH',
                vectorPercentage: '87.5%',
                criticalGapsCount: '2 Gaps',
                criticalGapsDesc: 'NCCL Ring All-Reduce & Triton GPU Fusions',
                clearanceTime: '14 Days',
                clearanceSubtitle: 'Via MSEC Faculty Elective & Alumni Mentor',
                dimensions: [
                  { name: 'PyTorch 2.0 & Distributed Autograd', score: 96, status: 'MATCH', verifiedBy: 'STD-2024-042 Capstone Project' },
                  { name: 'CUDA C++ & GPU Kernel Optimization', score: 88, status: 'MATCH', verifiedBy: 'TensorRT Acceleration Lab' },
                  { name: 'ROS2 Humble Perception & Navigation2', score: 92, status: 'MATCH', verifiedBy: 'Tokyo Robotics Autonomous Stack' },
                  { name: 'Computer Vision & Multi-Camera Fusion', score: 90, status: 'MATCH', verifiedBy: 'MSEC Computer Vision Honors' },
                  { name: 'NCCL Multi-Node Interconnects', score: 68, status: 'CRITICAL GAP', verifiedBy: 'Missing: Ring All-Reduce Distributed Lab', isGap: true },
                  { name: 'OpenAI Triton Kernel Fusions', score: 64, status: 'GAP', verifiedBy: 'Missing: FlashAttention Triton Implementation', isGap: true },
                  { name: 'Docker, Linux Kernel & eBPF Telemetry', score: 94, status: 'MATCH', verifiedBy: 'Production Infrastructure Verified' },
                  { name: 'Technical Japanese for Robotics (JLPT N3)', score: 84, status: 'MATCH', verifiedBy: 'MSGI Institutional Language Certification' }
                ],
                academicCourse: {
                  code: 'FAC-2024-008',
                  title: 'Advanced NCCL & Multi-GPU Distributed Communication',
                  instructor: 'Dr. R. Ramanathan (Professor & HoD CSE)',
                  description: '4-week intensive elective covering Ring All-Reduce, InfiniBand RDMA, and PyTorch DDP optimization.',
                  credits: 'Grants 3 Academic Credits'
                },
                alumniBridge: {
                  id: 'ALM-2024-012',
                  mentor: 'Kenji Sato',
                  designation: 'Senior AI Research Engineer',
                  company: 'Sony AI Tokyo',
                  batch: 'Batch 2021',
                  focus: '1:1 Direct code review and architectural walkthrough of FlashAttention kernel fusions and ROS2 perception stacks.',
                  slot: 'Next Slot: Thursday 6:00 PM JST'
                }
              },
              deepmind: {
                targetName: 'London Frontier AI Track',
                targetRole: 'Research Scientist — Autonomous Reasoning',
                company: 'Google DeepMind London',
                cosineSimilarity: '85.6%',
                fitTag: 'RESEARCH READY',
                vectorCount: '13 / 16 MATCH',
                vectorPercentage: '81.2%',
                criticalGapsCount: '3 Gaps',
                criticalGapsDesc: 'Monte-Carlo Tree Search, JAX XLA & Formal Logic',
                clearanceTime: '18 Days',
                clearanceSubtitle: 'Via DeepMind Partner Lab Supervised Track',
                dimensions: [
                  { name: 'Mathematical Foundations & Statistical Learning', score: 94, status: 'MATCH', verifiedBy: 'MSEC Advanced Linear Algebra' },
                  { name: 'Reinforcement Learning from Human Feedback (RLHF)', score: 91, status: 'MATCH', verifiedBy: 'Deep Learning Specialization' },
                  { name: 'JAX & XLA Vectorized Accelerators', score: 62, status: 'GAP', verifiedBy: 'Missing: Distributed JAX TPU Pod Operations', isGap: true },
                  { name: 'Transformers & Latent Attention Architectures', score: 89, status: 'MATCH', verifiedBy: 'Frontier LLM Research Paper' },
                  { name: 'Monte Carlo Tree Search (MCTS) with Policy Nets', score: 65, status: 'CRITICAL GAP', verifiedBy: 'Missing: AlphaZero Architecture Studio', isGap: true },
                  { name: 'Graph Neural Networks & Relational Reasoning', score: 88, status: 'MATCH', verifiedBy: 'MSEC Knowledge Graph Elective' },
                  { name: 'Formal Proof Verification in Lean 4', score: 58, status: 'CRITICAL GAP', verifiedBy: 'Missing: Automated Theorem Proving Lab', isGap: true },
                  { name: 'Large-Scale Multi-Node Model Sharding', score: 92, status: 'MATCH', verifiedBy: 'Megatron-LM Sharded Cluster Lab' }
                ],
                academicCourse: {
                  code: 'FAC-2024-014',
                  title: 'Advanced Reinforcement Learning & Formal Mathematical Logic',
                  instructor: 'Dr. Maya Lin (Adjunct Research Faculty, DeepMind Lab)',
                  description: 'Comprehensive 4-week module covering AlphaZero search primitives, Lean 4 provers, and JAX Pallas kernels.',
                  credits: 'Grants 4 Academic Credits'
                },
                alumniBridge: {
                  id: 'ALM-2024-002',
                  mentor: 'Dr. Maya Lin',
                  designation: 'Staff Research Scientist',
                  company: 'Google DeepMind London',
                  batch: 'Batch 2018',
                  focus: 'Advising on doctoral & lab applications, research proposal drafting, and reasoning model evaluation benchmarks.',
                  slot: 'Next Slot: Friday 5:30 PM GMT'
                }
              },
              nvidia: {
                targetName: 'Silicon Valley GPU Computing Track',
                targetRole: 'Senior CUDA & TensorRT Systems Engineer',
                company: 'Nvidia Accelerated Computing',
                cosineSimilarity: '91.2%',
                fitTag: 'SILICON ELITE',
                vectorCount: '15 / 16 MATCH',
                vectorPercentage: '93.7%',
                criticalGapsCount: '1 Gap',
                criticalGapsDesc: 'Hopper & Blackwell Warp Specialization (WGMMA)',
                clearanceTime: '9 Days',
                clearanceSubtitle: 'Direct Hardware Clearance on MSEC DGX Spark Clusters',
                dimensions: [
                  { name: 'CUDA C++ Memory Hierarchy & Shared Memory', score: 95, status: 'MATCH', verifiedBy: 'GPU Architecture Lab' },
                  { name: 'TensorRT Model Quantization FP8 / INT4', score: 93, status: 'MATCH', verifiedBy: 'TensorRT Acceleration Benchmark' },
                  { name: 'Hopper Asynchronous WGMMA Barrier Primitives', score: 64, status: 'CRITICAL GAP', verifiedBy: 'Missing: TMA / WGMMA Warp Specialization Lab', isGap: true },
                  { name: 'HPC Profiling with Nvidia Nsight Compute & Systems', score: 91, status: 'MATCH', verifiedBy: 'MSEC High Performance Lab' },
                  { name: 'PyTorch Custom C++ & CUDA C Extensions', score: 92, status: 'MATCH', verifiedBy: 'CUDA Extension Capstone' },
                  { name: 'NVLink 4.0 Fabric & Distributed GEMM', score: 88, status: 'MATCH', verifiedBy: 'Multi-GPU Scalability Benchmark' },
                  { name: 'Low-Latency Cache-Coherent Memory Systems', score: 94, status: 'MATCH', verifiedBy: 'Computer Architecture Honors' },
                  { name: 'SIMD / Tensor Core Micro-benchmarking', score: 89, status: 'MATCH', verifiedBy: 'Hardware Emulation Studio' }
                ],
                academicCourse: {
                  code: 'FAC-2024-022',
                  title: 'GPU Microarchitecture & Blackwell Warp-Level Programming',
                  instructor: 'Dr. K. Swaminathan (Dean of Computing Architecture)',
                  description: 'Hands-on hardware lab on MSEC Nvidia DGX Station covering Warp Group Matrix Multiply, TMA asynchronous copies, and CUTLASS 3.x.',
                  credits: 'Grants 3 Academic Credits'
                },
                alumniBridge: {
                  id: 'ALM-2024-006',
                  mentor: 'Ananya Deshmukh',
                  designation: 'Senior GPU Computing Systems Engineer',
                  company: 'Nvidia Santa Clara',
                  batch: 'Batch 2020',
                  focus: 'Walkthrough of Nvidia systems interview bar, technical CUDA live-coding, and TensorRT engine optimization.',
                  slot: 'Next Slot: Wednesday 8:00 AM PST'
                }
              },
              tesla: {
                targetName: 'Autonomous Vehicle & FSD Track',
                targetRole: 'Autopilot Navigation & Controls Engineer',
                company: 'Tesla Autopilot',
                cosineSimilarity: '87.0%',
                fitTag: 'MISSION CRITICAL',
                vectorCount: '13 / 16 MATCH',
                vectorPercentage: '81.2%',
                criticalGapsCount: '2 Gaps',
                criticalGapsDesc: 'RTOS Determinism & Kalman Filter State Estimation',
                clearanceTime: '16 Days',
                clearanceSubtitle: 'Via Autonomous Robotics Lab Simulation Hardware',
                dimensions: [
                  { name: 'Autonomous Trajectory Planning & Model Predictive Control (MPC)', score: 86, status: 'MATCH', verifiedBy: 'Robotics Controls Lab' },
                  { name: 'Real-Time SLAM & 3D Occupancy Networks', score: 90, status: 'MATCH', verifiedBy: 'Occupancy Flow Capstone' },
                  { name: 'RTOS Deterministic C++20 for Safety Runtimes', score: 67, status: 'CRITICAL GAP', verifiedBy: 'Missing: Hard Real-Time POSIX Threads Lab', isGap: true },
                  { name: 'Extended Kalman Filters (EKF) & Sensor Fusion', score: 65, status: 'GAP', verifiedBy: 'Missing: IMU / Vision Fusion EKF Implementation', isGap: true },
                  { name: 'Deep Learning for Multi-Camera Video Perception', score: 92, status: 'MATCH', verifiedBy: 'Spatial Perception Honors' },
                  { name: 'CAN Bus & Automotive Ethernet Communication Protocols', score: 88, status: 'MATCH', verifiedBy: 'Embedded Systems Certification' },
                  { name: 'Point Cloud Feature Extraction & LiDAR/Stereo Processing', score: 94, status: 'MATCH', verifiedBy: '3D Geometry Studio' },
                  { name: 'ISO 26262 ASIL-D Functional Safety Verification', score: 85, status: 'MATCH', verifiedBy: 'Automotive Systems Lab' }
                ],
                academicCourse: {
                  code: 'FAC-2024-031',
                  title: 'Real-Time Cyber-Physical Systems & Autonomous Vehicle Dynamics',
                  instructor: 'Dr. S. Balasubramanian (Director of Robotics)',
                  description: 'Comprehensive laboratory covering RT-Linux deterministic scheduling, MPC controllers, and sensor fusion EKF.',
                  credits: 'Grants 4 Academic Credits'
                },
                alumniBridge: {
                  id: 'ALM-2024-003',
                  mentor: 'Akira Tanaka',
                  designation: 'Founder & CEO (Autonomous Drones)',
                  company: 'DroneFlow Inc. (ex-Tesla Autopilot)',
                  batch: 'Batch 2019',
                  focus: 'Simulation testing in Carla/Unreal, real-time safety critical code reviews, and autonomous stack system design.',
                  slot: 'Next Slot: Saturday 10:00 AM PST'
                }
              },
              zoho: {
                targetName: 'Enterprise SaaS Core Architecture Track',
                targetRole: 'Core Product Architect — High Concurrency',
                company: 'Zoho Corporation',
                cosineSimilarity: '94.5%',
                fitTag: 'INSTANT CLEARANCE',
                vectorCount: '16 / 16 MATCH',
                vectorPercentage: '100%',
                criticalGapsCount: '0 Gaps',
                criticalGapsDesc: 'Zero Critical Gaps — 100% Core Competency Match',
                clearanceTime: '3 Days',
                clearanceSubtitle: 'Direct Campus Placement Priority Clearance',
                dimensions: [
                  { name: 'Distributed Database Systems & LSM Storage Engines', score: 96, status: 'MATCH', verifiedBy: 'Database Systems Specialization' },
                  { name: 'Java / Go High-Concurrency Reactive Streams', score: 98, status: 'MATCH', verifiedBy: 'Backend Engineering Honors' },
                  { name: 'Microservices RPC Protocols & Custom gRPC Fabric', score: 95, status: 'MATCH', verifiedBy: 'Production SaaS Project' },
                  { name: 'Multi-Tenant Security & Role-Based Zero Trust', score: 93, status: 'MATCH', verifiedBy: 'Information Security Lab' },
                  { name: 'Cache Coherence & Distributed Memory Fabrics', score: 94, status: 'MATCH', verifiedBy: 'High Performance Cache Audit' },
                  { name: 'Event-Driven Architectures with Kafka / Apache Pulsar', score: 92, status: 'MATCH', verifiedBy: 'Streaming Data Pipeline' },
                  { name: 'Linux Kernel TCP Network Stack Optimization', score: 91, status: 'MATCH', verifiedBy: 'Operating Systems Honors' },
                  { name: 'Distributed Tracing & OpenTelemetry Standards', score: 96, status: 'MATCH', verifiedBy: 'Cloud DevOps Capstone' }
                ],
                academicCourse: {
                  code: 'FAC-2024-005',
                  title: 'Enterprise Distributed Systems & Ultra-Scale SaaS Design',
                  instructor: 'Dr. V. Jayaraman (Professor of Software Architecture)',
                  description: 'Advanced study of multi-million QPS distributed backends, lock-free ring buffers, and fault-tolerant consensus protocols.',
                  credits: 'Grants 3 Academic Credits'
                },
                alumniBridge: {
                  id: 'ALM-2024-010',
                  mentor: 'Rahul Balaji',
                  designation: 'Director of Product Engineering',
                  company: 'Zoho Corporation',
                  batch: 'Batch 2017',
                  focus: 'Fast-track architectural interview screening, product mindset evaluation, and direct campus recruitment fast-track.',
                  slot: 'Next Slot: Tuesday 4:00 PM IST'
                }
              }
            };

            const activeProfile = skillGapProfiles[selectedSkillGapTarget] || skillGapProfiles.sony_ai;

            return (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-[#21180D] via-[#1A130A] to-[#140F08] border border-[#F5C542]/30 shadow-xl">
                  <div>
                    <h3 className="text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                      <Target className="w-5 h-5 text-[#F5C542]" />
                      Semantic Skill Gap &amp; Vector Alignment Studio
                    </h3>
                    <p className="text-xs text-[#A69A7D] mt-1">
                      Multi-dimensional cosine similarity matching candidate <strong className="text-[#F4E9CF]">STD-2024-042 (Aryan Sen)</strong> against frontier global requisitions.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/20 text-xs font-mono text-[#D6AD55]">
                      Target Track: <strong className="text-[#F5C542]">{activeProfile.company}</strong>
                    </span>
                    <button
                      onClick={() => showToast(`Re-computed cosine distance against live ${activeProfile.company} requisitions!`)}
                      className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer shadow-sm"
                    >
                      Re-compute Vectors
                    </button>
                  </div>
                </div>

                {/* Target Company Track Selector */}
                <div className="p-3.5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/20 space-y-2">
                  <div className="text-[11px] font-mono text-[#D6AD55] font-bold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#F5C542]" />
                    SELECT BENCHMARK TARGET TRACK:
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { id: 'sony_ai', label: 'Sony AI Tokyo', role: 'Lead AI Systems', badge: 'Perception Track' },
                      { id: 'deepmind', label: 'Google DeepMind London', role: 'Research Scientist', badge: 'Autonomous Reasoning' },
                      { id: 'nvidia', label: 'Nvidia Accelerated Computing', role: 'CUDA Systems Architect', badge: 'GPU Silicon' },
                      { id: 'tesla', label: 'Tesla Autopilot', role: 'Autonomous Controls', badge: 'FSD Navigation' },
                      { id: 'zoho', label: 'Zoho Corporation', role: 'Core Architect', badge: 'High Concurrency' }
                    ].map(track => {
                      const isSelected = selectedSkillGapTarget === track.id;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setSelectedSkillGapTarget(track.id as any)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#F5C542] to-[#E8B838] text-[#141009] border-[#F5C542] shadow-[0_0_12px_rgba(245,197,66,0.3)]'
                              : 'bg-black/50 border-[#F5C542]/25 text-[#D6AD55] hover:bg-black/80 hover:border-[#F5C542]/50'
                          }`}
                        >
                          <span>{track.label}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono font-bold ${
                            isSelected ? 'bg-black/20 text-[#141009]' : 'bg-[#F5C542]/10 text-[#A69A7D]'
                          }`}>
                            {track.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Semantic Readiness Overview Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                    <div className="flex justify-between text-xs text-[#A69A7D]">
                      <span>Cosine Similarity</span>
                      <span className="text-emerald-400 font-bold font-mono">{activeProfile.fitTag}</span>
                    </div>
                    <div className="text-3xl font-serif font-bold text-[#F4E9CF]">{activeProfile.cosineSimilarity}</div>
                    <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#F5C542]"
                        style={{ width: activeProfile.cosineSimilarity }}
                      />
                    </div>
                    <p className="text-[11px] text-[#A69A7D]">Target: {activeProfile.targetRole} ({activeProfile.company})</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                    <div className="flex justify-between text-xs text-[#A69A7D]">
                      <span>Verified Skill Vectors</span>
                      <span className="text-[#F5C542] font-bold font-mono">{activeProfile.vectorCount}</span>
                    </div>
                    <div className="text-3xl font-serif font-bold text-[#F4E9CF]">{activeProfile.vectorPercentage}</div>
                    <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: activeProfile.vectorPercentage }}
                      />
                    </div>
                    <p className="text-[11px] text-emerald-400">Validated against institutional rubrics</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                    <div className="flex justify-between text-xs text-[#A69A7D]">
                      <span>Critical Priority Gaps</span>
                      <span className="text-amber-400 font-bold font-mono">{activeProfile.criticalGapsCount}</span>
                    </div>
                    <div className="text-3xl font-serif font-bold text-amber-400">{activeProfile.criticalGapsCount}</div>
                    <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                      <div className="h-full rounded-full bg-amber-400 w-[30%]" />
                    </div>
                    <p className="text-[11px] text-[#A69A7D] truncate">{activeProfile.criticalGapsDesc}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/25 space-y-2">
                    <div className="flex justify-between text-xs text-[#A69A7D]">
                      <span>Time to Full Clearance</span>
                      <span className="text-[#F5C542] font-bold font-mono">ESTIMATED</span>
                    </div>
                    <div className="text-3xl font-serif font-bold text-[#F4E9CF]">{activeProfile.clearanceTime}</div>
                    <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-[#F5C542]/15">
                      <div className="h-full rounded-full bg-sky-400 w-[80%]" />
                    </div>
                    <p className="text-[11px] text-[#A69A7D]">{activeProfile.clearanceSubtitle}</p>
                  </div>
                </div>

                {/* Multi-Dimensional Competency Breakdown */}
                <div className="p-6 rounded-3xl bg-[#1A140D] border border-[#F5C542]/25 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-3">
                    <div>
                      <h4 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#F5C542]" />
                        Semantic Vector Embeddings Breakdown (STD-2024-042 vs {activeProfile.company})
                      </h4>
                      <p className="text-xs text-[#A69A7D] mt-0.5">Vector weights calculated from Capstone projects, MSEC exam scores, and GitHub commit audits.</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-xs font-bold">
                      {activeProfile.cosineSimilarity} AGGREGATE
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeProfile.dimensions.map((dim, idx) => (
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
                      <span>Academic Bridge Course ({activeProfile.academicCourse.code})</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#F4E9CF]">{activeProfile.academicCourse.title}</h4>
                    <p className="text-xs text-[#A69A7D]">
                      {activeProfile.academicCourse.description} Supervised by <strong className="text-[#F4E9CF]">{activeProfile.academicCourse.instructor}</strong>.
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] font-mono text-emerald-400">{activeProfile.academicCourse.credits}</span>
                      <button
                        onClick={() => showToast(`Enrolled in ${activeProfile.academicCourse.title}! Course coordinator notified.`)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer"
                      >
                        Enroll in Elective
                      </button>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-gradient-to-b from-[#21180D] to-[#140F08] border border-[#F5C542]/25 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                      <UserCheck className="w-4 h-4 text-emerald-400" />
                      <span>Alumni Mentorship Bridge ({activeProfile.alumniBridge.id})</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#F4E9CF]">1:1 Vector Coaching with {activeProfile.alumniBridge.mentor}</h4>
                    <p className="text-xs text-[#A69A7D]">
                      {activeProfile.alumniBridge.designation} @ <strong className="text-[#F5C542]">{activeProfile.alumniBridge.company}</strong> ({activeProfile.alumniBridge.batch}). {activeProfile.alumniBridge.focus}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] font-mono text-[#D6AD55]">{activeProfile.alumniBridge.slot}</span>
                      <button
                        onClick={() => showToast(`Mentorship session request sent to ${activeProfile.alumniBridge.mentor} (${activeProfile.alumniBridge.id})!`)}
                        className="px-3.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-black/70 cursor-pointer"
                      >
                        Book 1:1 Vector Review
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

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

      {/* FLOATING BOTTOM-RIGHT CAREERBRIDGE AI COPILOT POPUP & LAUNCHER */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {showAIOrchestrator && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ duration: 0.2 }}
              className="mb-3 w-[92vw] sm:w-[420px] max-h-[75vh] flex flex-col p-5 rounded-3xl bg-[#17120A]/95 border border-[#F5C542]/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl overflow-hidden border-t-2 border-t-[#F5C542]"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#F5C542]/20">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F5C542]/20 to-[#E8B838]/5 border border-[#F5C542]/40 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-[#F5C542] animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#F4E9CF] font-serif">CareerBridge AI Copilot</h3>
                    <p className="text-[10.5px] text-emerald-400 font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                      7 Specialized Agents Active
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAIOrchestrator(false)}
                  className="p-1 rounded-lg text-[#A69A7D] hover:text-[#F4E9CF] hover:bg-white/5 transition-colors cursor-pointer"
                  title="Close Copilot"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Agent Network & Insights */}
              <div className="flex-1 overflow-y-auto py-3 space-y-2.5 pr-1 max-h-[50vh]">
                <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#211C12] to-black/60 border border-[#F5C542]/20 text-[11px] text-[#C8BDA6] space-y-1">
                  <div className="flex items-center justify-between text-[#F5C542] font-semibold text-xs">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                      Autonomous Synthesis
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400">94.6% MATCH</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Synced with Sony AI Tokyo pipeline and MSEC CSE curriculum. Priority referral voucher ready for generation.
                  </p>
                </div>

                <div className="text-[10px] font-mono uppercase tracking-wider text-[#A69A7D] pt-1">
                  Agent Telemetry Matrix
                </div>

                <div className="space-y-1.5">
                  {[
                    { name: 'Job Matching Agent', desc: 'Analyzes student profile skills and calculates dynamic job match %.', status: 'Gemini 2.5' },
                    { name: 'Resume Intelligence Agent', desc: 'Extracts structure, detects missing sections, suggests Tokyo keywords.', status: 'Active' },
                    { name: 'Skill Gap Agent', desc: 'Compares verified skills against requisitions and links Learning Academy.', status: 'Active' },
                    { name: 'Interview Intelligence Agent', desc: 'Generates company-specific technical and behavioral rubrics.', status: 'Active' },
                    { name: 'Recruitment Workflow Agent', desc: 'Tracks applicants across all 8 stages and flags pending actions.', status: 'Active' },
                    { name: 'Candidate Matching Agent', desc: 'Ranks candidate pools for recruiters against job specifications.', status: 'Active' },
                    { name: 'Career Path Agent', desc: 'Maps 2-year and 5-year trajectories for Tokyo AI engineering.', status: 'Active' }
                  ].map((ag, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#1C160E]/80 border border-[#F5C542]/15 hover:border-[#F5C542]/35 transition-colors space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#F4E9CF]">{ag.name}</span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{ag.status}</span>
                      </div>
                      <p className="text-[10.5px] text-[#A69A7D] leading-tight">{ag.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer status bar */}
              <div className="pt-3 border-t border-[#F5C542]/20 flex items-center justify-between text-[11px] text-[#A69A7D]">
                <span className="font-mono text-[10px] text-[#C8BDA6]">Mode: {activeRole.toUpperCase()}</span>
                <span className="text-emerald-400 font-mono text-[10px] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  RBAC Grounded
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Launcher Button */}
        <button
          type="button"
          onClick={() => setShowAIOrchestrator(!showAIOrchestrator)}
          className={`group relative flex items-center gap-2.5 px-4 py-3 rounded-full transition-all duration-300 cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.85)] border active:scale-95 ${
            showAIOrchestrator
              ? 'bg-[#F5C542] text-[#141009] border-[#F5C542] shadow-[0_0_25px_rgba(245,197,66,0.4)]'
              : 'bg-[#1C160E]/95 hover:bg-[#251D12] border-[#F5C542]/40 hover:border-[#F5C542] text-[#F5C542]'
          }`}
          title="CareerBridge AI Copilot"
        >
          <div className="relative flex items-center justify-center">
            <Cpu className={`w-4 h-4 transition-transform group-hover:scale-110 ${showAIOrchestrator ? 'text-[#141009]' : 'text-[#F5C542] animate-pulse'}`} />
            {!showAIOrchestrator && (
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#1C160E]" />
            )}
          </div>
          <span className={`text-xs font-bold font-mono tracking-tight ${showAIOrchestrator ? 'text-[#141009]' : 'text-[#F4E9CF] group-hover:text-[#F5C542]'}`}>
            CareerBridge AI
          </span>
          <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold border ${
            showAIOrchestrator
              ? 'bg-black/20 text-[#141009] border-[#141009]/20'
              : 'bg-[#F5C542]/15 text-[#F5C542] border-[#F5C542]/30'
          }`}>
            Copilot
          </span>
        </button>
      </div>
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
