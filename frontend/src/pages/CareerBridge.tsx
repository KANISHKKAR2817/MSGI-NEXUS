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
  const [tabLayout, setTabLayout] = useState<'wrap' | 'scroll'>('wrap');
  const [selectedTabCategory, setSelectedTabCategory] = useState<string>('All');
  const [exploreSubView, setExploreSubView] = useState<'all' | 'recommended' | 'internships' | 'applications' | 'saved'>('all');
  const [resumeSuiteMode, setResumeSuiteMode] = useState<'analyzer' | 'builder'>('analyzer');
  const tabScrollRef = React.useRef<HTMLDivElement>(null);

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabScrollRef.current) {
      tabScrollRef.current.scrollBy({
        left: direction === 'left' ? -280 : 280,
        behavior: 'smooth'
      });
    }
  };

  const handleTabWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (tabLayout === 'scroll' && tabScrollRef.current && e.deltaY !== 0) {
      tabScrollRef.current.scrollLeft += e.deltaY;
    }
  };

  const getRoleTabCategories = () => {
    if (activeRole === 'student') {
      return [
        { name: 'All', count: 7 },
        { name: 'Opportunities', count: 2, tabIds: ['overview', 'explore'] },
        { name: 'Tracking', count: 1, tabIds: ['tracker'] },
        { name: 'AI & Career Prep', count: 4, tabIds: ['resume_suite', 'skill_gap', 'interview_prep', 'profile'] }
      ];
    }
    if (activeRole === 'alumni') {
      return [
        { name: 'All', count: 11 },
        { name: 'Opportunities', count: 3, tabIds: ['overview', 'explore', 'recommended'] },
        { name: 'Profile & Portfolio', count: 3, tabIds: ['applications', 'profile', 'portfolio'] },
        { name: 'Hiring & Referrals', count: 5, tabIds: ['post_job', 'refer_alumni', 'talent', 'my_listings', 'hiring_activity'] }
      ];
    }
    if (activeRole === 'faculty') {
      return [
        { name: 'All', count: 10 },
        { name: 'Drives & Openings', count: 4, tabIds: ['overview', 'dept_opportunities', 'internships', 'recruitment_drives'] },
        { name: 'Student Insights', count: 3, tabIds: ['placement_insights', 'eligible_students', 'activities'] },
        { name: 'Industry & Reports', count: 3, tabIds: ['industry_connections', 'skill_insights', 'placement_reports'] }
      ];
    }
    return [
      { name: 'All', count: 11 },
      { name: 'Requisitions', count: 3, tabIds: ['overview', 'post_job', 'my_listings'] },
      { name: 'Candidates & ATS', count: 4, tabIds: ['applicant_management', 'talent', 'shortlisted', 'assessments'] },
      { name: 'Interviews & Analytics', count: 4, tabIds: ['interview_management', 'analytics', 'company_profile', 'settings'] }
    ];
  };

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

              <a
                href="http://127.0.0.1:8000/api/v1/career/semantic-database/download-pdf"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-black/60 hover:bg-[#211A10] border border-[#F5C542]/35 text-[#F5C542] text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer hover:border-[#F5C542]/70"
              >
                <Download className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>Semantic Database (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Recruitment Telemetry Flight Deck */}
          <div className="shrink-0 w-full lg:w-[380px] p-5 rounded-2xl bg-gradient-to-b from-[#1C160E]/95 via-[#161009]/95 to-[#100C07]/95 border border-[#F5C542]/35 shadow-2xl backdrop-blur-2xl space-y-4">
            {/* Telemetry Header */}
            <div className="flex items-center justify-between border-b border-[#F5C542]/20 pb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#F5C542] flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#F5C542] animate-pulse" />
                Recruitment Telemetry HUD
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9.5px] font-mono text-emerald-400 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ONLINE
              </span>
            </div>

            {/* Sleek Row-Based Telemetry Display per Active Role */}
            <div className="space-y-2.5 text-xs">
              {activeRole === 'student' && (
                <>
                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-[#F5C542]" />
                      Academic &amp; CGPA Standing
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#F4E9CF] font-mono text-[11.5px]">8.94 CGPA</span>
                      <span className="text-emerald-400 font-bold text-[9px] font-mono bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                        TOP 5%
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Target className="w-3.5 h-3.5 text-emerald-400" />
                      Tokyo Pathway Sync
                    </span>
                    <span className="font-bold text-emerald-400 font-mono text-[11.5px]">82% Ready</span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-[#F5C542]" />
                      Active Applications
                    </span>
                    <span className="font-medium text-[#F4E9CF] font-mono text-[11px]">
                      {applications.length || 3} Submitted <span className="text-emerald-400">(In Review)</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                      AI Resume Score
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5C542] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        92 / 100
                      </span>
                      <span className="text-[#F5C542] font-bold text-[9px] font-mono bg-[#F5C542]/15 border border-[#F5C542]/30 px-1.5 py-0.5 rounded">
                        TIER-1 READY
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeRole === 'alumni' && (
                <>
                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-[#F5C542]" />
                      Active Requisitions
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#F4E9CF] font-mono text-[11.5px]">5 Live Drives</span>
                      <span className="text-emerald-400 font-bold text-[9px] font-mono bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                        ACTIVE
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-emerald-400" />
                      Candidates Referred
                    </span>
                    <span className="font-bold text-emerald-400 font-mono text-[11.5px]">14 Students (4 Final)</span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-[#F5C542]" />
                      Global Corridor
                    </span>
                    <span className="font-medium text-[#F4E9CF] font-mono text-[11px]">
                      Tokyo &amp; Bay Area <span className="text-[#A69A7D]">(32 Nations)</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                      Talent Match Index
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5C542] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      94.6% Direct Sync
                    </span>
                  </div>
                </>
              )}

              {activeRole === 'faculty' && (
                <>
                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-[#F5C542]" />
                      Cohort Placement Rate
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#F4E9CF] font-mono text-[11.5px]">94.6%</span>
                      <span className="text-emerald-400 font-bold text-[9px] font-mono bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                        398 / 420
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                      Active Campus Drives
                    </span>
                    <span className="font-bold text-emerald-400 font-mono text-[11.5px]">18 Companies Verified</span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <TrendingUp className="w-3.5 h-3.5 text-[#F5C542]" />
                      Highest Placement
                    </span>
                    <span className="font-medium text-[#F4E9CF] font-mono text-[11px]">
                      ₹44 LPA <span className="text-[#A69A7D]">(DeepMind London)</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      NBA Criterion 5.2
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      100% Compliant
                    </span>
                  </div>
                </>
              )}

              {activeRole === 'recruiter' && (
                <>
                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-[#F5C542]" />
                      Active Job Listings
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#F4E9CF] font-mono text-[11.5px]">{jobs.length || 6} Open</span>
                      <span className="text-emerald-400 font-bold text-[9px] font-mono bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                        28 ROLES
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-emerald-400" />
                      Applicant Pipeline
                    </span>
                    <span className="font-bold text-emerald-400 font-mono text-[11.5px]">
                      {recruiterApplicants.length || 34} Total ({recruiterApplicants.filter(a => a.status === 'shortlisted').length || 12} Shortlisted)
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-[#594522]/25">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#F5C542]" />
                      Upcoming Interviews
                    </span>
                    <span className="font-medium text-[#F4E9CF] font-mono text-[11px]">
                      {interviews.length || 4} Screens <span className="text-[#A69A7D]">(Tokyo Time)</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#A69A7D] text-[11px] flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                      Conversion Rate
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5C542] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      24.5% ATS Benchmark
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Bottom Security / RBAC Pill */}
            <div className="pt-1 border-t border-[#F5C542]/15">
              <div className="p-2 rounded-xl bg-black/40 border border-[#F5C542]/15 flex items-center justify-between text-[10px] font-mono text-[#A69A7D]">
                <span>RBAC Module 03 Ecosystem</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. Redesigned Workflow Navigation Dock with Category Filters, Wrap/Scroll Modes, and Scroll Controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="rounded-3xl p-4 bg-gradient-to-r from-[#211A10]/95 via-[#1A130A]/95 to-[#130E07]/95 border border-[#F5C542]/30 shadow-2xl backdrop-blur-2xl space-y-3 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-80 h-32 bg-[#F5C542]/5 blur-3xl pointer-events-none" />

        {/* Top Control Bar: Category Filters on Left, Layout & Scroll Chevrons on Right */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5C542]/15 pb-2.5 relative z-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-[#A69A7D] mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#F5C542]" /> Categories:
            </span>
            {getRoleTabCategories().map(cat => {
              const isSelected = selectedTabCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedTabCategory(cat.name)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${isSelected
                    ? 'bg-[#F5C542] text-[#141009] font-bold shadow-sm'
                    : 'bg-black/40 text-[#C8BDA6] border border-[#F5C542]/20 hover:text-[#F4E9CF] hover:border-[#F5C542]/40'
                    }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] font-mono px-1 rounded-full ${isSelected ? 'bg-black/20 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'}`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Layout Toggle & Scroll Arrows */}
          <div className="flex items-center gap-2">
            {/* View Mode Toggle: Grid vs Strip */}
            <div className="flex items-center p-0.5 rounded-lg bg-black/60 border border-[#F5C542]/20 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setTabLayout('wrap')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${tabLayout === 'wrap'
                  ? 'bg-[#F5C542] text-[#141009] font-bold shadow-sm'
                  : 'text-[#A69A7D] hover:text-[#F4E9CF]'
                  }`}
                title="View all tabs in clean grid rows"
              >
                <span>Grid View</span>
              </button>
              <button
                type="button"
                onClick={() => setTabLayout('scroll')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${tabLayout === 'scroll'
                  ? 'bg-[#F5C542] text-[#141009] font-bold shadow-sm'
                  : 'text-[#A69A7D] hover:text-[#F4E9CF]'
                  }`}
                title="Single scrollable row"
              >
                <span>Scroll Row</span>
              </button>
            </div>

            {/* Left / Right Scroll Chevrons (Active in Scroll Mode) */}
            {tabLayout === 'scroll' && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollTabs('left')}
                  className="w-7 h-7 rounded-lg bg-black/60 hover:bg-[#F5C542] text-[#A69A7D] hover:text-[#141009] border border-[#F5C542]/30 flex items-center justify-center transition-all cursor-pointer"
                  title="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTabs('right')}
                  className="w-7 h-7 rounded-lg bg-black/60 hover:bg-[#F5C542] text-[#A69A7D] hover:text-[#141009] border border-[#F5C542]/30 flex items-center justify-center transition-all cursor-pointer"
                  title="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* The Tabs Container (Supports both Wrapped Grid and Smooth Wheel/Button Scroll) */}
        <div
          ref={tabScrollRef}
          onWheel={handleTabWheel}
          className={`relative z-10 py-1 transition-all ${tabLayout === 'wrap'
            ? 'flex flex-wrap items-center gap-2'
            : 'flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth'
            }`}
        >
          {/* STUDENT TABS (Consolidated Ecosystem: 7 Core Hubs) */}
          {activeRole === 'student' &&
            [
              { id: 'overview', label: 'Career Overview', icon: TrendingUp },
              { id: 'explore', label: 'Explore Jobs', icon: Search, badge: jobs.length > 0 ? `${jobs.length}` : undefined },
              { id: 'tracker', label: 'Application Tracker', icon: Radio, badge: '8 STAGES' },
              { id: 'resume_suite', label: 'AI Resume Suite', icon: Sparkles, badge: 'AI + BUILDER' },
              { id: 'skill_gap', label: 'Skill Gap Analysis', icon: Target },
              { id: 'interview_prep', label: 'Interview Preparation', icon: HelpCircle },
              { id: 'profile', label: 'Career Profile', icon: GraduationCap }
            ]
              .filter(tab => {
                if (selectedTabCategory === 'All') return true;
                const cat = getRoleTabCategories().find(c => c.name === selectedTabCategory);
                return cat?.tabIds ? cat.tabIds.includes(tab.id) : true;
              })
              .map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${isCurrent
                      ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold shadow-[0_0_15px_rgba(245,197,66,0.35)] scale-[1.02]'
                      : 'bg-black/50 text-[#C8BDA6] border border-[#F5C542]/20 hover:text-[#F4E9CF] hover:border-[#F5C542]/50 hover:bg-black/70'
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isCurrent ? 'bg-black/25 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}

          {/* ALUMNI TABS (11 Required Views) */}
          {activeRole === 'alumni' &&
            [
              { id: 'overview', label: 'Career Overview', icon: TrendingUp },
              { id: 'explore', label: 'Explore Opportunities', icon: Search },
              { id: 'recommended', label: 'Recommended Jobs', icon: Sparkles },
              { id: 'applications', label: 'My Applications', icon: FileText, badge: applications.length > 0 ? `${applications.length}` : undefined },
              { id: 'profile', label: 'My Professional Profile', icon: Award },
              { id: 'portfolio', label: 'Resume & Portfolio', icon: Layers },
              { id: 'post_job', label: 'Post a Job', icon: Plus },
              { id: 'refer_alumni', label: 'Refer Alumni', icon: UserCheck, badge: 'HOT' },
              { id: 'talent', label: 'Talent Discovery', icon: Users },
              { id: 'my_listings', label: 'My Job Listings', icon: Briefcase, badge: jobs.length > 0 ? `${jobs.length}` : undefined },
              { id: 'hiring_activity', label: 'Hiring Activity', icon: BarChart3 }
            ]
              .filter(tab => {
                if (selectedTabCategory === 'All') return true;
                const cat = getRoleTabCategories().find(c => c.name === selectedTabCategory);
                return cat?.tabIds ? cat.tabIds.includes(tab.id) : true;
              })
              .map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${isCurrent
                      ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold shadow-[0_0_15px_rgba(245,197,66,0.35)] scale-[1.02]'
                      : 'bg-black/50 text-[#C8BDA6] border border-[#F5C542]/20 hover:text-[#F4E9CF] hover:border-[#F5C542]/50 hover:bg-black/70'
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isCurrent ? 'bg-black/25 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}

          {/* FACULTY TABS (10 Required Views) */}
          {activeRole === 'faculty' &&
            [
              { id: 'overview', label: 'Career Overview', icon: TrendingUp },
              { id: 'dept_opportunities', label: 'Department Opportunities', icon: Briefcase },
              { id: 'placement_insights', label: 'Student Placement Insights', icon: BarChart3 },
              { id: 'eligible_students', label: 'Eligible Students', icon: GraduationCap },
              { id: 'internships', label: 'Internship Opportunities', icon: Clock },
              { id: 'activities', label: 'Placement Activities', icon: Calendar },
              { id: 'recruitment_drives', label: 'Recruitment Drives', icon: Target },
              { id: 'industry_connections', label: 'Industry Connections', icon: Building },
              { id: 'skill_insights', label: 'Department Skill Insights', icon: Cpu },
              { id: 'placement_reports', label: 'Placement Reports', icon: FileCheck, badge: 'CSV' }
            ]
              .filter(tab => {
                if (selectedTabCategory === 'All') return true;
                const cat = getRoleTabCategories().find(c => c.name === selectedTabCategory);
                return cat?.tabIds ? cat.tabIds.includes(tab.id) : true;
              })
              .map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${isCurrent
                      ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold shadow-[0_0_15px_rgba(245,197,66,0.35)] scale-[1.02]'
                      : 'bg-black/50 text-[#C8BDA6] border border-[#F5C542]/20 hover:text-[#F4E9CF] hover:border-[#F5C542]/50 hover:bg-black/70'
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isCurrent ? 'bg-black/25 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}

          {/* RECRUITER TABS (11 Required Views) */}
          {activeRole === 'recruiter' &&
            [
              { id: 'overview', label: 'Hiring Overview', icon: TrendingUp },
              { id: 'post_job', label: 'Post a Job', icon: Plus },
              { id: 'my_listings', label: 'My Job Listings', icon: Briefcase, badge: jobs.length > 0 ? `${jobs.length}` : undefined },
              { id: 'applicant_management', label: 'Applicant Management', icon: Users, badge: recruiterApplicants.length > 0 ? `${recruiterApplicants.length}` : undefined },
              { id: 'talent', label: 'Talent Search', icon: Search },
              { id: 'shortlisted', label: 'Shortlisted Candidates', icon: CheckCircle2 },
              { id: 'interview_management', label: 'Interview Management', icon: Calendar, badge: interviews.length > 0 ? `${interviews.length}` : undefined },
              { id: 'assessments', label: 'Assessments', icon: Cpu },
              { id: 'analytics', label: 'Recruitment Analytics', icon: BarChart3 },
              { id: 'company_profile', label: 'Company Profile', icon: Building },
              { id: 'settings', label: 'Hiring Settings', icon: ShieldCheck }
            ]
              .filter(tab => {
                if (selectedTabCategory === 'All') return true;
                const cat = getRoleTabCategories().find(c => c.name === selectedTabCategory);
                return cat?.tabIds ? cat.tabIds.includes(tab.id) : true;
              })
              .map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${isCurrent
                      ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold shadow-[0_0_15px_rgba(245,197,66,0.35)] scale-[1.02]'
                      : 'bg-black/50 text-[#C8BDA6] border border-[#F5C542]/20 hover:text-[#F4E9CF] hover:border-[#F5C542]/50 hover:bg-black/70'
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isCurrent ? 'bg-black/25 text-[#141009]' : 'bg-[#2E2416] text-[#A69A7D]'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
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
                    onClick={() => setActiveTab('tracker')}
                    className="text-[11px] font-mono text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <span>View 8-Stage Tracker</span>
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

          {/* TAB 2: Explore Jobs Hub (Consolidated Opportunities, Recommended, Internships, Applications & Saved Jobs) */}
          {(activeTab === 'explore' || activeTab === 'recommended' || activeTab === 'internships' || activeTab === 'saved_jobs') && (
            <div className="space-y-5">
              {/* Explore Jobs Sub-Navigation Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#1C160E] border border-[#F5C542]/20">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: 'All Opportunities', count: jobs.length, icon: Search },
                    { id: 'recommended', label: 'Recommended Jobs', badge: 'AI MATCH', icon: Sparkles },
                    { id: 'internships', label: 'Internships', count: jobs.filter(j => j.job_type === 'internship').length, icon: Clock },
                    { id: 'applications', label: 'Job Applications', count: applications.length, icon: FileText },
                    { id: 'saved', label: 'Saved Jobs', count: savedJobs.length, icon: Bookmark }
                  ].map(tab => {
                    const isSubActive = (activeTab === 'explore' && exploreSubView === tab.id) ||
                      (activeTab === 'recommended' && tab.id === 'recommended') ||
                      (activeTab === 'internships' && tab.id === 'internships') ||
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

              {/* Sub-view: Job Applications */}
              {((activeTab === 'explore' && exploreSubView === 'applications')) && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#F5C542]" />
                        Active Job Applications ({applications.length})
                      </h3>
                      <p className="text-xs text-[#A69A7D]">Your submitted applications synchronized with employer recruitment pipelines.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('tracker')}
                      className="px-3 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-black/70 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Radio className="w-3.5 h-3.5" />
                      <span>Open 8-Stage Tracker</span>
                    </button>
                  </div>

                  {applications.length > 0 ? (
                    <div className="space-y-3">
                      {applications.map(app => (
                        <div
                          key={app.id}
                          className="p-4 rounded-2xl bg-[#21180D] border border-[#F5C542]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-[#F4E9CF]">{app.job_title}</h4>
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542]">
                                {app.company}
                              </span>
                            </div>
                            <div className="text-xs text-[#A69A7D]">
                              Applied on {new Date(app.applied_at).toLocaleDateString()} · {app.location}
                            </div>
                            {app.interview && (
                              <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-1 pt-1">
                                <Calendar className="w-3 h-3 text-emerald-400" />
                                <span>Interview: {new Date(app.interview.scheduled_at).toLocaleDateString()} ({app.interview.timezone})</span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono text-emerald-400 font-bold">
                              Match: {app.match_score}%
                            </span>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold uppercase ${
                              app.status === 'rejected' ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                              : app.status === 'selected' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/40'
                            }`}>
                              {app.status.replace('_', ' ')}
                            </span>
                            <button
                              onClick={() => setActiveTab('tracker')}
                              className="px-3 py-1 rounded-lg bg-black/50 border border-[#F5C542]/20 text-[#C8BDA6] hover:text-[#F5C542] text-xs font-semibold cursor-pointer"
                            >
                              Track
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 rounded-2xl bg-black/40 border border-[#F5C542]/20 text-center space-y-2">
                      <FileText className="w-8 h-8 text-[#A69A7D] mx-auto" />
                      <div className="text-sm font-bold text-[#F4E9CF]">No submitted applications yet</div>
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

          {/* TAB 4: Applications & 8-Stage Tracker */}
          {(activeTab === 'applications' || activeTab === 'tracker') && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#F4E9CF]">Candidate Application Tracker</h3>
                  <p className="text-xs text-[#A69A7D]">Tracking status across all 8 verifiable recruitment milestones.</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono text-emerald-400 font-bold">
                  {applications.length} ACTIVE APPLICATIONS
                </span>
              </div>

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
            </div>
          )}

          {/* TAB 4: Unified AI Resume & Structured Builder Suite */}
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
                    className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110"
                  >
                    Load Sony AI Questions
                  </button>
                  <button
                    onClick={() => handleRunInterviewPrep('Research Fellow', 'Google DeepMind')}
                    className="px-3.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold hover:bg-black/70"
                  >
                    Load DeepMind Questions
                  </button>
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
