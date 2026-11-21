import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AlumniItem } from '../types';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Search,
  Filter,
  MapPin,
  Briefcase,
  GraduationCap,
  Sparkles,
  UserPlus,
  UserCheck,
  Check,
  Building,
  ShieldCheck,
  Send,
  X,
  ExternalLink,
  ChevronRight,
  Heart,
  MessageSquare,
  Share2,
  Calendar,
  Award,
  Globe,
  SlidersHorizontal,
  Layers,
  ArrowRight,
  TrendingUp,
  Cpu,
  Bookmark,
  UserX,
  CheckCircle2,
  Clock,
  RefreshCw,
  PlusCircle,
  ThumbsUp,
  Flame,
  Star,
  Compass,
  ArrowUpRight,
  Lightbulb,
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

type NetworkTab =
  | 'overview'
  | 'discover'
  | 'connections'
  | 'requests'
  | 'following'
  | 'batches'
  | 'departments'
  | 'featured'
  | 'stories'
  | 'activities'
  | 'my-profile'
  | 'ai-discovery';

export const Network: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<NetworkTab>('overview');

  // Overview data
  const [overviewData, setOverviewData] = useState<any>(null);
  const [isLoadingOverview, setIsLoadingOverview] = useState(true);

  // Discover Alumni state
  const [alumniList, setAlumniList] = useState<any[]>([]);
  const [totalAlumni, setTotalAlumni] = useState(0);
  const [isLoadingAlumni, setIsLoadingAlumni] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedBatch, setSelectedBatch] = useState<number | undefined>(undefined);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [mentorFilter, setMentorFilter] = useState<boolean | undefined>(undefined);
  const [referFilter, setReferFilter] = useState<boolean | undefined>(undefined);
  const [sortBy, setSortBy] = useState('exp_desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Selected Alumni Profile Modal
  const [selectedAlumniId, setSelectedAlumniId] = useState<string | null>(null);
  const [alumniDetail, setAlumniDetail] = useState<any>(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  // Connection Request Modal
  const [connectTarget, setConnectTarget] = useState<any>(null);
  const [connectNote, setConnectNote] = useState('');
  const [isSubmittingConnect, setIsSubmittingConnect] = useState(false);

  // Student Login Experience States
  const isStudent = (user?.role || 'student') === 'student';
  const [activeStudentPreset, setActiveStudentPreset] = useState<'all' | 'mentor' | 'referral' | 'seniors' | 'tokyo' | 'dept'>('all');
  const [mentorshipTopic, setMentorshipTopic] = useState('Technical Interview Prep & Mock Coding');
  const [requestType, setRequestType] = useState<'mentorship' | 'referral' | 'general'>('mentorship');
  const [showEtiquetteGuide, setShowEtiquetteGuide] = useState(true);

  // Connections & Requests
  const [myConnections, setMyConnections] = useState<any[]>([]);
  const [connectionRequests, setConnectionRequests] = useState<{ received: any[]; sent: any[] }>({ received: [], sent: [] });
  const [followingData, setFollowingData] = useState<{ following: any[]; followers: any[] }>({ following: [], followers: [] });
  const [followingSubTab, setFollowingSubTab] = useState<'following' | 'followers'>('following');

  // Batch & Department networks
  const [batches, setBatches] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [featuredData, setFeaturedData] = useState<any[]>([]);
  const [successStories, setSuccessStories] = useState<any[]>([]);

  // Activity Feed
  const [activities, setActivities] = useState<any[]>([]);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [newPostType, setNewPostType] = useState('Career Milestone');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTags, setNewPostTags] = useState('Career, MSEC');
  const [commentInputs, setCommentInputs] = useState<{ [actId: string]: string }>({});

  // My Network Profile
  const [myProfile, setMyProfile] = useState<any>(null);
  const [editHeadline, setEditHeadline] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editCompany, setEditCompany] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editSkills, setEditSkills] = useState('');
  const [editWillingMentor, setEditWillingMentor] = useState(false);
  const [editWillingRefer, setEditWillingRefer] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // AI Discovery Agent
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResults, setAiResults] = useState<any>(null);

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Initial Load: Overview, Connections, Batches
  useEffect(() => {
    fetchOverview();
    fetchAlumni();
  }, []);

  // Lazy tab loader
  useEffect(() => {
    if (activeTab === 'connections') {
      api.getMyConnections().then(res => setMyConnections(res.items || [])).catch(() => {});
    } else if (activeTab === 'requests') {
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
    } else if (activeTab === 'following') {
      api.getFollowingList().then(setFollowingData).catch(() => {});
    } else if (activeTab === 'batches') {
      api.getBatchNetworks().then(setBatches).catch(() => {});
    } else if (activeTab === 'departments') {
      api.getDepartmentNetworks().then(setDepartments).catch(() => {});
    } else if (activeTab === 'featured') {
      api.getFeaturedAlumni().then(setFeaturedData).catch(() => {});
    } else if (activeTab === 'stories') {
      api.getAlumniStories().then(setSuccessStories).catch(() => {});
    } else if (activeTab === 'activities') {
      fetchActivities();
    } else if (activeTab === 'my-profile') {
      fetchMyProfile();
    }
  }, [activeTab]);

  const fetchOverview = () => {
    setIsLoadingOverview(true);
    api.getAlumniOverview().then(data => {
      setOverviewData(data);
      setIsLoadingOverview(false);
    }).catch(() => setIsLoadingOverview(false));
  };

  const fetchAlumni = (overrideParams?: any) => {
    setIsLoadingAlumni(true);
    const params = {
      q: searchQuery || undefined,
      department: selectedDept || undefined,
      graduation_year: selectedBatch || undefined,
      country: selectedCountry || undefined,
      industry: selectedIndustry || undefined,
      willing_to_mentor: mentorFilter,
      willing_to_refer: referFilter,
      sort_by: sortBy,
      limit: 48,
      ...overrideParams
    };
    api.getAlumni(params).then(res => {
      setAlumniList(res.items || []);
      setTotalAlumni(res.total || 0);
      setIsLoadingAlumni(false);
    }).catch(() => setIsLoadingAlumni(false));
  };

  // Student Preset Applicator
  const applyStudentPreset = (type: 'all' | 'mentor' | 'referral' | 'seniors' | 'tokyo' | 'dept') => {
    setActiveStudentPreset(type);
    let overrides: any = {};
    if (type === 'all') {
      setSelectedDept('');
      setSelectedBatch(undefined);
      setSelectedCountry('');
      setSelectedIndustry('');
      setMentorFilter(undefined);
      setReferFilter(undefined);
      setSearchQuery('');
      overrides = { department: undefined, graduation_year: undefined, country: undefined, industry: undefined, willing_to_mentor: undefined, willing_to_refer: undefined, q: undefined };
    } else if (type === 'mentor') {
      setMentorFilter(true);
      setReferFilter(undefined);
      setSelectedDept('');
      setSelectedBatch(undefined);
      setSelectedCountry('');
      overrides = { willing_to_mentor: true, willing_to_refer: undefined, department: undefined, graduation_year: undefined, country: undefined };
    } else if (type === 'referral') {
      setReferFilter(true);
      setMentorFilter(undefined);
      setSelectedDept('');
      setSelectedBatch(undefined);
      setSelectedCountry('');
      overrides = { willing_to_refer: true, willing_to_mentor: undefined, department: undefined, graduation_year: undefined, country: undefined };
    } else if (type === 'seniors') {
      setSelectedBatch(2024);
      setSelectedDept('Computer Science');
      setMentorFilter(undefined);
      setReferFilter(undefined);
      setSelectedCountry('');
      overrides = { graduation_year: 2024, department: 'Computer Science', willing_to_mentor: undefined, willing_to_refer: undefined, country: undefined };
    } else if (type === 'tokyo') {
      setSelectedCountry('Japan');
      setSelectedDept('');
      setSelectedBatch(undefined);
      setMentorFilter(undefined);
      setReferFilter(undefined);
      overrides = { country: 'Japan', department: undefined, graduation_year: undefined, willing_to_mentor: undefined, willing_to_refer: undefined };
    } else if (type === 'dept') {
      setSelectedDept('Computer Science');
      setSelectedBatch(undefined);
      setSelectedCountry('');
      setMentorFilter(undefined);
      setReferFilter(undefined);
      overrides = { department: 'Computer Science', graduation_year: undefined, country: undefined, willing_to_mentor: undefined, willing_to_refer: undefined };
    }
    setActiveTab('discover');
    fetchAlumni(overrides);
  };

  // Open Student Connect / Mentorship Inquiry
  const openStudentConnect = (target: any, type: 'mentorship' | 'referral' | 'general' = 'mentorship') => {
    setConnectTarget(target);
    setRequestType(type);
    const studentName = user?.full_name || 'Aryan Sen';
    const dept = user?.department || 'Computer Science & Engineering';
    const targetName = target.full_name;
    const company = target.current_company || target.company || 'your organization';

    if (type === 'mentorship') {
      setMentorshipTopic('Technical Interview Prep & Mock Coding');
      setConnectNote(
        `Dear ${targetName}, I am ${studentName}, a final-year ${dept} student at MSEC. I am actively preparing for technical AI roles and would deeply value 15-20 minutes of your mentorship and career guidance.`
      );
    } else if (type === 'referral') {
      setMentorshipTopic('Job / Internship Referral Request');
      setConnectNote(
        `Dear ${targetName}, I am ${studentName}, an undergraduate in ${dept} at MSEC. Having followed ${company}'s work, I would be grateful if you could consider reviewing my profile for potential software engineering referral opportunities.`
      );
    } else {
      setMentorshipTopic('Professional Network Connection');
      setConnectNote(
        `Hi ${targetName}, I am ${studentName}, studying ${dept} at MSEC. I would love to connect with you and follow your professional journey!`
      );
    }
  };

  // Change mentorship topic dynamically
  const handleTopicChange = (newTopic: string) => {
    setMentorshipTopic(newTopic);
    const studentName = user?.full_name || 'Aryan Sen';
    const dept = user?.department || 'Computer Science & Engineering';
    const targetName = connectTarget?.full_name || 'Senior Alumnus';
    const company = connectTarget?.current_company || connectTarget?.company || 'your organization';

    setConnectNote(
      `Dear ${targetName}, I am ${studentName}, a final-year ${dept} student at MSEC. I am actively focusing on ${newTopic} and would deeply appreciate your mentorship and guidance given your experience at ${company}.`
    );
  };

  const fetchActivities = () => {
    api.getAlumniActivities().then(setActivities).catch(() => {});
  };

  const fetchMyProfile = () => {
    api.getMyNetworkProfile().then(prof => {
      setMyProfile(prof);
      setEditHeadline(prof.headline || '');
      setEditBio(prof.bio || '');
      setEditCompany(prof.current_company || '');
      setEditRole(prof.current_designation || '');
      setEditSkills(prof.skills?.join(', ') || '');
      setEditWillingMentor(prof.willing_to_mentor || false);
      setEditWillingRefer(prof.willing_to_refer || false);
    }).catch(() => {});
  };

  // Open Detailed Profile
  const openAlumniDetail = async (id: string) => {
    setSelectedAlumniId(id);
    setIsLoadingDetail(true);
    try {
      const data = await api.getAlumniDetail(id);
      setAlumniDetail(data);
    } catch (err) {
      console.error(err);
      showToast('Unable to load alumni details');
    } finally {
      setIsLoadingDetail(false);
    }
  };

  // Handle Send Connection
  const handleSendConnection = async () => {
    if (!connectTarget) return;
    setIsSubmittingConnect(true);
    try {
      const res = await api.sendConnection(connectTarget.user_id || connectTarget.id, connectNote);
      showToast(res.message || 'Connection request sent successfully!');
      setConnectTarget(null);
      setConnectNote('');
      // refresh directory to update status chip
      fetchAlumni();
      if (selectedAlumniId) openAlumniDetail(selectedAlumniId);
    } catch (err: any) {
      showToast(err.message || 'Failed to send request');
    } finally {
      setIsSubmittingConnect(false);
    }
  };

  // Handle Respond Connection
  const handleRespond = async (connectionId: string, action: 'accept' | 'reject') => {
    try {
      const res = await api.respondConnection(connectionId, action);
      showToast(res.message || `Connection ${action}ed`);
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
      api.getMyConnections().then(res => setMyConnections(res.items || [])).catch(() => {});
      fetchOverview();
    } catch (err: any) {
      showToast('Error processing request');
    }
  };

  // Handle Withdraw
  const handleWithdraw = async (connectionId: string) => {
    try {
      await api.withdrawConnection(connectionId);
      showToast('Connection request withdrawn');
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
    } catch (err) {
      showToast('Failed to withdraw request');
    }
  };

  // Handle Remove Connection
  const handleRemove = async (connectionId: string) => {
    if (!window.confirm('Are you sure you want to remove this connection?')) return;
    try {
      await api.removeConnection(connectionId);
      showToast('Connection removed');
      api.getMyConnections().then(res => setMyConnections(res.items || [])).catch(() => {});
      fetchOverview();
    } catch (err) {
      showToast('Failed to remove connection');
    }
  };

  // Handle Toggle Follow
  const handleToggleFollow = async (userId: string, userName?: string) => {
    try {
      const res = await api.toggleFollow(userId);
      showToast(res.message || (res.following ? `Following ${userName || 'alumnus'}` : 'Unfollowed'));
      if (activeTab === 'following') {
        api.getFollowingList().then(setFollowingData).catch(() => {});
      }
      if (selectedAlumniId) openAlumniDetail(selectedAlumniId);
      fetchAlumni();
    } catch (err) {
      showToast('Failed to toggle follow status');
    }
  };

  // Handle Like Activity
  const handleLikeActivity = async (actId: string) => {
    try {
      const res = await api.likeAlumniActivity(actId);
      setActivities(prev => prev.map(a => a.id === actId ? { ...a, likes_count: res.likes_count } : a));
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Comment Activity
  const handleCommentActivity = async (actId: string) => {
    const comment = commentInputs[actId];
    if (!comment || !comment.trim()) return;
    try {
      await api.commentAlumniActivity(actId, comment);
      setCommentInputs(prev => ({ ...prev, [actId]: '' }));
      showToast('Comment posted!');
      fetchActivities();
    } catch (err) {
      showToast('Failed to post comment');
    }
  };

  // Handle Create Activity Post
  const handleCreatePost = async () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      showToast('Please provide both title and content');
      return;
    }
    try {
      await api.createAlumniActivity({
        activity_type: newPostType,
        title: newPostTitle,
        content: newPostContent,
        tags: newPostTags
      });
      showToast('Professional activity published to alumni network!');
      setIsPostModalOpen(false);
      setNewPostTitle('');
      setNewPostContent('');
      fetchActivities();
    } catch (err) {
      showToast('Failed to post activity');
    }
  };

  // Handle Save My Network Profile
  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    try {
      await api.updateMyNetworkProfile({
        headline: editHeadline,
        bio: editBio,
        current_company: editCompany,
        current_designation: editRole,
        skills: editSkills,
        willing_to_mentor: editWillingMentor,
        willing_to_refer: editWillingRefer
      });
      showToast('Networking profile updated successfully!');
      fetchMyProfile();
    } catch (err) {
      showToast('Failed to update profile');
    } finally {
      setIsSavingProfile(false);
    }
  };

  // Handle AI Discovery Agent
  const handleRunAIDiscovery = async (presetPrompt?: string) => {
    const queryToRun = presetPrompt || aiQuery;
    if (!queryToRun.trim()) return;
    setAiLoading(true);
    try {
      const res = await api.runAIAlumniDiscovery(queryToRun);
      setAiResults(res);
    } catch (err) {
      showToast('AI Discovery query failed');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-12">
      {/* Toast Alert */}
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

      {/* 1. Institutional Module Header (Student-Aware Command Experience) */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#211C12] via-[#2A2317] to-[#1E1910] border border-[#F5C542]/40 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-96 gold-grid-bg opacity-25 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F5C542]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {isStudent ? (
                <>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded-full border border-emerald-500/35 flex items-center gap-1.5 font-mono shadow-[0_0_12px_rgba(16,185,129,0.2)]">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                    STUDENT CAREER ACCELERATOR · CSE 2025
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/35 flex items-center gap-1 font-bold">
                    <Sparkles className="w-3 h-3 text-[#F5C542]" />
                    MSEC ALUMNI MENTORSHIP DESK
                  </span>
                </>
              ) : (
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#F5C542]/15 px-3 py-1 rounded-full border border-[#F5C542]/35 shadow-[0_0_12px_rgba(245,197,66,0.15)] flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-3 h-3 text-[#F5C542]" />
                  MODULE 01 · GLOBAL ALUMNI NETWORK
                </span>
              )}
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-black/40 text-[#C8BDA6] border border-[#594522]/60">
                14,250+ VERIFIED GRADUATES
              </span>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                NBA TIER-1 ACCREDITED
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#F4E9CF] tracking-tight">
              {isStudent
                ? 'Connect with Senior Alumni Mentors & Career Leaders'
                : 'Global Alumni Network & Professional Exchange'}
            </h1>

            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              {isStudent ? (
                <>
                  Welcome, <span className="text-[#F5C542] font-semibold">{user?.full_name || 'Aryan Sen'}</span> (Final Year CSE • Tokyo Corridor Aspirant). Directly explore MSEC alumni across Sony AI Tokyo, Google, Amazon, and 32 nations. Request 1-on-1 mock interviews, technical portfolio reviews, and job referrals from experienced seniors.
                </>
              ) : (
                'Connect with Meenakshi Sundararajan Engineering College graduates worldwide. Explore batch cohorts, discover verified mentors, engage in professional activity, and bridge career pathways across 32 nations.'
              )}
            </p>

            {/* Student Fast-Action Buttons */}
            {isStudent && (
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => applyStudentPreset('mentor')}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black text-xs font-bold hover:brightness-110 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.35)] cursor-pointer"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-black" />
                  Find Alumni Mentors
                </button>
                <button
                  type="button"
                  onClick={() => applyStudentPreset('referral')}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,197,66,0.3)] cursor-pointer"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#141009]" />
                  Job &amp; Internship Referrals
                </button>
                <button
                  type="button"
                  onClick={() => applyStudentPreset('seniors')}
                  className="px-3.5 py-2 rounded-xl bg-black/50 border border-[#F5C542]/40 text-[#F4E9CF] text-xs font-semibold hover:border-[#F5C542] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5 text-[#F5C542]" />
                  CSE Immediate Seniors (2024)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ai-discovery')}
                  className="px-3.5 py-2 rounded-xl bg-black/50 border border-[#F5C542]/40 text-[#F5C542] text-xs font-semibold hover:border-[#F5C542] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  AI Senior Discovery Copilot
                </button>
              </div>
            )}
          </div>

          {/* Quick AI Discovery CTA Box / Student Telemetry Box */}
          <div className="shrink-0 p-4.5 rounded-2xl bg-black/55 border border-[#F5C542]/30 backdrop-blur-xl space-y-3 min-w-[280px]">
            <div className="text-[10px] font-mono uppercase text-[#A69A7D] tracking-wider flex items-center justify-between border-b border-[#F5C542]/15 pb-2">
              <span className="flex items-center gap-1.5 text-[#F5C542] font-bold">
                <Sparkles className="w-3 h-3 text-[#F5C542]" />
                {isStudent ? 'Student Outreach Telemetry' : 'Alumni Discovery Agent'}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {isStudent ? (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-xl bg-[#18130B] border border-[#F5C542]/15">
                  <span className="text-[10px] text-[#A69A7D] block">Active Mentors</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">142 Open</span>
                </div>
                <div className="p-2 rounded-xl bg-[#18130B] border border-[#F5C542]/15">
                  <span className="text-[10px] text-[#A69A7D] block">Referrals Desk</span>
                  <span className="text-sm font-bold text-[#F5C542] font-mono">89 Open</span>
                </div>
                <div className="p-2 rounded-xl bg-[#18130B] border border-[#F5C542]/15">
                  <span className="text-[10px] text-[#A69A7D] block">Tokyo Corridor</span>
                  <span className="text-sm font-bold text-[#F4E9CF] font-mono">38 Seniors</span>
                </div>
                <div className="p-2 rounded-xl bg-[#18130B] border border-[#F5C542]/15">
                  <span className="text-[10px] text-[#A69A7D] block">My Senior Peers</span>
                  <span className="text-sm font-bold text-[#F5C542] font-mono">{overviewData?.kpis?.my_connections || 3}</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#F4E9CF] leading-snug">
                Natural-language search powered by Agentic AI.
              </p>
            )}

            <button
              type="button"
              onClick={() => setActiveTab('ai-discovery')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(245,197,66,0.25)]"
            >
              <Cpu className="w-3.5 h-3.5 text-[#141009]" />
              {isStudent ? 'Ask AI Senior Copilot' : 'Launch Discovery Agent'}
            </button>
          </div>
        </div>
      </div>

      {/* Student Fast-Track Presets Ribbon (Only when Student Login) */}
      {isStudent && (
        <div className="space-y-3">
          <div className="rounded-2xl p-3 bg-[#211C12]/95 border border-[#F5C542]/30 shadow-xl backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-bold font-mono text-[#F5C542] tracking-wider flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/40 border border-[#F5C542]/20">
                <Filter className="w-3 h-3 text-[#F5C542]" />
                STUDENT FILTERS:
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: 'All Alumni (14,250+)' },
                  { id: 'mentor', label: '🤝 Open for Mentorship (140+)' },
                  { id: 'referral', label: '💼 Job Referrals (85+)' },
                  { id: 'seniors', label: '🎓 CSE Seniors (2024)' },
                  { id: 'tokyo', label: '🗼 Tokyo Corridor (38)' },
                  { id: 'dept', label: '💻 Computer Science Network' }
                ].map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyStudentPreset(p.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      activeStudentPreset === p.id && activeTab === 'discover'
                        ? 'bg-[#F5C542] text-black font-bold shadow-[0_0_12px_rgba(245,197,66,0.4)]'
                        : 'bg-black/50 text-[#C8BDA6] border border-[#F5C542]/20 hover:border-[#F5C542]/50 hover:text-[#F4E9CF]'
                    }`}
                  >
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowEtiquetteGuide(!showEtiquetteGuide)}
              className="text-xs text-[#A69A7D] hover:text-[#F5C542] flex items-center gap-1 font-medium transition-colors cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>{showEtiquetteGuide ? 'Hide Outreach Guide' : 'Senior Outreach Playbook'}</span>
            </button>
          </div>

          {/* Student Outreach & Etiquette Playbook */}
          <AnimatePresence>
            {showEtiquetteGuide && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="rounded-2xl p-4.5 bg-gradient-to-r from-[#2A2113]/90 via-[#211A0E]/90 to-[#18130B]/90 border border-[#F5C542]/30 shadow-lg space-y-2 overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#F5C542] flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-[#F5C542]" />
                    MSEC Student-to-Senior Networking Etiquette Playbook
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowEtiquetteGuide(false)}
                    className="text-[#A69A7D] hover:text-[#F4E9CF] text-xs cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px] text-[#C8BDA6] pt-1">
                  <div className="p-2.5 rounded-xl bg-black/40 border border-[#F5C542]/15">
                    <span className="font-bold text-[#F4E9CF] block mb-0.5">1. State Context First</span>
                    Introduce your department and year (e.g. "Final Year CSE at MSEC") and your technical goal.
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-[#F5C542]/15">
                    <span className="font-bold text-[#F4E9CF] block mb-0.5">2. Be Targeted &amp; Clear</span>
                    Ask for a specific topic (e.g. "20-minute mock coding critique" or "Guidance on Sony AI Tokyo").
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-[#F5C542]/15">
                    <span className="font-bold text-[#F4E9CF] block mb-0.5">3. Reference Their Work</span>
                    Mention an article, project, or milestone from their profile to show genuine preparation.
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-[#F5C542]/15">
                    <span className="font-bold text-[#F4E9CF] block mb-0.5">4. Respect Schedules</span>
                    Keep meetings to 15-20 minutes, send a Google Meet link, and follow up with a thank-you note.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 2. Subsections Navigation Tabs (All 12 Modules / Subsections) */}
      <div className="rounded-2xl p-2 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl backdrop-blur-md overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {[
            { id: 'overview', label: '1. Overview', icon: Users },
            { id: 'discover', label: '2. Discover Alumni', icon: Search },
            { id: 'connections', label: '3. My Connections', icon: UserCheck, badge: overviewData?.kpis?.my_connections },
            { id: 'requests', label: '4. Requests', icon: Clock, badge: overviewData?.kpis?.pending_requests, badgeHighlight: true },
            { id: 'following', label: '5. Following', icon: Heart },
            { id: 'batches', label: '6. Batch Networks', icon: GraduationCap },
            { id: 'departments', label: '7. Departments', icon: Building },
            { id: 'featured', label: '8. Featured Alumni', icon: Star },
            { id: 'stories', label: '9. Success Stories', icon: Award },
            { id: 'activities', label: '10. Activity Feed', icon: Flame },
            { id: 'my-profile', label: '11. My Network Profile', icon: ShieldCheck },
            { id: 'ai-discovery', label: '12. AI Discovery Agent', icon: Cpu, pill: 'AI' }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as NetworkTab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-[#F5C542] text-[#16120B] shadow-[0_0_12px_rgba(245,197,66,0.35)] font-bold'
                    : 'text-[#C8BDA6] hover:text-[#F4E9CF] hover:bg-black/35'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#16120B]' : 'text-[#F5C542]'}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    tab.badgeHighlight
                      ? 'bg-rose-500 text-white font-bold'
                      : isActive ? 'bg-black/20 text-[#16120B]' : 'bg-[#F5C542]/20 text-[#F5C542]'
                  }`}>
                    {tab.badge}
                  </span>
                )}
                {tab.pill && (
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-400 text-black font-extrabold uppercase">
                    {tab.pill}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. SUBSECTION 1: ALUMNI OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in">
          {/* KPI Cards Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Registered Alumni', val: overviewData?.kpis?.total_registered?.toLocaleString() || '14,250', delta: '+4.2%', sub: 'Across 32 Countries', icon: Users },
              { label: 'Verified MSEC Graduates', val: overviewData?.kpis?.total_verified?.toLocaleString() || '13,890', delta: 'VERIFIED', sub: 'NBA Tier-1 Cohorts', icon: ShieldCheck },
              { label: 'My Direct Connections', val: overviewData?.kpis?.my_connections || 0, delta: 'ACTIVE', sub: 'Verified Peers & Mentors', icon: UserCheck },
              { label: 'Pending Invitations', val: overviewData?.kpis?.pending_requests || 0, delta: 'QUEUE', sub: 'Action Required', icon: Clock }
            ].map((k, idx) => {
              const Icon = k.icon;
              return (
                <div key={idx} className="rounded-2xl p-4.5 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl flex flex-col justify-between hover:border-[#F5C542]/55 transition-all">
                  <div className="flex items-center justify-between text-[#A69A7D] text-xs mb-2">
                    <span className="font-semibold text-[#F4E9CF] truncate">{k.label}</span>
                    <Icon className="w-4 h-4 text-[#F5C542] shrink-0" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-serif font-bold text-[#F4E9CF]">
                      {k.val}
                    </div>
                    <div className="flex items-center justify-between text-[11px] mt-1">
                      <span className="text-[#A69A7D]">{k.sub}</span>
                      <span className="px-1.5 py-0.2 rounded bg-black/40 border border-[#F5C542]/20 font-mono text-[10px] text-[#F5C542]">
                        {k.delta}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recommended Professionals with AI Matching Reason */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F5C542]" />
                  Recommended Professionals (AI Graph Match)
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Algorithmically matched based on your engineering discipline, career aspirations, and active mentors.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('discover')}
                className="text-xs text-[#F5C542] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                Browse All 14,250+ →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {overviewData?.recommended_professionals?.map((p: any) => (
                <div
                  key={p.id}
                  className="rounded-2xl p-4 bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/60 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <img
                        src={p.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
                        alt={p.full_name}
                        className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <h4 className="text-xs font-bold text-[#F4E9CF] truncate group-hover:text-[#F5C542] transition-colors">
                            {p.full_name}
                          </h4>
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        </div>
                        <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">
                          {p.current_designation}
                        </p>
                        <p className="text-[10px] text-[#F5C542] font-semibold truncate">
                          {p.current_company}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 text-[10.5px] text-[#A69A7D] line-clamp-2 leading-relaxed bg-[#16120B] p-2 rounded-xl border border-[#F5C542]/10">
                      {p.match_reason}
                    </div>

                    {/* Mentor / Referral micro-badges */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      {p.willing_to_mentor && (
                        <span className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-semibold">
                          <GraduationCap className="w-2.5 h-2.5" /> Mentor
                        </span>
                      )}
                      {p.willing_to_refer && (
                        <span className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 flex items-center gap-1 font-semibold">
                          <Briefcase className="w-2.5 h-2.5" /> Referral
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1 mt-2">
                      {p.skills?.map((s: string, idx: number) => (
                        <span key={idx} className="text-[9.5px] px-2 py-0.5 rounded bg-black/50 border border-[#F5C542]/20 text-[#C8BDA6]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#F5C542]/15">
                    {p.willing_to_mentor ? (
                      <button
                        type="button"
                        onClick={() => openStudentConnect(p, 'mentorship')}
                        className="flex-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                      >
                        <GraduationCap className="w-3.5 h-3.5 text-black" />
                        Mentorship
                      </button>
                    ) : p.willing_to_refer ? (
                      <button
                        type="button"
                        onClick={() => openStudentConnect(p, 'referral')}
                        className="flex-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Briefcase className="w-3.5 h-3.5 text-[#141009]" />
                        Referral
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openStudentConnect(p, 'general')}
                        className="flex-1 px-3 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Connect
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openAlumniDetail(p.id)}
                      className="px-2.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] transition-colors cursor-pointer"
                      title="View Full Profile"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#F5C542]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Spotlight & Focus Hubs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Alumni Spotlight */}
            <div className="lg:col-span-8 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#F5C542]" />
                  Featured Alumni Spotlight
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('featured')}
                  className="text-xs text-[#F5C542] hover:underline font-semibold cursor-pointer"
                >
                  View All Categories →
                </button>
              </div>

              <div className="space-y-3">
                {overviewData?.featured_spotlight?.map((f: any) => (
                  <div
                    key={f.id}
                    className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <img
                        src={f.avatar_url}
                        alt={f.name}
                        className="w-12 h-12 rounded-2xl object-cover border border-[#F5C542]/40 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm font-bold text-[#F4E9CF]">{f.name}</h4>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                            {f.badge}
                          </span>
                          <span className="text-[10px] text-[#A69A7D]">{f.batch}</span>
                        </div>
                        <p className="text-xs text-[#C8BDA6] font-medium mt-0.5">
                          {f.designation} · {f.company}
                        </p>
                        <p className="text-[11px] text-[#A69A7D] mt-1 line-clamp-2 leading-relaxed">
                          {f.story}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setConnectTarget({ id: f.id, user_id: f.id, full_name: f.name });
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/40 text-[#F5C542] text-xs font-semibold hover:bg-[#F5C542]/25 transition-all shrink-0 cursor-pointer"
                    >
                      Connect
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Batch & Department Shortcuts */}
            <div className="lg:col-span-4 rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-[#F5C542]" />
                  Global Networking Hubs
                </h3>
                <div className="space-y-2.5">
                  {overviewData?.networking_suggestions?.map((n: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-black/40 border border-[#F5C542]/15 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-semibold text-[#F4E9CF]">{n.topic}</div>
                        <div className="text-[10.5px] text-[#A69A7D] font-mono">{n.count}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery(n.topic.split(' ')[0]);
                          setActiveTab('discover');
                        }}
                        className="text-[#F5C542] font-semibold text-xs hover:underline cursor-pointer"
                      >
                        {n.action} →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#2A2317] to-black border border-[#F5C542]/30 space-y-1.5 mt-4">
                <span className="text-[9.5px] font-mono uppercase text-[#F5C542] font-bold">Privacy Control Active</span>
                <p className="text-[11px] text-[#C8BDA6]">
                  Contact visibility is consent-gated. Direct emails and messaging are only exchanged once mutual connection is established.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. SUBSECTION 2: DISCOVER ALUMNI (SEARCH & ADVANCED FILTERS) */}
      {activeTab === 'discover' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Search Bar & Multi-filter Controls */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#A69A7D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && fetchAlumni()}
                  placeholder="Search by name, company, designation, skills, city or department..."
                  className="w-full bg-black/50 border border-[#F5C542]/30 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); fetchAlumni(); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A69A7D] hover:text-[#F4E9CF]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={fetchAlumni}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#141009]" />
                Filter Directory
              </button>
            </div>

            {/* Filter Pills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 border-t border-[#F5C542]/15 text-xs">
              {/* Department */}
              <select
                value={selectedDept}
                onChange={e => setSelectedDept(e.target.value)}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
              >
                <option value="">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Artificial Intelligence">AI &amp; Data Science</option>
                <option value="Electronics">ECE</option>
                <option value="Electrical">EEE</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </select>

              {/* Graduation Batch */}
              <select
                value={selectedBatch || ''}
                onChange={e => setSelectedBatch(e.target.value ? Number(e.target.value) : undefined)}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
              >
                <option value="">All Batches</option>
                <option value="2025">Class of 2025</option>
                <option value="2024">Class of 2024</option>
                <option value="2023">Class of 2023</option>
                <option value="2022">Class of 2022</option>
                <option value="2021">Class of 2021</option>
                <option value="2020">Class of 2020</option>
                <option value="2019">Class of 2019</option>
                <option value="2018">Class of 2018</option>
              </select>

              {/* Country */}
              <select
                value={selectedCountry}
                onChange={e => setSelectedCountry(e.target.value)}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
              >
                <option value="">All Countries</option>
                <option value="India">India</option>
                <option value="Japan">Japan</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="Singapore">Singapore</option>
                <option value="Canada">Canada</option>
              </select>

              {/* Industry */}
              <select
                value={selectedIndustry}
                onChange={e => setSelectedIndustry(e.target.value)}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
              >
                <option value="">All Industries</option>
                <option value="Artificial Intelligence">AI &amp; Robotics</option>
                <option value="Software">Enterprise Software</option>
                <option value="Cloud">Cloud &amp; DevOps</option>
                <option value="Hardware">Semiconductor &amp; VLSI</option>
                <option value="Automotive">Autonomous Vehicles</option>
                <option value="Biotech">Healthcare AI</option>
              </select>

              {/* Willing to Mentor Toggle */}
              <button
                type="button"
                onClick={() => setMentorFilter(prev => prev === true ? undefined : true)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  mentorFilter === true
                    ? 'bg-[#F5C542] text-[#141009] border-[#F5C542]'
                    : 'bg-black/40 text-[#C8BDA6] border-[#F5C542]/20 hover:border-[#F5C542]/50'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                Mentors Only
              </button>

              {/* Willing to Refer Toggle */}
              <button
                type="button"
                onClick={() => setReferFilter(prev => prev === true ? undefined : true)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  referFilter === true
                    ? 'bg-[#F5C542] text-[#141009] border-[#F5C542]'
                    : 'bg-black/40 text-[#C8BDA6] border-[#F5C542]/20 hover:border-[#F5C542]/50'
                }`}
              >
                <Briefcase className="w-3 h-3" />
                Referrals Only
              </button>
            </div>

            {/* Results count & View controls */}
            <div className="flex items-center justify-between text-xs pt-2 border-t border-[#F5C542]/10">
              <span className="text-[#A69A7D]">
                Showing <strong className="text-[#F4E9CF]">{alumniList.length}</strong> of{' '}
                <strong className="text-[#F5C542]">{totalAlumni}</strong> verified graduates
              </span>

              <div className="flex items-center gap-3">
                <select
                  value={sortBy}
                  onChange={e => { setSortBy(e.target.value); fetchAlumni(); }}
                  className="bg-black/40 border border-[#F5C542]/20 rounded-xl px-2 py-1 text-[11px] text-[#F4E9CF]"
                >
                  <option value="exp_desc">Highest Experience</option>
                  <option value="year_desc">Latest Graduation Batch</option>
                  <option value="name_asc">Name (A-Z)</option>
                </select>

                <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-[#F5C542]/20">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`p-1 rounded-lg ${viewMode === 'grid' ? 'bg-[#F5C542] text-black' : 'text-[#A69A7D]'}`}
                    title="Grid View"
                  >
                    <Layers className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`p-1 rounded-lg ${viewMode === 'list' ? 'bg-[#F5C542] text-black' : 'text-[#A69A7D]'}`}
                    title="List View"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Alumni Results Grid/List */}
          {isLoadingAlumni ? (
            <div className="py-16 text-center space-y-3">
              <RefreshCw className="w-6 h-6 text-[#F5C542] animate-spin mx-auto" />
              <p className="text-xs text-[#A69A7D]">Searching verified MSEC alumni database...</p>
            </div>
          ) : alumniList.length === 0 ? (
            <div className="rounded-3xl p-12 bg-[#211C12]/90 border border-[#F5C542]/20 text-center space-y-3">
              <Users className="w-8 h-8 text-[#A69A7D] mx-auto" />
              <h3 className="text-sm font-bold text-[#F4E9CF]">No matching alumni profiles found</h3>
              <p className="text-xs text-[#A69A7D] max-w-md mx-auto">
                Try clearing active filters or searching with a broader keyword such as "Engineer", "Tokyo", or "CSE".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDept('');
                  setSelectedBatch(undefined);
                  setSelectedCountry('');
                  setSelectedIndustry('');
                  setMentorFilter(undefined);
                  setReferFilter(undefined);
                  fetchAlumni();
                }}
                className="px-4 py-2 rounded-xl bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 text-xs font-semibold hover:bg-[#F5C542]/25"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4' : 'space-y-3'}>
              {alumniList.map(a => (
                <div
                  key={a.id}
                  className={`rounded-2xl bg-[#211C12]/90 border border-[#F5C542]/20 hover:border-[#F5C542]/60 shadow-xl transition-all group flex flex-col justify-between ${
                    viewMode === 'grid' ? 'p-5' : 'p-4 sm:flex-row sm:items-center'
                  }`}
                >
                  <div className={viewMode === 'list' ? 'flex items-center gap-4 flex-1 min-w-0' : 'space-y-3'}>
                    <div className="flex items-start gap-3.5">
                      <img
                        src={a.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
                        alt={a.full_name}
                        className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-[#F4E9CF] truncate group-hover:text-[#F5C542] transition-colors">
                            {a.full_name}
                          </h4>
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        </div>
                        <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">
                          {a.current_designation}
                        </p>
                        <p className="text-[10.5px] text-[#F5C542] font-semibold truncate">
                          {a.current_company}
                        </p>
                      </div>
                    </div>

                    {viewMode === 'grid' && (
                      <div className="space-y-2 pt-1 text-xs">
                        <div className="flex items-center gap-1 text-[11px] text-[#C8BDA6]">
                          <GraduationCap className="w-3 h-3 text-[#F5C542] shrink-0" />
                          <span className="truncate">Class of {a.graduation_year} · {a.department}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-[#A69A7D]">
                          <MapPin className="w-3 h-3 text-[#F5C542] shrink-0" />
                          <span className="truncate">{a.location_city}, {a.location_country}</span>
                        </div>
                        {/* Mentor & Referral Badges */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {a.willing_to_mentor && (
                            <span className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-semibold">
                              <GraduationCap className="w-2.5 h-2.5" /> Open to Mentor
                            </span>
                          )}
                          {a.willing_to_refer && (
                            <span className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 flex items-center gap-1 font-semibold">
                              <Briefcase className="w-2.5 h-2.5" /> Offers Referral
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1 pt-1">
                          {a.skills?.slice(0, 3).map((s: string, idx: number) => (
                            <span key={idx} className="text-[9.5px] px-2 py-0.5 rounded bg-black/50 border border-[#F5C542]/15 text-[#C8BDA6]">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions (Student-Prioritized Mentorship & Referral Buttons) */}
                  <div className={`flex items-center gap-2 ${viewMode === 'grid' ? 'mt-4 pt-3 border-t border-[#F5C542]/15' : 'shrink-0 mt-3 sm:mt-0'}`}>
                    {a.connection_status === 'connected' ? (
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1">
                        <Check className="w-3 h-3" /> Connected
                      </span>
                    ) : a.connection_status === 'pending_sent' ? (
                      <span className="px-3 py-1.5 rounded-xl bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 text-xs font-semibold flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Pending
                      </span>
                    ) : a.willing_to_mentor ? (
                      <button
                        type="button"
                        onClick={() => openStudentConnect(a, 'mentorship')}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center gap-1 shadow-sm"
                      >
                        <GraduationCap className="w-3 h-3 text-black" /> Mentorship
                      </button>
                    ) : a.willing_to_refer ? (
                      <button
                        type="button"
                        onClick={() => openStudentConnect(a, 'referral')}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Briefcase className="w-3 h-3 text-[#141009]" /> Referral
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openStudentConnect(a, 'general')}
                        className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center gap-1"
                      >
                        <UserPlus className="w-3 h-3" /> Connect
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openAlumniDetail(a.id)}
                      className="px-3 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] transition-colors cursor-pointer"
                    >
                      Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. SUBSECTION 4 & 5: MY CONNECTIONS & CONNECTION REQUESTS */}
      {activeTab === 'connections' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#F5C542]" />
                  Active Professional Connections ({myConnections.length})
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Verified bilateral connections with direct messaging and contact permissions.
                </p>
              </div>
            </div>

            {myConnections.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <Users className="w-8 h-8 text-[#A69A7D] mx-auto" />
                <h4 className="text-xs font-bold text-[#F4E9CF]">No accepted connections yet</h4>
                <p className="text-xs text-[#A69A7D] max-w-sm mx-auto">
                  Explore the directory or recommended professionals to send your first connection request.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('discover')}
                  className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110"
                >
                  Discover Alumni
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {myConnections.map(c => (
                  <div
                    key={c.connection_id}
                    className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={c.other_user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt={c.other_user.full_name}
                        className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{c.other_user.full_name}</h4>
                        <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">{c.other_user.headline}</p>
                        <span className="text-[10px] font-mono text-[#F5C542] mt-1 block">Connected {c.connected_since}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#F5C542]/15">
                      <button
                        type="button"
                        onClick={() => openAlumniDetail(c.other_user.id)}
                        className="flex-1 px-3 py-1.5 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/40 text-[#F5C542] text-xs font-semibold hover:bg-[#F5C542]/25 cursor-pointer text-center"
                      >
                        View Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemove(c.connection_id)}
                        className="p-2 rounded-xl bg-black/40 border border-rose-500/30 text-rose-400 hover:bg-rose-950/40 cursor-pointer"
                        title="Remove Connection"
                      >
                        <UserX className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. SUBSECTION 5: CONNECTION REQUESTS */}
      {activeTab === 'requests' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Received Requests */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F5C542]" />
              Received Invitations ({connectionRequests.received.length})
            </h3>

            {connectionRequests.received.length === 0 ? (
              <p className="text-xs text-[#A69A7D] py-4">No pending incoming connection requests.</p>
            ) : (
              <div className="space-y-3">
                {connectionRequests.received.map(r => (
                  <div
                    key={r.connection_id}
                    className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={r.sender.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt={r.sender.full_name}
                        className="w-11 h-11 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-[#F4E9CF]">{r.sender.full_name}</h4>
                          <span className="text-[10px] text-[#A69A7D]">{r.sent_at}</span>
                        </div>
                        <p className="text-[11px] text-[#C8BDA6] mt-0.5">{r.sender.headline}</p>
                        {r.note && (
                          <p className="text-[11px] text-[#F5C542] italic mt-1 bg-[#16120B] p-2 rounded-xl border border-[#F5C542]/10">
                            "{r.note}"
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleRespond(r.connection_id, 'accept')}
                        className="px-4 py-1.5 rounded-xl bg-emerald-500 text-black font-bold text-xs hover:bg-emerald-400 cursor-pointer"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRespond(r.connection_id, 'reject')}
                        className="px-3.5 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/25 text-xs text-[#A69A7D] hover:text-[#F4E9CF] cursor-pointer"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sent Requests */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <Send className="w-4 h-4 text-[#F5C542]" />
              Sent Requests Awaiting Response ({connectionRequests.sent.length})
            </h3>

            {connectionRequests.sent.length === 0 ? (
              <p className="text-xs text-[#A69A7D] py-4">No pending sent connection requests.</p>
            ) : (
              <div className="space-y-3">
                {connectionRequests.sent.map(r => (
                  <div
                    key={r.connection_id}
                    className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={r.recipient.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt={r.recipient.full_name}
                        className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/40"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-[#F4E9CF]">{r.recipient.full_name}</h4>
                        <p className="text-[11px] text-[#A69A7D]">{r.recipient.headline}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleWithdraw(r.connection_id)}
                      className="px-3 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/30 text-xs text-[#C8BDA6] hover:text-[#F5C542] cursor-pointer"
                    >
                      Withdraw
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. SUBSECTION 6: FOLLOWING & FOLLOWERS */}
      {activeTab === 'following' && (
        <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFollowingSubTab('following')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  followingSubTab === 'following'
                    ? 'bg-[#F5C542] text-black shadow-sm'
                    : 'text-[#A69A7D] hover:text-[#F4E9CF]'
                }`}
              >
                Following ({followingData.following.length})
              </button>
              <button
                type="button"
                onClick={() => setFollowingSubTab('followers')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  followingSubTab === 'followers'
                    ? 'bg-[#F5C542] text-black shadow-sm'
                    : 'text-[#A69A7D] hover:text-[#F4E9CF]'
                }`}
              >
                Followers ({followingData.followers.length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(followingSubTab === 'following' ? followingData.following : followingData.followers).map(u => (
              <div
                key={u.id}
                className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={u.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={u.full_name}
                    className="w-11 h-11 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{u.full_name}</h4>
                    <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">{u.headline}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleFollow(u.id, u.full_name)}
                  className="px-3 py-1.5 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/35 text-xs text-[#F5C542] font-semibold hover:bg-[#F5C542]/25 shrink-0 cursor-pointer"
                >
                  {followingSubTab === 'following' ? 'Unfollow' : 'Follow Back'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. SUBSECTION 7: BATCH NETWORKS */}
      {activeTab === 'batches' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#F5C542]" />
                Graduation Batch Cohort Directories
              </h3>
              <p className="text-xs text-[#A69A7D] mt-0.5">
                Connect with batchmates, discover seniors across global companies, and view cohort milestones.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {batches.map((b: any) => (
                <div
                  key={b.batch}
                  className="rounded-2xl p-5 bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/60 shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                        {b.label}
                      </span>
                      <span className="text-xs font-mono text-[#A69A7D]">{b.count} Graduates</span>
                    </div>

                    <h4 className="text-sm font-bold text-[#F4E9CF] mt-2">{b.theme}</h4>
                    <p className="text-[11px] text-[#A69A7D] mt-1">Cohort Lead: <strong className="text-[#C8BDA6]">{b.rep}</strong></p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBatch(b.batch);
                      setActiveTab('discover');
                    }}
                    className="mt-4 w-full py-2 rounded-xl bg-black/60 border border-[#F5C542]/30 text-xs font-semibold text-[#F5C542] hover:bg-[#F5C542]/15 transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>Explore {b.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 9. SUBSECTION 8: DEPARTMENT NETWORKS */}
      {activeTab === 'departments' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                <Building className="w-4 h-4 text-[#F5C542]" />
                Academic Department Engineering Networks
              </h3>
              <p className="text-xs text-[#A69A7D] mt-0.5">
                Explore alumni distribution, research labs, and top hiring corporations by MSEC engineering department.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {departments.map((d: any) => (
                <div
                  key={d.code}
                  className="rounded-2xl p-5 bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 shadow-xl transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                        {d.code} DEPARTMENT
                      </span>
                      <h4 className="text-sm font-bold text-[#F4E9CF] mt-1">{d.name}</h4>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-[#F5C542] font-mono">{d.alumni_count.toLocaleString()}+</div>
                      <div className="text-[10px] text-[#A69A7D]">Alumni Worldwide</div>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#A69A7D] leading-relaxed">
                    <strong className="text-[#C8BDA6]">Core Domains:</strong> {d.key_domains}
                  </p>

                  <div className="pt-2 border-t border-[#F5C542]/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {d.top_companies?.map((c: string, idx: number) => (
                        <span key={idx} className="text-[9.5px] px-2 py-0.5 rounded bg-black/50 border border-[#F5C542]/15 text-[#C8BDA6]">
                          {c}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDept(d.name.split(' ')[0]);
                        setActiveTab('discover');
                      }}
                      className="text-xs font-semibold text-[#F5C542] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <span>View Alumni</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 10. SUBSECTION 9: FEATURED ALUMNI & 11. SUBSECTION 10: SUCCESS STORIES */}
      {activeTab === 'featured' && (
        <div className="space-y-6 animate-in fade-in">
          {featuredData.map((cat: any, idx: number) => (
            <div key={idx} className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#F5C542]" />
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF]">{cat.category}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cat.alumni?.map((a: any, aIdx: number) => (
                  <div
                    key={aIdx}
                    className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 flex items-start gap-4"
                  >
                    <img
                      src={a.avatar_url}
                      alt={a.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-[#F5C542]/40 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-[#F4E9CF]">{a.name}</h4>
                        <span className="text-[10px] font-mono text-[#F5C542]">{a.batch}</span>
                      </div>
                      <p className="text-xs text-[#C8BDA6] font-medium">{a.role} · {a.org}</p>
                      <p className="text-[11px] text-[#A69A7D] mt-1 leading-relaxed">{a.achievement}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'stories' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div>
              <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#F5C542]" />
                Alumni Impact &amp; Global Success Stories
              </h3>
              <p className="text-xs text-[#A69A7D] mt-0.5">
                Authentic journeys of MSEC alumni leading research labs, building startups, and shaping technology.
              </p>
            </div>

            <div className="space-y-4">
              {successStories.map((s: any) => (
                <div
                  key={s.id}
                  className="rounded-2xl p-6 bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex flex-col lg:flex-row gap-6 items-start"
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full lg:w-64 h-44 rounded-2xl object-cover border border-[#F5C542]/30 shrink-0"
                  />
                  <div className="space-y-2 flex-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                      {s.batch}
                    </span>
                    <h4 className="text-base font-serif font-bold text-[#F4E9CF]">{s.title}</h4>
                    <p className="text-xs font-semibold text-[#F5C542]">{s.alumnus} · {s.current_role}</p>
                    <p className="text-xs text-[#C8BDA6] leading-relaxed">{s.summary}</p>
                    <blockquote className="text-[11px] text-[#A69A7D] italic border-l-2 border-[#F5C542] pl-3 py-0.5">
                      "{s.quote}"
                    </blockquote>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {s.metrics?.map((m: string, mIdx: number) => (
                        <span key={mIdx} className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-xl bg-black/60 border border-[#F5C542]/25 text-[#F4E9CF]">
                          {m}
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

      {/* 11. SUBSECTION 11: PROFESSIONAL ACTIVITY FEED */}
      {activeTab === 'activities' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#F5C542]" />
                  Alumni Professional Activity &amp; Milestones
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Share research publications, startup announcements, and career milestones.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPostModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <PlusCircle className="w-4 h-4 text-[#141009]" />
                Share Milestone
              </button>
            </div>

            {/* Posts List */}
            <div className="space-y-4 pt-2">
              {activities.map((act: any) => (
                <div
                  key={act.id}
                  className="rounded-2xl p-5 bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/45 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={act.author.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt={act.author.full_name}
                        className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#F4E9CF]">{act.author.full_name}</div>
                        <div className="text-[10.5px] text-[#A69A7D]">{act.author.headline}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-[#F5C542] bg-[#F5C542]/10 px-2 py-0.5 rounded border border-[#F5C542]/20">
                      {act.activity_type}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-[#F4E9CF]">{act.title}</h4>
                  <p className="text-xs text-[#C8BDA6] leading-relaxed">{act.content}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {act.tags?.map((t: string, tIdx: number) => (
                      <span key={tIdx} className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-black/50 text-[#F5C542] border border-[#F5C542]/20">
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* Likes and Comment Actions */}
                  <div className="pt-3 border-t border-[#F5C542]/10 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleLikeActivity(act.id)}
                        className="flex items-center gap-1.5 text-[#C8BDA6] hover:text-[#F5C542] transition-colors cursor-pointer"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{act.likes_count || 0} Likes</span>
                      </button>
                      <span className="text-[#A69A7D] flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{act.comments_count || 0} Comments</span>
                      </span>
                    </div>
                    <span className="text-[10px] text-[#A69A7D]">{act.created_at}</span>
                  </div>

                  {/* Comment Input */}
                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      value={commentInputs[act.id] || ''}
                      onChange={e => setCommentInputs({ ...commentInputs, [act.id]: e.target.value })}
                      onKeyDown={e => e.key === 'Enter' && handleCommentActivity(act.id)}
                      placeholder="Write a congratulatory note or thought..."
                      className="flex-1 bg-black/50 border border-[#F5C542]/20 rounded-xl px-3 py-1.5 text-xs text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542]"
                    />
                    <button
                      type="button"
                      onClick={() => handleCommentActivity(act.id)}
                      className="px-3 py-1.5 rounded-xl bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/40 text-xs font-semibold hover:bg-[#F5C542]/30 cursor-pointer"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 12. SUBSECTION 11: MY NETWORK PROFILE */}
      {activeTab === 'my-profile' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-4">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F5C542]" />
                  My Professional Networking Profile
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Control how fellow alumni and students discover your career profile across Module 01.
                </p>
              </div>

              {/* Completeness Pill */}
              <div className="text-right">
                <span className="text-[10px] font-mono text-[#A69A7D]">Profile Strength</span>
                <div className="text-sm font-bold text-[#F5C542] font-mono">
                  {myProfile?.completeness_score || 85}% Complete
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4E9CF]">Professional Headline</label>
                <input
                  type="text"
                  value={editHeadline}
                  onChange={e => setEditHeadline(e.target.value)}
                  placeholder="e.g. Senior AI Research Engineer at Sony AI"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4E9CF]">Current Company / Organization</label>
                <input
                  type="text"
                  value={editCompany}
                  onChange={e => setEditCompany(e.target.value)}
                  placeholder="e.g. Sony AI Tokyo"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4E9CF]">Current Designation / Role</label>
                <input
                  type="text"
                  value={editRole}
                  onChange={e => setEditRole(e.target.value)}
                  placeholder="e.g. Staff Research Scientist"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4E9CF]">Key Skills (comma separated)</label>
                <input
                  type="text"
                  value={editSkills}
                  onChange={e => setEditSkills(e.target.value)}
                  placeholder="e.g. Machine Learning, ROS2, Python, PyTorch, System Architecture"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-[#F4E9CF]">Professional Biography</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={e => setEditBio(e.target.value)}
                  placeholder="Share your career milestones, research focuses, and collaborative interests..."
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl p-3 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              {/* Toggles */}
              <div className="md:col-span-2 flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-[#F4E9CF]">
                  <input
                    type="checkbox"
                    checked={editWillingMentor}
                    onChange={e => setEditWillingMentor(e.target.checked)}
                    className="rounded border-[#F5C542]/40 text-[#F5C542] focus:ring-0"
                  />
                  <span>Open to mentoring students &amp; junior alumni (MentorMatch)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs text-[#F4E9CF]">
                  <input
                    type="checkbox"
                    checked={editWillingRefer}
                    onChange={e => setEditWillingRefer(e.target.checked)}
                    className="rounded border-[#F5C542]/40 text-[#F5C542] focus:ring-0"
                  />
                  <span>Open to sharing employee referrals at my organization (CareerBridge)</span>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F5C542]/15 flex justify-end">
              <button
                type="button"
                onClick={handleSaveProfile}
                disabled={isSavingProfile}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer disabled:opacity-50"
              >
                {isSavingProfile ? 'Saving...' : 'Save Networking Profile'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 13. SUBSECTION 12: ALUMNI DISCOVERY AGENT (NATURAL LANGUAGE AI INTERFACE) */}
      {activeTab === 'ai-discovery' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/35 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#F5C542]" />
                  Alumni Discovery Agent
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Natural-language query parser for verified MSEC graduate talent across all batches and countries.
                </p>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Agent Active · Zero Hallucination
              </span>
            </div>

            {/* Prompt input */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiQuery}
                  onChange={e => setAiQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleRunAIDiscovery()}
                  placeholder="e.g. Find an MSGI alumnus working in Google in London with expertise in machine learning."
                  className="flex-1 bg-black/50 border border-[#F5C542]/30 rounded-2xl px-4 py-3 text-xs text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542]"
                />
                <button
                  type="button"
                  onClick={() => handleRunAIDiscovery()}
                  disabled={aiLoading || !aiQuery.trim()}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(245,197,66,0.25)] shrink-0"
                >
                  {aiLoading ? <RefreshCw className="w-4 h-4 animate-spin text-[#141009]" /> : <Send className="w-4 h-4 text-[#141009]" />}
                  Run Agent
                </button>
              </div>

              {/* Preset benchmark queries (Student-Focused Discovery Prompts) */}
              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <span className="text-[10.5px] font-mono text-[#A69A7D] self-center">Student Copilot Queries:</span>
                {[
                  "Find verified CSE alumni in Sony AI Tokyo open to student mentorship",
                  "Seniors willing to refer students for Software Engineer roles in Bengaluru",
                  "Alumni who pursued MS in Computer Science in USA or Germany",
                  "MSEC founders building autonomous robotics and AI startups"
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAiQuery(preset);
                      handleRunAIDiscovery(preset);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-black/40 border border-[#F5C542]/20 text-[11px] text-[#C8BDA6] hover:text-[#F5C542] hover:border-[#F5C542]/50 transition-colors cursor-pointer"
                  >
                    "{preset}"
                  </button>
                ))}
              </div>
            </div>

            {/* AI Results Output */}
            {aiResults && (
              <div className="space-y-4 pt-4 border-t border-[#F5C542]/20 animate-in fade-in">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#A69A7D]">
                    Agent Query Analysis: <strong className="text-[#F4E9CF]">{aiResults.total_matched} verified matches found</strong>
                  </span>
                  <div className="flex items-center gap-2 text-[10.5px] font-mono text-[#F5C542]">
                    <span>Criteria: Company [{aiResults.extracted_criteria?.target_company || 'Any'}], Location [{aiResults.extracted_criteria?.target_location || 'Global'}], Skill [{aiResults.extracted_criteria?.target_skill || 'Any'}]</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {aiResults.results?.map((r: any) => (
                    <div
                      key={r.id}
                      className="rounded-2xl p-5 bg-black/50 border border-[#F5C542]/30 space-y-3 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <img
                              src={r.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
                              alt={r.full_name}
                              className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40"
                            />
                            <div>
                              <h4 className="text-xs font-bold text-[#F4E9CF]">{r.full_name}</h4>
                              <p className="text-[11px] text-[#A69A7D]">{r.current_designation}</p>
                              <p className="text-[10px] text-[#F5C542] font-semibold">{r.current_company}</p>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold">
                            {r.match_score}% Match
                          </span>
                        </div>

                        <div className="text-[11px] text-[#C8BDA6] bg-[#16120B] p-2.5 rounded-xl border border-[#F5C542]/10 mt-3 leading-relaxed">
                          {r.explanation}
                        </div>

                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {r.skills?.map((s: string, sIdx: number) => (
                            <span key={sIdx} className="text-[9.5px] px-2 py-0.5 rounded bg-black/60 border border-[#F5C542]/20 text-[#A69A7D]">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-[#F5C542]/15 mt-3">
                        <button
                          type="button"
                          onClick={() => setConnectTarget(r)}
                          className="flex-1 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          Initiate Connection
                        </button>
                        <button
                          type="button"
                          onClick={() => openAlumniDetail(r.id)}
                          className="px-3 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542]"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 1: DETAILED PROFESSIONAL ALUMNI PROFILE DRAWER */}
      {selectedAlumniId && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-[#1C160E] border border-[#F5C542]/40 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl space-y-5 p-6 relative">
            <button
              type="button"
              onClick={() => { setSelectedAlumniId(null); setAlumniDetail(null); }}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#A69A7D] hover:text-[#F4E9CF] hover:bg-black/40 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {isLoadingDetail || !alumniDetail ? (
              <div className="py-16 text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-[#F5C542] animate-spin mx-auto" />
                <p className="text-xs text-[#A69A7D]">Loading verified profile...</p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Profile Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <img
                    src={alumniDetail.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200'}
                    alt={alumniDetail.full_name}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-[#F5C542]/60 shadow-lg"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-serif font-bold text-[#F4E9CF]">{alumniDetail.full_name}</h3>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono flex items-center gap-1">
                        <Check className="w-3 h-3" /> Verified MSEC Graduate
                      </span>
                    </div>
                    <p className="text-xs text-[#F5C542] font-semibold mt-0.5">
                      {alumniDetail.headline}
                    </p>
                    <p className="text-[11px] text-[#A69A7D] mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#F5C542]" /> {alumniDetail.location_city}, {alumniDetail.location_country}
                    </p>
                  </div>
                </div>

                {/* About Bio */}
                {alumniDetail.bio && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">About</span>
                    <p className="text-xs text-[#C8BDA6] leading-relaxed bg-black/40 p-3 rounded-2xl border border-[#F5C542]/10">
                      {alumniDetail.bio}
                    </p>
                  </div>
                )}

                {/* Academic History & MSEC Credentials */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">Academic Background</span>
                  <div className="p-3.5 rounded-2xl bg-black/40 border border-[#F5C542]/15 space-y-1">
                    <div className="text-xs font-bold text-[#F4E9CF]">Meenakshi Sundararajan Engineering College (Autonomous)</div>
                    <div className="text-[11px] text-[#F5C542]">{alumniDetail.degree} · Class of {alumniDetail.graduation_year}</div>
                    <div className="text-[10px] text-[#A69A7D]">Affiliated to Anna University, Chennai · NBA Tier-1 Accredited</div>
                  </div>
                </div>

                {/* Professional Experience */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">Current Professional Role</span>
                  <div className="p-3.5 rounded-2xl bg-black/40 border border-[#F5C542]/15 space-y-1">
                    <div className="text-xs font-bold text-[#F4E9CF]">{alumniDetail.current_designation}</div>
                    <div className="text-[11px] text-[#F5C542]">{alumniDetail.current_company} · {alumniDetail.industry}</div>
                    <div className="text-[10px] text-[#A69A7D]">{alumniDetail.experience_years} years total experience</div>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">Skills &amp; Competencies</span>
                  <div className="flex flex-wrap gap-1.5">
                    {alumniDetail.skills?.map((s: string, sIdx: number) => (
                      <span key={sIdx} className="text-xs px-2.5 py-1 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                {alumniDetail.achievements && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">Notable Achievements</span>
                    <p className="text-xs text-[#C8BDA6] bg-black/40 p-3 rounded-2xl border border-[#F5C542]/15">
                      {alumniDetail.achievements}
                    </p>
                  </div>
                )}

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-[#F5C542]/15 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleFollow(alumniDetail.user_id, alumniDetail.full_name)}
                    className="px-4 py-2 rounded-xl bg-black/40 border border-[#F5C542]/30 text-xs font-semibold text-[#F4E9CF] hover:border-[#F5C542]"
                  >
                    {alumniDetail.is_following ? 'Unfollow' : 'Follow'}
                  </button>

                  <div className="flex items-center gap-2">
                    {alumniDetail.connection_status === 'connected' ? (
                      <span className="px-4 py-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> Connected
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setConnectTarget(alumniDetail);
                          setSelectedAlumniId(null);
                        }}
                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center gap-1.5 cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Send Connection Request
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: STUDENT MENTORSHIP & REFERRAL REQUEST MODAL */}
      {connectTarget && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#1C160E] border border-[#F5C542]/40 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                  {requestType === 'mentorship' ? (
                    <GraduationCap className="w-5 h-5 text-[#F5C542]" />
                  ) : requestType === 'referral' ? (
                    <Briefcase className="w-5 h-5 text-[#F5C542]" />
                  ) : (
                    <UserPlus className="w-5 h-5 text-[#F5C542]" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-[#F4E9CF]">
                    {requestType === 'mentorship'
                      ? 'Request 1-on-1 Alumni Mentorship'
                      : requestType === 'referral'
                      ? 'Request Job / Internship Referral'
                      : 'Connect with Senior Alumnus'}
                  </h3>
                  <p className="text-[10px] text-[#A69A7D]">
                    Meenakshi Sundararajan Engineering College · Mentorship Desk
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConnectTarget(null)}
                className="text-[#A69A7D] hover:text-[#F4E9CF] p-1.5 rounded-xl hover:bg-black/40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Alumnus Micro Header Card */}
            <div className="p-3 rounded-2xl bg-black/50 border border-[#F5C542]/20 flex items-center gap-3">
              <img
                src={connectTarget.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
                alt={connectTarget.full_name}
                className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{connectTarget.full_name}</h4>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
                <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">
                  {connectTarget.current_designation || connectTarget.designation} · {connectTarget.current_company || connectTarget.company}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  {connectTarget.willing_to_mentor && (
                    <span className="text-[9.5px] font-mono px-2 py-0.2 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <GraduationCap className="w-2.5 h-2.5" /> Open to Mentor
                    </span>
                  )}
                  {connectTarget.willing_to_refer && (
                    <span className="text-[9.5px] font-mono px-2 py-0.2 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 flex items-center gap-1">
                      <Briefcase className="w-2.5 h-2.5" /> Offers Referral
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Request Type Selector */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#A69A7D]">Select Inquiry Category</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'mentorship', label: '1-on-1 Mentorship', icon: GraduationCap },
                  { id: 'referral', label: 'Referral Inquiry', icon: Briefcase },
                  { id: 'general', label: 'General Connect', icon: UserPlus }
                ].map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setRequestType(t.id as any);
                      const studentName = user?.full_name || 'Aryan Sen';
                      const dept = user?.department || 'Computer Science & Engineering';
                      const targetName = connectTarget.full_name;
                      const company = connectTarget.current_company || connectTarget.company || 'your organization';
                      if (t.id === 'mentorship') {
                        setConnectNote(
                          `Dear ${targetName}, I am ${studentName}, a final-year ${dept} student at MSEC. I am actively preparing for technical roles and would deeply value 15-20 minutes of your mentorship and career guidance.`
                        );
                      } else if (t.id === 'referral') {
                        setConnectNote(
                          `Dear ${targetName}, I am ${studentName}, an undergraduate in ${dept} at MSEC. Having followed ${company}'s work, I would be grateful if you could consider reviewing my profile for potential software engineering referral opportunities.`
                        );
                      } else {
                        setConnectNote(
                          `Hi ${targetName}, I am ${studentName}, studying ${dept} at MSEC. I would love to connect with you and follow your professional journey!`
                        );
                      }
                    }}
                    className={`p-2 rounded-xl border text-[11px] font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      requestType === t.id
                        ? 'bg-[#F5C542] text-black border-[#F5C542] font-bold shadow-sm'
                        : 'bg-black/40 text-[#C8BDA6] border-[#F5C542]/20 hover:border-[#F5C542]/50'
                    }`}
                  >
                    <t.icon className="w-3.5 h-3.5" />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mentorship Focus Topic */}
            {requestType === 'mentorship' && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#A69A7D]">Guidance Focus Topic</label>
                <select
                  value={mentorshipTopic}
                  onChange={e => handleTopicChange(e.target.value)}
                  className="w-full bg-black/50 border border-[#F5C542]/30 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                >
                  <option value="Technical Interview Prep & Mock Coding">Technical Interview Prep &amp; Mock Coding</option>
                  <option value="Tokyo AI Career Corridor & Japan Tech Opportunities">Tokyo AI Career Corridor &amp; Japan Tech Opportunities</option>
                  <option value="Resume Critique & Technical Portfolio Review">Resume Critique &amp; Technical Portfolio Review</option>
                  <option value="Higher Studies (MS/PhD in USA/Germany/Japan)">Higher Studies (MS/PhD in USA/Germany/Japan)</option>
                  <option value="System Design & Architecture Guidance">System Design &amp; Architecture Guidance</option>
                  <option value="Campus to Corporate Transition Advice">Campus to Corporate Transition Advice</option>
                </select>
              </div>
            )}

            {/* Personalized Note */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs text-[#A69A7D]">
                <span>Personalized Student Note</span>
                <span className="text-[10px] text-[#F5C542] font-mono">Auto-drafted with your credentials</span>
              </div>
              <textarea
                rows={4}
                value={connectNote}
                onChange={e => setConnectNote(e.target.value)}
                className="w-full bg-black/50 border border-[#F5C542]/25 rounded-2xl p-3 text-xs text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542] leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#F5C542]/15">
              <button
                type="button"
                onClick={() => setConnectTarget(null)}
                className="px-4 py-2 rounded-xl bg-black/40 border border-[#F5C542]/20 text-xs text-[#C8BDA6] hover:text-[#F4E9CF] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendConnection}
                disabled={isSubmittingConnect}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 disabled:opacity-50 cursor-pointer shadow-[0_0_15px_rgba(245,197,66,0.3)] flex items-center gap-1.5"
              >
                {isSubmittingConnect ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send {requestType === 'mentorship' ? 'Mentorship Request' : requestType === 'referral' ? 'Referral Inquiry' : 'Request'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CREATE ACTIVITY POST */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#1C160E] border border-[#F5C542]/40 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#F5C542]" />
                Share Professional Milestone
              </h3>
              <button
                type="button"
                onClick={() => setIsPostModalOpen(false)}
                className="text-[#A69A7D] hover:text-[#F4E9CF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Milestone Category</label>
                <select
                  value={newPostType}
                  onChange={e => setNewPostType(e.target.value)}
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF]"
                >
                  <option value="Career Milestone">Career Milestone (New Role / Promotion)</option>
                  <option value="Research Publication">Research Publication (IEEE / ACM / NeurIPS)</option>
                  <option value="Project Launch">Project / Open Source Launch</option>
                  <option value="Startup Announcement">Startup &amp; Funding Milestone</option>
                  <option value="Industry Insight">Industry Insight / Thought Leadership</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Headline Title</label>
                <input
                  type="text"
                  value={newPostTitle}
                  onChange={e => setNewPostTitle(e.target.value)}
                  placeholder="e.g. Published research on sensor fusion at IEEE ICRA"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Milestone Narrative &amp; Details</label>
                <textarea
                  rows={4}
                  value={newPostContent}
                  onChange={e => setNewPostContent(e.target.value)}
                  placeholder="Describe your achievement, team recognition, or message to MSEC peers..."
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl p-3 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Hashtags (comma separated)</label>
                <input
                  type="text"
                  value={newPostTags}
                  onChange={e => setNewPostTags(e.target.value)}
                  placeholder="Robotics, IEEE, MSECAlumni, Career"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsPostModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-black/40 border border-[#F5C542]/20 text-xs text-[#C8BDA6] hover:text-[#F4E9CF]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreatePost}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 cursor-pointer"
              >
                Publish Milestone
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
