import React, { useState, useEffect, useRef } from 'react';
import { api } from '../services/api';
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
  RotateCcw,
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
  BookOpen,
  LayoutDashboard,
  Lightbulb,
  FileText,
  Handshake,
  CheckCircle,
  Eye,
  ChevronDown
} from 'lucide-react';

export type NetworkTab =
  | 'overview'
  | 'discover'
  | 'connections'
  | 'requests'
  | 'following'
  | 'batches'
  | 'department-alumni'
  | 'featured'
  | 'stories'
  | 'activities'
  | 'my-profile'
  | 'ai-discovery'
  | 'mentorship'
  | 'career-inspiration'
  | 'communities'
  | 'research'
  | 'industry'
  | 'collaboration'
  | 'achievements';

export const Network: React.FC = () => {
  const { user } = useAuth();
  const rawRole = user?.role || 'student';
  const role: 'student' | 'alumni' | 'faculty' =
    rawRole === 'faculty' ? 'faculty' : rawRole === 'alumni' ? 'alumni' : 'student';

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

  // Connection & Inquiry Modals
  const [connectTarget, setConnectTarget] = useState<any>(null);
  const [connectNote, setConnectNote] = useState('');
  const [isSubmittingConnect, setIsSubmittingConnect] = useState(false);
  const [requestType, setRequestType] = useState<'mentorship' | 'referral' | 'general' | 'research' | 'speaker'>('mentorship');
  const [inquiryTopic, setInquiryTopic] = useState('Technical Interview Prep & Mock Coding');

  // Connections & Requests
  const [myConnections, setMyConnections] = useState<any[]>([]);
  const [connectionRequests, setConnectionRequests] = useState<{ received: any[]; sent: any[] }>({ received: [], sent: [] });
  const [followingData, setFollowingData] = useState<{ following: any[]; followers: any[] }>({ following: [], followers: [] });
  const [followingSubTab, setFollowingSubTab] = useState<'following' | 'followers'>('following');

  // Datasets for role subsections
  const [batches, setBatches] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [featuredData, setFeaturedData] = useState<any[]>([]);
  const [successStories, setSuccessStories] = useState<any[]>([]);
  const [communities, setCommunities] = useState<any[]>([]);
  const [researchConnections, setResearchConnections] = useState<any[]>([]);
  const [industryConnections, setIndustryConnections] = useState<any[]>([]);
  const [collaborationOps, setCollaborationOps] = useState<any[]>([]);
  const [careerInspiration, setCareerInspiration] = useState<any>(null);
  const [achievements, setAchievements] = useState<any[]>([]);

  // Activity Feed
  const [activities, setActivities] = useState<any[]>([]);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [newPostType, setNewPostType] = useState('Career Milestone');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTags, setNewPostTags] = useState('Career, Innovation');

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

  // Student specific preset filter state
  const [activeStudentPreset, setActiveStudentPreset] = useState<'all' | 'mentor' | 'referral' | 'seniors' | 'tokyo' | 'dept'>('all');

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const isMounted = useRef(false);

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

  // Initial Load: Overview and Alumni
  useEffect(() => {
    fetchOverview();
  }, [role]);

  // Automatic Refresh: Watch search query and filters with debounced execution
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      fetchAlumni();
      return;
    }

    const timer = setTimeout(() => {
      fetchAlumni();
    }, 250);

    return () => clearTimeout(timer);
  }, [
    searchQuery,
    selectedDept,
    selectedBatch,
    selectedCountry,
    selectedIndustry,
    mentorFilter,
    referFilter,
    sortBy,
  ]);

  // Tab change data loading
  useEffect(() => {
    if (activeTab === 'connections') {
      api.getMyConnections().then(res => setMyConnections(res.items || [])).catch(() => {});
    } else if (activeTab === 'requests') {
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
    } else if (activeTab === 'following') {
      api.getFollowingList().then(setFollowingData).catch(() => {});
    } else if (activeTab === 'batches') {
      api.getBatchNetworks().then(setBatches).catch(() => {});
    } else if (activeTab === 'department-alumni') {
      api.getDepartmentNetworks().then(setDepartments).catch(() => {});
    } else if (activeTab === 'featured') {
      api.getFeaturedAlumni().then(setFeaturedData).catch(() => {});
    } else if (activeTab === 'stories') {
      api.getAlumniStories().then(setSuccessStories).catch(() => {});
    } else if (activeTab === 'activities') {
      fetchActivities();
    } else if (activeTab === 'my-profile') {
      fetchMyProfile();
    } else if (activeTab === 'communities') {
      api.getAlumniCommunities().then(setCommunities).catch(() => {});
    } else if (activeTab === 'research') {
      api.getResearchConnections().then(setResearchConnections).catch(() => {});
    } else if (activeTab === 'industry') {
      api.getIndustryConnections().then(setIndustryConnections).catch(() => {});
    } else if (activeTab === 'collaboration') {
      api.getCollaborationOpportunities().then(setCollaborationOps).catch(() => {});
    } else if (activeTab === 'career-inspiration') {
      api.getCareerInspiration().then(setCareerInspiration).catch(() => {});
    } else if (activeTab === 'achievements') {
      api.getAlumniAchievements().then(setAchievements).catch(() => {});
    } else if (activeTab === 'mentorship') {
      setMentorFilter(true);
      fetchAlumni({ willing_to_mentor: true });
    }
  }, [activeTab]);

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

  // Open Role-Tailored Connection / Mentorship / Collaboration Modal
  const openInquiryModal = (target: any, type: 'mentorship' | 'referral' | 'general' | 'research' | 'speaker' = 'general') => {
    setConnectTarget(target);
    setRequestType(type);
    const myName = user?.full_name || (role === 'student' ? 'Aryan Sen' : role === 'faculty' ? 'Prof. Elena Vance' : 'Kenji Sato');
    const myDept = user?.department || 'Computer Science & Engineering';
    const targetName = target.full_name;
    const company = target.current_company || target.company || 'your organization';

    if (type === 'mentorship') {
      setInquiryTopic('Technical Mock Interview & Career Roadmap');
      setConnectNote(
        `Dear ${targetName}, I am ${myName}, a final-year ${myDept} student at MSEC. I am actively preparing for technical roles in AI and systems, and would deeply value 15-20 minutes of your mentorship and career guidance given your experience at ${company}.`
      );
    } else if (type === 'referral') {
      setInquiryTopic('Job / Internship Referral Request');
      setConnectNote(
        `Dear ${targetName}, I am ${myName}, an undergraduate in ${myDept} at MSEC. Having followed ${company}'s engineering work, I would be deeply grateful if you could review my portfolio for potential referral opportunities.`
      );
    } else if (type === 'research') {
      setInquiryTopic('Joint Academic Research Collaboration');
      setConnectNote(
        `Dear ${targetName}, I am ${myName} from the ${myDept} faculty at MSEC. We are establishing an advanced research lab in autonomous systems and would welcome exploring joint paper publications or grant proposals with your team at ${company}.`
      );
    } else if (type === 'speaker') {
      setInquiryTopic('Department Guest Lecture & Curriculum Advisory');
      setConnectNote(
        `Dear ${targetName}, on behalf of MSEC's ${myDept}, I would be honored to invite you as an industry guest speaker to share your leadership insights at ${company} with our students and faculty.`
      );
    } else {
      setInquiryTopic('Professional Network Connection');
      setConnectNote(
        `Hi ${targetName}, I am ${myName} from MSEC ${myDept}. I would love to connect with you and follow your professional milestones!`
      );
    }
  };

  // Handle Send Connection
  const handleSendConnection = async () => {
    if (!connectTarget) return;
    setIsSubmittingConnect(true);
    try {
      const res = await api.sendConnection(connectTarget.user_id || connectTarget.id, connectNote);
      showToast(res.message || 'Connection request transmitted successfully!');
      setConnectTarget(null);
      setConnectNote('');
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
      showToast(res.message || `Request ${action}ed`);
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
      api.getMyConnections().then(res => setMyConnections(res.items || [])).catch(() => {});
    } catch (err: any) {
      showToast(err.message || 'Failed to update request');
    }
  };

  // Handle Withdraw
  const handleWithdraw = async (connectionId: string) => {
    try {
      const res = await api.withdrawConnection(connectionId);
      showToast(res.message || 'Request withdrawn');
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
    } catch (err: any) {
      showToast(err.message || 'Failed to withdraw');
    }
  };

  // Handle Follow
  const handleToggleFollow = async (targetId: string, name: string) => {
    try {
      const res = await api.toggleFollowAlumni(targetId);
      showToast(res.is_following ? `Now following ${name}` : `Unfollowed ${name}`);
      if (selectedAlumniId) openAlumniDetail(selectedAlumniId);
      if (activeTab === 'following') api.getFollowingList().then(setFollowingData).catch(() => {});
    } catch (err) {
      showToast('Failed to update follow status');
    }
  };

  // Handle Save Profile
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

  // Student Filter Presets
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

  // =========================================================================
  // ROLE-BASED NAVIGATION CONFIGURATION (EXACT 11 SUBSECTIONS FOR EACH ROLE)
  // =========================================================================
  const getRoleTabs = () => {
    if (role === 'student') {
      return [
        { id: 'overview', label: '1. Alumni Overview', icon: LayoutDashboard },
        { id: 'discover', label: '2. Discover Alumni', icon: Search },
        { id: 'connections', label: '3. My Connections', icon: UserCheck, badge: overviewData?.kpis?.my_connections },
        { id: 'requests', label: '4. Requests', icon: Clock, badge: overviewData?.kpis?.pending_requests, badgeHighlight: true },
        { id: 'mentorship', label: '5. Mentorship Discovery', icon: Sparkles },
        { id: 'career-inspiration', label: '6. Career Inspiration', icon: Compass },
        { id: 'stories', label: '7. Success Stories', icon: Award },
        { id: 'department-alumni', label: '8. Department Alumni', icon: Building },
        { id: 'batches', label: '9. Batch Network', icon: GraduationCap },
        { id: 'communities', label: '10. Communities', icon: Globe },
        { id: 'my-profile', label: '11. My Network Profile', icon: ShieldCheck },
        { id: 'ai-discovery', label: 'AI Career Agent', icon: Cpu, pill: 'AI' }
      ];
    } else if (role === 'faculty') {
      return [
        { id: 'overview', label: '1. Alumni Overview', icon: LayoutDashboard },
        { id: 'discover', label: '2. Discover Alumni', icon: Search },
        { id: 'department-alumni', label: '3. Department Alumni', icon: Building },
        { id: 'batches', label: '4. Batch Networks', icon: GraduationCap },
        { id: 'research', label: '5. Research Connections', icon: BookOpen },
        { id: 'achievements', label: '6. Alumni Achievements', icon: Award },
        { id: 'industry', label: '7. Industry Connections', icon: Briefcase },
        { id: 'collaboration', label: '8. Collaboration Hub', icon: Handshake },
        { id: 'activities', label: '9. Alumni Activities', icon: Flame },
        { id: 'connections', label: '10. My Connections', icon: UserCheck, badge: overviewData?.kpis?.my_connections },
        { id: 'my-profile', label: '11. My Faculty Profile', icon: ShieldCheck },
        { id: 'ai-discovery', label: 'Academic AI Agent', icon: Cpu, pill: 'AI' }
      ];
    } else {
      // Alumni
      return [
        { id: 'overview', label: '1. Alumni Overview', icon: LayoutDashboard },
        { id: 'discover', label: '2. Discover Alumni', icon: Search },
        { id: 'connections', label: '3. My Connections', icon: UserCheck, badge: overviewData?.kpis?.my_connections },
        { id: 'requests', label: '4. Requests', icon: Clock, badge: overviewData?.kpis?.pending_requests, badgeHighlight: true },
        { id: 'following', label: '5. Following & Followers', icon: Heart },
        { id: 'batches', label: '6. Batch Network', icon: GraduationCap },
        { id: 'department-alumni', label: '7. Department Network', icon: Building },
        { id: 'communities', label: '8. Communities', icon: Globe },
        { id: 'activities', label: '9. Alumni Activities', icon: Flame },
        { id: 'featured', label: '10. Featured Alumni', icon: Star },
        { id: 'my-profile', label: '11. My Alumni Profile', icon: ShieldCheck },
        { id: 'ai-discovery', label: 'Network AI Agent', icon: Cpu, pill: 'AI' }
      ];
    }
  };

  const roleTabs = getRoleTabs();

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

      {/* =========================================================================
       * 1. ROLE-BASED INSTITUTIONAL COMMAND HEADER (REDESIGNED)
       * ========================================================================= */}
      <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#231C12]/95 via-[#1D170E]/95 to-[#151009]/95 border border-[#F5C542]/30 shadow-2xl relative overflow-hidden backdrop-blur-xl">
        {/* Soft Ambient Gold Lighting */}
        <div className="absolute right-0 top-0 bottom-0 w-80 gold-grid-bg opacity-15 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F5C542]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          {/* Left Column: Context, Title, Description & Action Buttons */}
          <div className="space-y-3 max-w-2xl">
            {/* Unified Meta Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {role === 'student' ? (
                <>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5C542]/15 border border-[#F5C542]/35 text-[10px] font-mono font-bold text-[#F5C542] tracking-wider uppercase shadow-[0_0_12px_rgba(245,197,66,0.15)]">
                    <GraduationCap className="w-3.5 h-3.5 text-[#F5C542]" />
                    Student Career &amp; Mentorship Desk
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 border border-[#F5C542]/20 text-[10px] font-mono text-[#C8BDA6]">
                    <Globe className="w-3 h-3 text-[#D6AD55]" />
                    MSEC Senior Network
                  </span>
                </>
              ) : role === 'faculty' ? (
                <>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5C542]/15 border border-[#F5C542]/35 text-[10px] font-mono font-bold text-[#F5C542] tracking-wider uppercase shadow-[0_0_12px_rgba(245,197,66,0.15)]">
                    <Building className="w-3.5 h-3.5 text-[#F5C542]" />
                    Faculty Academic &amp; Industry Desk
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 border border-[#F5C542]/20 text-[10px] font-mono text-[#C8BDA6]">
                    <Handshake className="w-3 h-3 text-[#D6AD55]" />
                    Institutional Partnerships
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5C542]/15 border border-[#F5C542]/35 text-[10px] font-mono font-bold text-[#F5C542] tracking-wider uppercase shadow-[0_0_12px_rgba(245,197,66,0.15)]">
                    <Globe className="w-3.5 h-3.5 text-[#F5C542]" />
                    Global Alumni Professional Network
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    Verified Graduate Chapter
                  </span>
                </>
              )}
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-black/40 text-[#A69A7D] border border-[#594522]/40">
                14,250+ Global Alumni
              </span>
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-2xl lg:text-[26px] font-serif font-bold text-[#F4E9CF] tracking-tight leading-snug">
              {role === 'student'
                ? 'Discover Senior Alumni Mentors & Placement Gateways'
                : role === 'faculty'
                ? 'Department Alumni Intelligence & Research Collaborations'
                : 'Global Alumni Network & Professional Exchange'}
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              {role === 'student' ? (
                <>
                  Welcome, <span className="text-[#F5C542] font-semibold">{user?.full_name || 'Aryan Sen'}</span> ({user?.department || 'Computer Science & Engineering'} · Class of 2025). Directly connect with verified MSEC seniors across Sony AI Tokyo, Google, Amazon, and 32 nations for mock interviews, career roadmaps, and referrals.
                </>
              ) : role === 'faculty' ? (
                <>
                  Welcome, <span className="text-[#F5C542] font-semibold">{user?.full_name || 'Prof. Elena Vance'}</span> ({user?.department || 'School of AI & Advanced Computing'}). Discover department alumni in research institutions, invite industry leaders for guest lectures, and initiate collaborative MoUs.
                </>
              ) : (
                <>
                  Welcome back, <span className="text-[#F5C542] font-semibold">{user?.full_name || 'Kenji Sato'}</span> ({user?.headline || 'Senior AI Research Engineer at Sony AI'}). Reconnect with classmates, collaborate on venture initiatives, and mentor the next generation of MSEC engineers.
                </>
              )}
            </p>

            {/* Cohesive Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {role === 'student' ? (
                <>
                  <button
                    type="button"
                    onClick={() => applyStudentPreset('mentor')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_16px_rgba(245,197,66,0.25)] cursor-pointer"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-[#141009]" />
                    <span>Find Alumni Mentors</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyStudentPreset('referral')}
                    className="px-4 py-2 rounded-xl bg-[#261E13] hover:bg-[#342817] border border-[#F5C542]/35 hover:border-[#F5C542]/70 text-[#F4E9CF] text-xs font-semibold active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#F5C542]" />
                    <span>Job Referrals (85+)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyStudentPreset('seniors')}
                    className="px-4 py-2 rounded-xl bg-black/40 hover:bg-[#261E13] border border-[#F5C542]/20 hover:border-[#F5C542]/45 text-[#C8BDA6] hover:text-[#F4E9CF] text-xs font-medium active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5 text-[#D6AD55]" />
                    <span>Immediate Seniors (2024)</span>
                  </button>
                </>
              ) : role === 'faculty' ? (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('research')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_16px_rgba(245,197,66,0.25)] cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#141009]" />
                    <span>Research Collaborators (185)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('industry')}
                    className="px-4 py-2 rounded-xl bg-[#261E13] hover:bg-[#342817] border border-[#F5C542]/35 hover:border-[#F5C542]/70 text-[#F4E9CF] text-xs font-semibold active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#F5C542]" />
                    <span>Industry Speakers &amp; Advisory</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('collaboration')}
                    className="px-4 py-2 rounded-xl bg-black/40 hover:bg-[#261E13] border border-[#F5C542]/20 hover:border-[#F5C542]/45 text-[#C8BDA6] hover:text-[#F4E9CF] text-xs font-medium active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Handshake className="w-3.5 h-3.5 text-[#D6AD55]" />
                    <span>Institutional MoUs (3 Active)</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('discover')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_16px_rgba(245,197,66,0.25)] cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5 text-[#141009]" />
                    <span>Discover Classmates &amp; Peers</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPostModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#261E13] hover:bg-[#342817] border border-[#F5C542]/35 hover:border-[#F5C542]/70 text-[#F4E9CF] text-xs font-semibold active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5 text-[#F5C542]" />
                    <span>Share Milestone / Update</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('batches')}
                    className="px-4 py-2 rounded-xl bg-black/40 hover:bg-[#261E13] border border-[#F5C542]/20 hover:border-[#F5C542]/45 text-[#C8BDA6] hover:text-[#F4E9CF] text-xs font-medium active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-[#D6AD55]" />
                    <span>Class of 2021 Network (320)</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Sleek Institutional Telemetry Console */}
          <div className="shrink-0 p-3.5 sm:p-4 rounded-xl bg-black/45 border border-[#F5C542]/20 backdrop-blur-xl flex flex-col justify-between gap-3 min-w-[270px] lg:max-w-[300px] shadow-xl">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#A69A7D] flex items-center justify-between border-b border-[#F5C542]/15 pb-2">
              <span className="flex items-center gap-1.5 text-[#F5C542] font-bold">
                <Sparkles className="w-3 h-3 text-[#F5C542]" />
                {role === 'student'
                  ? 'Student Outreach Telemetry'
                  : role === 'faculty'
                  ? 'Department R&D Telemetry'
                  : 'Professional Network Telemetry'}
              </span>
              <span className="flex items-center gap-1 text-[9px] font-mono text-emerald-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {role === 'student' ? (
                <>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Active Mentors</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono mt-0.5 block">142 Open</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Referrals Desk</span>
                    <span className="text-sm font-bold text-[#F5C542] font-mono mt-0.5 block">89 Open</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Tokyo Corridor</span>
                    <span className="text-sm font-bold text-[#F4E9CF] font-mono mt-0.5 block">38 Seniors</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">My Senior Peers</span>
                    <span className="text-sm font-bold text-[#F5C542] font-mono mt-0.5 block">{overviewData?.kpis?.my_connections || 3}</span>
                  </div>
                </>
              ) : role === 'faculty' ? (
                <>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Dept Graduates</span>
                    <span className="text-sm font-bold text-blue-400 font-mono mt-0.5 block">3,420 Alumni</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Research Labs</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono mt-0.5 block">185 Scholars</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Industry Leads</span>
                    <span className="text-sm font-bold text-[#F5C542] font-mono mt-0.5 block">340 Staff/Dirs</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Active MoUs</span>
                    <span className="text-sm font-bold text-[#F4E9CF] font-mono mt-0.5 block">3 Active</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Connections</span>
                    <span className="text-sm font-bold text-[#F5C542] font-mono mt-0.5 block">{overviewData?.kpis?.my_connections || 24}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Pending Reqs</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono mt-0.5 block">{overviewData?.kpis?.pending_requests || 2}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Profile Views</span>
                    <span className="text-sm font-bold text-[#F4E9CF] font-mono mt-0.5 block">142 /mo</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#18130B]/90 border border-[#F5C542]/12">
                    <span className="text-[9.5px] text-[#A69A7D] block truncate font-medium">Class of 2021</span>
                    <span className="text-sm font-bold text-[#F5C542] font-mono mt-0.5 block">320 Peers</span>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('ai-discovery')}
              className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_14px_rgba(245,197,66,0.22)]"
            >
              <Cpu className="w-3.5 h-3.5 text-[#141009]" />
              <span>{role === 'student' ? 'Launch Career AI Agent' : role === 'faculty' ? 'Launch Academic AI Agent' : 'Launch Network AI Agent'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
       * 2. ROLE-BASED DEDICATED SUBSECTIONS NAVIGATION BAR
       * ========================================================================= */}
      <div className="rounded-2xl p-2 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl backdrop-blur-md overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {roleTabs.map(tab => {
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

      {/* =========================================================================
       * 3. SUBSECTION: ALUMNI OVERVIEW (ROLE-SPECIFIC DASHBOARD)
       * ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Quick Search & Filter Header Strip */}
          <div className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/25 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#A69A7D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    setActiveTab('discover');
                    fetchAlumni();
                  }
                }}
                placeholder={
                  role === 'student'
                    ? "Search verified seniors by name, company (Sony AI, Google), designation, or skills..."
                    : role === 'faculty'
                    ? "Search department alumni by research domain, company, publications, or batch..."
                    : "Search classmates, peers by company, country, or industry..."
                }
                className="w-full bg-[#16120B] border border-[#F5C542]/20 rounded-xl pl-10 pr-4 py-2 text-xs text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542]"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveTab('discover');
                fetchAlumni();
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Search className="w-3.5 h-3.5 text-black" />
              <span>Discover All 14,250+</span>
            </button>
          </div>

          {/* -------------------------------------------------------------
           * A. STUDENT DASHBOARD OVERVIEW
           * ------------------------------------------------------------- */}
          {role === 'student' && (
            <div className="space-y-6">
              {/* Recommended Mentors (AI Graph Matched) */}
              <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#F5C542]" />
                      Recommended Senior Mentors (AI Graph Match)
                    </h3>
                    <p className="text-xs text-[#A69A7D] mt-0.5">
                      Matched to your {user?.department || 'Computer Science & Engineering'} degree, Tokyo AI corridor aspirations, and active mentor status.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => applyStudentPreset('mentor')}
                    className="text-xs text-[#F5C542] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    View All Mentors →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(overviewData?.recommended_professionals || []).map((p: any) => (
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
                            <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">{p.current_designation}</p>
                            <p className="text-[10px] text-[#F5C542] font-semibold truncate">{p.current_company}</p>
                          </div>
                        </div>

                        <div className="mt-2.5 text-[10.5px] text-[#A69A7D] line-clamp-2 leading-relaxed bg-[#16120B] p-2 rounded-xl border border-[#F5C542]/10">
                          {p.match_reason}
                        </div>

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
                      </div>

                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#F5C542]/15">
                        {p.willing_to_mentor ? (
                          <button
                            type="button"
                            onClick={() => openInquiryModal(p, 'mentorship')}
                            className="flex-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                          >
                            <GraduationCap className="w-3.5 h-3.5 text-black" />
                            Mentorship
                          </button>
                        ) : p.willing_to_refer ? (
                          <button
                            type="button"
                            onClick={() => openInquiryModal(p, 'referral')}
                            className="flex-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            <Briefcase className="w-3.5 h-3.5 text-[#141009]" />
                            Referral
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openInquiryModal(p, 'general')}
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
                          title="View Profile"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#F5C542]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Inspiration Trajectories */}
              <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#F5C542]" />
                    Inspirational Alumni Career Pathways
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('career-inspiration')}
                    className="text-xs text-[#F5C542] hover:underline font-semibold cursor-pointer"
                  >
                    View All Trajectories →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(overviewData?.career_journeys || []).map((c: any, idx: number) => (
                    <div key={idx} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <img src={c.avatar} alt={c.alumnus} className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/40" />
                          <div>
                            <h4 className="text-xs font-bold text-[#F4E9CF]">{c.alumnus}</h4>
                            <p className="text-[10px] text-[#A69A7D]">{c.role}</p>
                          </div>
                        </div>
                        <div className="mt-2.5 space-y-1">
                          <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">Career Trajectory:</span>
                          <div className="flex items-center gap-1 flex-wrap text-[10px] text-[#C8BDA6]">
                            {c.trajectory?.map((t: string, tIdx: number) => (
                              <React.Fragment key={tIdx}>
                                <span className="bg-[#18130B] px-1.5 py-0.5 rounded border border-[#F5C542]/15">{t}</span>
                                {tIdx < c.trajectory.length - 1 && <span className="text-[#F5C542]">→</span>}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                        <p className="text-[11px] text-[#A69A7D] mt-2 italic bg-[#16120B] p-2 rounded-xl border border-[#F5C542]/10">
                          "{c.key_advice}"
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('career-inspiration');
                        }}
                        className="w-full py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] transition-colors mt-2"
                      >
                        Explore Blueprint
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
           * B. ALUMNI DASHBOARD OVERVIEW
           * ------------------------------------------------------------- */}
          {role === 'alumni' && (
            <div className="space-y-6">
              {/* Batchmates & Peers Hub */}
              <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#F5C542]" />
                      My Batchmates (Class of 2021)
                    </h3>
                    <p className="text-xs text-[#A69A7D] mt-0.5">
                      320 former classmates actively building careers across engineering and research.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('batches')}
                    className="text-xs text-[#F5C542] hover:underline font-semibold cursor-pointer"
                  >
                    View All Batchmates →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(overviewData?.batchmates || overviewData?.recommended_professionals || []).map((p: any) => (
                    <div key={p.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-start gap-3">
                          <img src={p.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'} alt={p.full_name} className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40" />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{p.full_name}</h4>
                            <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">{p.current_designation}</p>
                            <p className="text-[10px] text-[#F5C542] font-semibold truncate">{p.current_company}</p>
                          </div>
                        </div>
                        <p className="text-[10.5px] text-[#A69A7D] mt-2.5 line-clamp-2 bg-[#16120B] p-2 rounded-xl border border-[#F5C542]/10">
                          {p.location} · {p.department}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#F5C542]/15">
                        <button
                          type="button"
                          onClick={() => openInquiryModal(p, 'general')}
                          className="flex-1 py-1.5 rounded-xl bg-[#F5C542] text-black text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" /> Reconnect
                        </button>
                        <button
                          type="button"
                          onClick={() => openAlumniDetail(p.id)}
                          className="px-2.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF]"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#F5C542]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regional & Professional Chapters */}
              <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#F5C542]" />
                    Regional &amp; Professional Chapters
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('communities')}
                    className="text-xs text-[#F5C542] hover:underline font-semibold cursor-pointer"
                  >
                    View All Communities →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(overviewData?.regional_chapters || []).map((ch: any, idx: number) => (
                    <div key={idx} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#F4E9CF]">{ch.name}</h4>
                        <span className="text-[10px] font-mono text-[#F5C542]">{ch.members} Members</span>
                      </div>
                      <p className="text-[11px] text-[#A69A7D]">Lead: {ch.lead}</p>
                      <button
                        type="button"
                        onClick={() => setActiveTab('communities')}
                        className="w-full py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] transition-colors mt-2 cursor-pointer"
                      >
                        Join Forum
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* -------------------------------------------------------------
           * C. FACULTY DASHBOARD OVERVIEW
           * ------------------------------------------------------------- */}
          {role === 'faculty' && (
            <div className="space-y-6">
              {/* Research Connections & Scholars */}
              <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#F5C542]" />
                      Department Alumni in Global Research Laboratories
                    </h3>
                    <p className="text-xs text-[#A69A7D] mt-0.5">
                      185 department alumni actively publishing at Google DeepMind, Sony AI, and world universities.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('research')}
                    className="text-xs text-[#F5C542] hover:underline font-semibold cursor-pointer"
                  >
                    View All 185 Researchers →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(overviewData?.research_connections || []).map((p: any) => (
                    <div key={p.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-start gap-3">
                          <img src={p.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'} alt={p.full_name} className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40" />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{p.full_name}</h4>
                            <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">{p.current_designation}</p>
                            <p className="text-[10px] text-[#F5C542] font-semibold truncate">{p.current_company}</p>
                          </div>
                        </div>
                        <p className="text-[10.5px] text-[#A69A7D] mt-2.5 line-clamp-2 bg-[#16120B] p-2 rounded-xl border border-[#F5C542]/10">
                          {p.achievements || p.match_reason}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#F5C542]/15">
                        <button
                          type="button"
                          onClick={() => openInquiryModal(p, 'research')}
                          className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                        >
                          <BookOpen className="w-3.5 h-3.5" /> Research MoU
                        </button>
                        <button
                          type="button"
                          onClick={() => openAlumniDetail(p.id)}
                          className="px-2.5 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF]"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#F5C542]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Collaboration Opportunities */}
              <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                    <Handshake className="w-4 h-4 text-[#F5C542]" />
                    Institutional Collaboration &amp; Advisory Proposals
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('collaboration')}
                    className="text-xs text-[#F5C542] hover:underline font-semibold cursor-pointer"
                  >
                    Manage Proposals →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(overviewData?.collaboration_opportunities || []).map((col: any) => (
                    <div key={col.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2.5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30 font-bold">
                            {col.type}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400">{col.status}</span>
                        </div>
                        <h4 className="text-xs font-bold text-[#F4E9CF] mt-2">{col.title}</h4>
                        <p className="text-[11px] text-[#F5C542] font-semibold">{col.partner || col.lead_partner}</p>
                        <p className="text-[11px] text-[#A69A7D] leading-relaxed mt-1">{col.scope || col.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          showToast(`Reviewing institutional proposal: ${col.title}`);
                        }}
                        className="w-full py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] transition-colors cursor-pointer"
                      >
                        Review Proposal Document
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Featured Alumni Spotlight (Common across all roles) */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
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
              {(overviewData?.featured_spotlight || []).map((f: any) => (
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
                      if (role === 'student') openInquiryModal(f, 'mentorship');
                      else if (role === 'faculty') openInquiryModal(f, 'speaker');
                      else openInquiryModal(f, 'general');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#F5C542] text-black text-xs font-bold hover:brightness-110 shrink-0 cursor-pointer shadow-sm"
                  >
                    {role === 'student' ? 'Request Mentorship' : role === 'faculty' ? 'Invite as Speaker' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 4. SUBSECTION: DISCOVER ALUMNI (COMMON FACETED SEARCH)
       * ========================================================================= */}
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
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDept('');
                  setSelectedBatch(undefined);
                  setSelectedCountry('');
                  setSelectedIndustry('');
                  setMentorFilter(undefined);
                  setReferFilter(undefined);
                  fetchAlumni({
                    q: undefined,
                    department: undefined,
                    graduation_year: undefined,
                    country: undefined,
                    industry: undefined,
                    willing_to_mentor: undefined,
                    willing_to_refer: undefined
                  });
                }}
                className={`px-4 py-2.5 rounded-2xl border text-xs font-semibold active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shrink-0 ${
                  searchQuery || selectedDept || selectedBatch || selectedCountry || selectedIndustry || mentorFilter !== undefined || referFilter !== undefined
                    ? 'bg-[#F5C542]/20 border-[#F5C542] text-[#F5C542] hover:bg-[#F5C542]/30 font-bold shadow-[0_0_12px_rgba(245,197,66,0.2)]'
                    : 'bg-black/40 border-[#F5C542]/25 text-[#C8BDA6] hover:text-[#F4E9CF] hover:border-[#F5C542]/50'
                }`}
                title="Clear all active filters and search query"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Filter</span>
              </button>
            </div>

            {/* Filter Pills Grid (Auto-refreshes immediately on change) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 border-t border-[#F5C542]/15 text-xs">
              <select
                value={selectedDept}
                onChange={e => {
                  const val = e.target.value;
                  setSelectedDept(val);
                  fetchAlumni({ department: val || undefined });
                }}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542] cursor-pointer"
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

              <select
                value={selectedBatch || ''}
                onChange={e => {
                  const val = e.target.value ? Number(e.target.value) : undefined;
                  setSelectedBatch(val);
                  fetchAlumni({ graduation_year: val });
                }}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542] cursor-pointer"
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

              <select
                value={selectedCountry}
                onChange={e => {
                  const val = e.target.value;
                  setSelectedCountry(val);
                  fetchAlumni({ country: val || undefined });
                }}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542] cursor-pointer"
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

              <select
                value={selectedIndustry}
                onChange={e => {
                  const val = e.target.value;
                  setSelectedIndustry(val);
                  fetchAlumni({ industry: val || undefined });
                }}
                className="bg-black/50 border border-[#F5C542]/20 rounded-xl px-2.5 py-1.5 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542] cursor-pointer"
              >
                <option value="">All Industries</option>
                <option value="Artificial Intelligence">AI &amp; Robotics</option>
                <option value="Software">Enterprise Software</option>
                <option value="Cloud">Cloud &amp; DevOps</option>
                <option value="Hardware">Semiconductor &amp; VLSI</option>
                <option value="Automotive">Autonomous Vehicles</option>
                <option value="Biotech">Healthcare AI</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  const next = mentorFilter === true ? undefined : true;
                  setMentorFilter(next);
                  fetchAlumni({ willing_to_mentor: next });
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  mentorFilter === true
                    ? 'bg-[#F5C542] text-[#141009] border-[#F5C542]'
                    : 'bg-black/40 text-[#C8BDA6] border-[#F5C542]/20 hover:border-[#F5C542]/50'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                Mentors Only
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = referFilter === true ? undefined : true;
                  setReferFilter(next);
                  fetchAlumni({ willing_to_refer: next });
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  referFilter === true
                    ? 'bg-[#F5C542] text-[#141009] border-[#F5C542]'
                    : 'bg-black/40 text-[#C8BDA6] border-[#F5C542]/20 hover:border-[#F5C542]/50'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                Referrals Only
              </button>
            </div>

            {/* Active Filter Chips with 1-Click Clear */}
            {(selectedDept || selectedBatch || selectedCountry || selectedIndustry || mentorFilter !== undefined || referFilter !== undefined || searchQuery) && (
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F5C542]/15 text-[11px]">
                <span className="text-[10px] uppercase font-mono text-[#A69A7D] mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3 text-[#F5C542]" />
                  Active Filters:
                </span>
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/60 border border-[#F5C542]/30 text-[#F4E9CF]">
                    Keyword: "{searchQuery}"
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        fetchAlumni({ q: undefined });
                      }}
                      className="hover:text-rose-400 cursor-pointer ml-0.5"
                      title="Clear keyword"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedDept && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/60 border border-[#F5C542]/30 text-[#F4E9CF]">
                    Dept: {selectedDept}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDept('');
                        fetchAlumni({ department: undefined });
                      }}
                      className="hover:text-rose-400 cursor-pointer ml-0.5"
                      title="Clear department"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedBatch && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/60 border border-[#F5C542]/30 text-[#F4E9CF]">
                    Batch: {selectedBatch}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBatch(undefined);
                        fetchAlumni({ graduation_year: undefined });
                      }}
                      className="hover:text-rose-400 cursor-pointer ml-0.5"
                      title="Clear batch"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedCountry && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/60 border border-[#F5C542]/30 text-[#F4E9CF]">
                    Country: {selectedCountry}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCountry('');
                        fetchAlumni({ country: undefined });
                      }}
                      className="hover:text-rose-400 cursor-pointer ml-0.5"
                      title="Clear country"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedIndustry && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/60 border border-[#F5C542]/30 text-[#F4E9CF]">
                    Industry: {selectedIndustry}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIndustry('');
                        fetchAlumni({ industry: undefined });
                      }}
                      className="hover:text-rose-400 cursor-pointer ml-0.5"
                      title="Clear industry"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {mentorFilter && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5C542]/15 border border-[#F5C542]/40 text-[#F5C542]">
                    Mentors Only
                    <button
                      type="button"
                      onClick={() => {
                        setMentorFilter(undefined);
                        fetchAlumni({ willing_to_mentor: undefined });
                      }}
                      className="hover:text-rose-400 cursor-pointer ml-0.5"
                      title="Clear mentors filter"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {referFilter && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5C542]/15 border border-[#F5C542]/40 text-[#F5C542]">
                    Referrals Only
                    <button
                      type="button"
                      onClick={() => {
                        setReferFilter(undefined);
                        fetchAlumni({ willing_to_refer: undefined });
                      }}
                      className="hover:text-rose-400 cursor-pointer ml-0.5"
                      title="Clear referrals filter"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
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
                    fetchAlumni({
                      q: undefined,
                      department: undefined,
                      graduation_year: undefined,
                      country: undefined,
                      industry: undefined,
                      willing_to_mentor: undefined,
                      willing_to_refer: undefined
                    });
                  }}
                  className="text-[10px] text-[#A69A7D] hover:text-[#F5C542] underline ml-1 cursor-pointer font-medium"
                >
                  Clear All
                </button>
              </div>
            )}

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

                  {/* Actions (Role-Personalized Buttons) */}
                  <div className={`flex items-center gap-2 ${viewMode === 'grid' ? 'mt-4 pt-3 border-t border-[#F5C542]/15' : 'shrink-0 mt-3 sm:mt-0'}`}>
                    {a.connection_status === 'connected' ? (
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1">
                        <Check className="w-3 h-3" /> Connected
                      </span>
                    ) : a.connection_status === 'pending_sent' ? (
                      <span className="px-3 py-1.5 rounded-xl bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 text-xs font-semibold flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Pending
                      </span>
                    ) : role === 'student' && a.willing_to_mentor ? (
                      <button
                        type="button"
                        onClick={() => openInquiryModal(a, 'mentorship')}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center gap-1 shadow-sm"
                      >
                        <GraduationCap className="w-3 h-3 text-black" /> Mentorship
                      </button>
                    ) : role === 'student' && a.willing_to_refer ? (
                      <button
                        type="button"
                        onClick={() => openInquiryModal(a, 'referral')}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Briefcase className="w-3 h-3 text-[#141009]" /> Referral
                      </button>
                    ) : role === 'faculty' ? (
                      <button
                        type="button"
                        onClick={() => openInquiryModal(a, 'research')}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold hover:brightness-110 transition-all cursor-pointer flex items-center gap-1 shadow-sm"
                      >
                        <BookOpen className="w-3 h-3 text-white" /> Research
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openInquiryModal(a, 'general')}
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

      {/* =========================================================================
       * 5. SUBSECTION: RESEARCH CONNECTIONS (FACULTY & STUDENT)
       * ========================================================================= */}
      {activeTab === 'research' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#F5C542]" />
                  Verified Research Connections &amp; Scholars
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  MSEC alumni conducting advanced scientific and applied computing research in global laboratories.
                </p>
              </div>
              <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/30">
                185 Verified Scholars
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {researchConnections.map((r: any) => (
                <div key={r.id} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <img src={r.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'} alt={r.full_name} className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40" />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{r.full_name}</h4>
                        <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">{r.current_designation}</p>
                        <p className="text-[10px] text-[#F5C542] font-semibold truncate">{r.current_company}</p>
                      </div>
                    </div>

                    <div className="mt-3 p-2.5 rounded-xl bg-[#16120B] border border-[#F5C542]/15 text-xs space-y-1">
                      <span className="text-[10px] font-mono text-[#F5C542] uppercase block">Specialization:</span>
                      <p className="text-[11px] text-[#C8BDA6]">{r.research_specialization}</p>
                    </div>

                    <p className="text-[11px] text-[#A69A7D] mt-2 line-clamp-2">{r.achievements}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-[#F5C542]/15 mt-3">
                    <button
                      type="button"
                      onClick={() => openInquiryModal(r, 'research')}
                      className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Research Collaboration
                    </button>
                    <button
                      type="button"
                      onClick={() => openAlumniDetail(r.id)}
                      className="px-3 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/30 text-xs text-[#F4E9CF]"
                    >
                      Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 6. SUBSECTION: INDUSTRY CONNECTIONS (FACULTY GUEST SPEAKERS & ADVISORY)
       * ========================================================================= */}
      {activeTab === 'industry' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#F5C542]" />
                  Alumni Industry Leadership &amp; Guest Speaker Directory
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Senior engineering directors, CTOs, and founders available for Board of Studies and campus guest lectures.
                </p>
              </div>
              <span className="text-xs font-mono text-[#F5C542] bg-[#F5C542]/10 px-2.5 py-1 rounded-full border border-[#F5C542]/30">
                340 Industry Leaders
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {industryConnections.map((ind: any) => (
                <div key={ind.id} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <img src={ind.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'} alt={ind.full_name} className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40" />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{ind.full_name}</h4>
                        <p className="text-[11px] text-[#A69A7D] truncate mt-0.5">{ind.current_designation}</p>
                        <p className="text-[10px] text-[#F5C542] font-semibold truncate">{ind.current_company}</p>
                      </div>
                    </div>

                    <div className="mt-3 p-2.5 rounded-xl bg-[#16120B] border border-[#F5C542]/15 text-xs space-y-1">
                      <span className="text-[10px] font-mono text-[#F5C542] uppercase block">Suggested Lecture Topic:</span>
                      <p className="text-[11px] text-[#C8BDA6]">{ind.guest_lecture_topics}</p>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {ind.recruiting_interest}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-[#F5C542]/15 mt-3">
                    <button
                      type="button"
                      onClick={() => openInquiryModal(ind, 'speaker')}
                      className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                    >
                      <Briefcase className="w-3.5 h-3.5 text-black" /> Invite as Speaker
                    </button>
                    <button
                      type="button"
                      onClick={() => openAlumniDetail(ind.id)}
                      className="px-3 py-1.5 rounded-xl bg-black/40 border border-[#F5C542]/30 text-xs text-[#F4E9CF]"
                    >
                      Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 7. SUBSECTION: COLLABORATION OPPORTUNITIES (FACULTY & ALUMNI)
       * ========================================================================= */}
      {activeTab === 'collaboration' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-[#F5C542]" />
                  Institutional Collaboration Opportunities &amp; MoUs
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Joint research grants, undergraduate co-op pipelines, and lab equipment sponsorships with alumni partners.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {collaborationOps.map((col: any) => (
                <div key={col.id} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30 font-bold">
                        {col.type}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 font-semibold">{col.status}</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#F4E9CF]">{col.title}</h4>
                    <p className="text-xs text-[#F5C542] font-semibold">{col.lead_partner}</p>
                    <p className="text-xs text-[#C8BDA6] leading-relaxed">{col.description}</p>
                    <div className="p-2 rounded-xl bg-[#16120B] border border-[#F5C542]/15 text-[11px] text-[#A69A7D]">
                      <strong>Target Allocation:</strong> {col.slots}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => showToast(`Initiating proposal coordination for: ${col.title}`)}
                    className="w-full py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black text-xs font-bold hover:brightness-110 cursor-pointer shadow-sm"
                  >
                    Coordinate Proposal
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 8. SUBSECTION: PROFESSIONAL COMMUNITIES (STUDENT & ALUMNI)
       * ========================================================================= */}
      {activeTab === 'communities' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#F5C542]" />
                  Professional &amp; Regional Alumni Communities
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Peer communities organized by technology specializations and global geographic corridors.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {communities.map((c: any) => (
                <div key={c.id} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 font-bold">
                        {c.badge}
                      </span>
                      <span className="text-xs font-mono text-[#A69A7D]">{c.members_count} Verified Members</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#F4E9CF] mt-2">{c.name}</h4>
                    <p className="text-xs text-[#F5C542] mt-0.5">Chapter Lead: {c.lead}</p>
                    <p className="text-xs text-[#C8BDA6] leading-relaxed mt-1.5">{c.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#F5C542]/15 mt-2">
                    <span className="text-xs text-[#A69A7D]">{c.active_discussions} Active Threads</span>
                    <button
                      type="button"
                      onClick={() => showToast(`Joined ${c.name} discussion channel!`)}
                      className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black text-xs font-bold hover:brightness-110 cursor-pointer shadow-sm"
                    >
                      Join Community
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 9. SUBSECTION: CAREER INSPIRATION & TRAJECTORIES (STUDENT ROLE)
       * ========================================================================= */}
      {activeTab === 'career-inspiration' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#F5C542]" />
              Proven Career Blueprints: From MSEC to Global Tech Leadership
            </h3>
            <p className="text-xs text-[#A69A7D]">
              Deconstructed milestone roadmaps illustrating how previous MSEC undergraduates secured global roles.
            </p>

            <div className="space-y-6 pt-2">
              {(careerInspiration?.trajectories || []).map((t: any, idx: number) => (
                <div key={idx} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-4">
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.alumnus} className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40" />
                    <div>
                      <h4 className="text-sm font-bold text-[#F4E9CF]">{t.title}</h4>
                      <p className="text-xs text-[#F5C542] font-semibold">{t.alumnus} · {t.role}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {t.milestones?.map((m: any, mIdx: number) => (
                      <div key={mIdx} className="p-3 rounded-xl bg-[#16120B] border border-[#F5C542]/15 space-y-1">
                        <span className="text-[10px] font-mono text-[#F5C542] uppercase font-bold">{m.phase}</span>
                        <p className="text-xs text-[#C8BDA6] leading-snug">{m.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F5C542]/15">
                    <span className="text-[10.5px] font-mono text-[#A69A7D]">Key Technical Stack:</span>
                    {t.skills_to_master?.map((s: string, sIdx: number) => (
                      <span key={sIdx} className="text-[9.5px] px-2 py-0.5 rounded bg-black/60 border border-[#F5C542]/20 text-[#F4E9CF]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 10. SUBSECTION: ALUMNI ACHIEVEMENTS & PATENTS (FACULTY & ALUMNI)
       * ========================================================================= */}
      {activeTab === 'achievements' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#F5C542]" />
              Verified Publications, Patents &amp; Leadership Milestones
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {achievements.map((a: any) => (
                <div key={a.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                  <div className="flex items-center gap-3">
                    <img src={a.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'} alt={a.alumnus} className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30" />
                    <div>
                      <h4 className="text-xs font-bold text-[#F4E9CF]">{a.alumnus}</h4>
                      <p className="text-[10px] text-[#A69A7D]">{a.designation} · {a.company}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#C8BDA6] bg-[#16120B] p-2.5 rounded-xl border border-[#F5C542]/15">
                    {a.achievement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 11. SUBSECTIONS: BATCH & DEPARTMENT NETWORKS
       * ========================================================================= */}
      {activeTab === 'batches' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#F5C542]" />
              Graduating Batch Cohorts (2018 – 2025)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {batches.map((b: any) => (
                <div key={b.batch} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#F4E9CF]">{b.label}</h4>
                    <span className="text-xs font-mono text-[#F5C542]">{b.count} Alumni</span>
                  </div>
                  <p className="text-xs text-[#C8BDA6]">{b.theme}</p>
                  <p className="text-[10.5px] text-[#A69A7D]">Batch Representative: {b.rep}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBatch(b.batch);
                      setActiveTab('discover');
                      fetchAlumni({ graduation_year: b.batch });
                    }}
                    className="w-full py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] mt-2 cursor-pointer"
                  >
                    Explore Batch Directory
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'department-alumni' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <Building className="w-4 h-4 text-[#F5C542]" />
              Engineering Department Networks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {departments.map((d: any) => (
                <div key={d.code} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#F4E9CF]">{d.name}</h4>
                    <span className="text-xs font-mono text-[#F5C542]">{d.alumni_count} Alumni</span>
                  </div>
                  <p className="text-xs text-[#C8BDA6]">Key Domains: {d.key_domains}</p>
                  <p className="text-[11px] text-[#A69A7D]">Head of Department: {d.head}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDept(d.name);
                      setActiveTab('discover');
                      fetchAlumni({ department: d.name });
                    }}
                    className="w-full py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] mt-2 cursor-pointer"
                  >
                    View Department Graduates
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 12. SUBSECTIONS: CONNECTIONS, REQUESTS & FOLLOWING
       * ========================================================================= */}
      {activeTab === 'connections' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#F5C542]" />
              My Accepted Connections ({myConnections.length})
            </h3>
            {myConnections.length === 0 ? (
              <p className="text-xs text-[#A69A7D]">No active connections yet. Explore Discover Alumni to connect!</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {myConnections.map(c => (
                  <div key={c.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={c.other_user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'} alt={c.other_user?.full_name} className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30" />
                      <div>
                        <h4 className="text-xs font-bold text-[#F4E9CF]">{c.other_user?.full_name}</h4>
                        <p className="text-[10px] text-[#A69A7D]">{c.other_user?.department}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openAlumniDetail(c.other_user?.id)}
                      className="px-3 py-1 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF]"
                    >
                      Profile
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F5C542]" />
              Received Connection Invitations ({connectionRequests.received?.length || 0})
            </h3>
            {(connectionRequests.received || []).length === 0 ? (
              <p className="text-xs text-[#A69A7D]">No pending connection requests.</p>
            ) : (
              <div className="space-y-3">
                {connectionRequests.received.map(req => (
                  <div key={req.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img src={req.requester?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'} alt={req.requester?.full_name} className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30" />
                      <div>
                        <h4 className="text-xs font-bold text-[#F4E9CF]">{req.requester?.full_name}</h4>
                        <p className="text-[10px] text-[#A69A7D]">{req.requester?.department}</p>
                        {req.note && <p className="text-xs text-[#C8BDA6] mt-1 bg-[#16120B] p-2 rounded-xl">"{req.note}"</p>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleRespond(req.id, 'accept')}
                        className="px-4 py-1.5 rounded-xl bg-[#F5C542] text-black text-xs font-bold hover:brightness-110"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRespond(req.id, 'reject')}
                        className="px-4 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#C8BDA6]"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
       * 13. SUBSECTION: PROFESSIONAL ACTIVITIES (ALUMNI & FACULTY)
       * ========================================================================= */}
      {activeTab === 'activities' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#F5C542]" />
                  Alumni Professional Milestone Feed
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Verified updates: career milestones, promotions, research publications, and institutional contributions.
                </p>
              </div>
              {(role === 'alumni' || role === 'faculty') && (
                <button
                  type="button"
                  onClick={() => setIsPostModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black text-xs font-bold hover:brightness-110 flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  Share Milestone
                </button>
              )}
            </div>

            <div className="space-y-4 pt-2">
              {activities.map(act => (
                <div key={act.id} className="p-5 rounded-2xl bg-black/40 border border-[#F5C542]/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={act.author?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'} alt={act.author?.full_name} className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30" />
                      <div>
                        <h4 className="text-xs font-bold text-[#F4E9CF]">{act.author?.full_name}</h4>
                        <p className="text-[10px] text-[#A69A7D]">{act.author?.headline || act.author?.department}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                      {act.activity_type}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#F4E9CF]">{act.title}</h4>
                    <p className="text-xs text-[#C8BDA6] leading-relaxed mt-1">{act.content}</p>
                  </div>

                  <div className="flex items-center gap-4 pt-2 border-t border-[#F5C542]/15 text-xs text-[#A69A7D]">
                    <button
                      type="button"
                      onClick={() => {
                        api.likeAlumniActivity(act.id).then(() => fetchActivities()).catch(() => {});
                      }}
                      className="flex items-center gap-1 text-[#F5C542] hover:underline cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" /> {act.likes_count || 0} Likes
                    </button>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" /> {act.comments_count || 0} Comments
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 14. SUBSECTION: MY NETWORK PROFILE (ROLE-AWARE EDIT EXPERIENCE)
       * ========================================================================= */}
      {activeTab === 'my-profile' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-5 max-w-3xl mx-auto">
            <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt={user?.full_name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#F5C542]/50"
                />
                <div>
                  <h3 className="text-base font-serif font-bold text-[#F4E9CF]">{user?.full_name}</h3>
                  <p className="text-xs text-[#A69A7D]">{user?.department} · {user?.role?.toUpperCase()} PROFILE</p>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.2 rounded border border-emerald-500/30 inline-block mt-1">
                    Verified Institutional Identity
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[#A69A7D] font-semibold">Professional Headline</label>
                <input
                  type="text"
                  value={editHeadline}
                  onChange={e => setEditHeadline(e.target.value)}
                  placeholder="e.g. Final Year CSE • Autonomous Robotics Researcher"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#A69A7D] font-semibold">About / Professional Bio</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={e => setEditBio(e.target.value)}
                  placeholder="Summarize your background, interests, and aspirations..."
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl p-3 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[#A69A7D] font-semibold">Current Organization / Lab</label>
                  <input
                    type="text"
                    value={editCompany}
                    onChange={e => setEditCompany(e.target.value)}
                    placeholder="e.g. Sony AI / MSEC Robotics Lab"
                    className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[#A69A7D] font-semibold">Designation / Focus</label>
                  <input
                    type="text"
                    value={editRole}
                    onChange={e => setEditRole(e.target.value)}
                    placeholder="e.g. Undergraduate Researcher / Lead Engineer"
                    className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[#A69A7D] font-semibold">Key Skills (Comma separated)</label>
                <input
                  type="text"
                  value={editSkills}
                  onChange={e => setEditSkills(e.target.value)}
                  placeholder="e.g. Python, ROS 2, PyTorch, System Design, FastAPI"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF]"
                />
              </div>

              {role === 'alumni' && (
                <div className="pt-2 space-y-2 border-t border-[#F5C542]/15">
                  <label className="flex items-center gap-2 cursor-pointer text-[#F4E9CF]">
                    <input
                      type="checkbox"
                      checked={editWillingMentor}
                      onChange={e => setEditWillingMentor(e.target.checked)}
                      className="rounded border-[#F5C542]/40 text-[#F5C542]"
                    />
                    <span>Open to mentoring MSEC students and junior alumni</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-[#F4E9CF]">
                    <input
                      type="checkbox"
                      checked={editWillingRefer}
                      onChange={e => setEditWillingRefer(e.target.checked)}
                      className="rounded border-[#F5C542]/40 text-[#F5C542]"
                    />
                    <span>Open to providing employee job referrals at my organization</span>
                  </label>
                </div>
              )}

              <div className="pt-4 border-t border-[#F5C542]/15 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  disabled={isSavingProfile}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black text-xs font-bold hover:brightness-110 cursor-pointer disabled:opacity-50"
                >
                  {isSavingProfile ? 'Saving...' : 'Save Profile Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 15. SUBSECTION: ROLE-BASED AGENTIC AI DISCOVERY ORCHESTRATOR
       * ========================================================================= */}
      {activeTab === 'ai-discovery' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/35 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#F5C542]" />
                  {role === 'student'
                    ? 'Alumni Career Discovery Agent'
                    : role === 'faculty'
                    ? 'Department Alumni Intelligence Agent'
                    : 'Professional Network Discovery Agent'}
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Natural-language Agentic AI parsing verified MSEC database records with semantic factor scoring.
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
                  placeholder={
                    role === 'student'
                      ? "e.g. Find CSE alumni at Sony AI Tokyo open to student mock interviews and referrals."
                      : role === 'faculty'
                      ? "e.g. Find department alumni in research labs specializing in machine learning and robotics."
                      : "e.g. Find MSEC alumni founders building autonomous robotics in San Francisco."
                  }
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

              {/* Role-Specific Benchmark Prompts */}
              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <span className="text-[10.5px] font-mono text-[#A69A7D] self-center">Role Copilot Queries:</span>
                {(role === 'student' ? [
                  "Find verified CSE alumni in Sony AI Tokyo open to student mentorship",
                  "Seniors willing to refer students for Software Engineer roles in Bengaluru",
                  "Alumni who pursued MS in Computer Science in USA or Germany",
                  "MSEC founders building autonomous robotics and AI startups"
                ] : role === 'faculty' ? [
                  "Find alumni researchers at Google DeepMind with published IEEE papers",
                  "Industry leaders available for Department Board of Studies and curriculum review",
                  "Alumni engineering directors who can deliver guest lectures on cloud scale",
                  "Founders open to sponsoring student hardware grants and MoUs"
                ] : [
                  "Find classmates from Batch of 2021 working in software in Tokyo",
                  "Alumni in Silicon Valley building autonomous mobility and robotics",
                  "Connect with MSEC graduates in London FinTech and machine learning",
                  "Find founders in Chennai and Bangalore looking for engineering co-founders"
                ]).map((preset, idx) => (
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
                    {aiResults.agent_name}: <strong className="text-[#F4E9CF]">{aiResults.total_matched} verified matches found</strong>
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
                          onClick={() => {
                            if (role === 'student') openInquiryModal(r, 'mentorship');
                            else if (role === 'faculty') openInquiryModal(r, 'research');
                            else openInquiryModal(r, 'general');
                          }}
                          className="flex-1 py-1.5 rounded-xl bg-[#F5C542] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          {role === 'student' ? 'Mentorship' : role === 'faculty' ? 'Collaborate' : 'Connect'}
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

      {/* =========================================================================
       * 16. MODAL: DETAILED PROFESSIONAL ALUMNI PROFILE DRAWER
       * ========================================================================= */}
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
                        <ShieldCheck className="w-3 h-3" /> Verified MSEC Graduate
                      </span>
                    </div>
                    <p className="text-xs text-[#F5C542] font-semibold mt-0.5">
                      {alumniDetail.current_designation} at {alumniDetail.current_company}
                    </p>
                    <p className="text-[11px] text-[#A69A7D] mt-0.5">
                      Class of {alumniDetail.graduation_year} · {alumniDetail.degree} ({alumniDetail.department})
                    </p>
                    <p className="text-[11px] text-[#A69A7D]">
                      {alumniDetail.location_city}, {alumniDetail.location_country} · {alumniDetail.experience_years} Years Experience
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">Verified Skills &amp; Domain Expertise</span>
                  <div className="flex flex-wrap gap-1.5">
                    {alumniDetail.skills?.map((s: string, idx: number) => (
                      <span key={idx} className="text-xs px-2.5 py-1 rounded-xl bg-black/50 border border-[#F5C542]/20 text-[#F4E9CF]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {alumniDetail.achievements && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-[#A69A7D] font-bold">Notable Milestones</span>
                    <p className="text-xs text-[#C8BDA6] bg-black/40 p-3 rounded-2xl border border-[#F5C542]/15">
                      {alumniDetail.achievements}
                    </p>
                  </div>
                )}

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
                          const target = alumniDetail;
                          setSelectedAlumniId(null);
                          if (role === 'student') openInquiryModal(target, 'mentorship');
                          else if (role === 'faculty') openInquiryModal(target, 'research');
                          else openInquiryModal(target, 'general');
                        }}
                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Send Request
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
       * 17. MODAL: ROLE-TAILORED INQUIRY & CONNECTION DIALOG
       * ========================================================================= */}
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
                  ) : requestType === 'research' ? (
                    <BookOpen className="w-5 h-5 text-[#F5C542]" />
                  ) : requestType === 'speaker' ? (
                    <Building className="w-5 h-5 text-[#F5C542]" />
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
                      : requestType === 'research'
                      ? 'Propose Joint Academic Research Collaboration'
                      : requestType === 'speaker'
                      ? 'Invite as Department Industry Guest Speaker'
                      : 'Connect with MSEC Alumnus'}
                  </h3>
                  <p className="text-[10px] text-[#A69A7D]">
                    Meenakshi Sundararajan Engineering College · Global Alumni Network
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

            {/* Target Micro Card */}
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
                    <span className="text-[9.5px] font-mono px-2 py-0.2 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Open to Mentor
                    </span>
                  )}
                  {connectTarget.willing_to_refer && (
                    <span className="text-[9.5px] font-mono px-2 py-0.2 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                      Offers Referral
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Personalized Note */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs text-[#A69A7D]">
                <span>Personalized Outreach Note</span>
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
                    <span>Transmit Request</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
       * 18. MODAL: POST PROFESSIONAL ACTIVITY (ALUMNI & FACULTY PERMITTED)
       * ========================================================================= */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#1C160E] border border-[#F5C542]/40 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-3">
              <h3 className="text-sm font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#F5C542]" />
                Share Professional Milestone
              </h3>
              <button
                type="button"
                onClick={() => setIsPostModalOpen(false)}
                className="text-[#A69A7D] hover:text-[#F4E9CF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Milestone Type</label>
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
                  <option value="Institutional Contribution">Institutional Contribution (MSEC)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Headline Title</label>
                <input
                  type="text"
                  value={newPostTitle}
                  onChange={e => setNewPostTitle(e.target.value)}
                  placeholder="e.g. Published research on sensory fusion at IEEE ICRA"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Milestone Narrative &amp; Details</label>
                <textarea
                  rows={4}
                  value={newPostContent}
                  onChange={e => setNewPostContent(e.target.value)}
                  placeholder="Share the technical details, lessons learned, and institutional credits..."
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl p-3 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542] leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#A69A7D]">Tags (Comma separated)</label>
                <input
                  type="text"
                  value={newPostTags}
                  onChange={e => setNewPostTags(e.target.value)}
                  placeholder="e.g. SonyAI, Robotics, Mentorship"
                  className="w-full bg-black/50 border border-[#F5C542]/25 rounded-xl px-3 py-2 text-xs text-[#F4E9CF]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#F5C542]/15">
              <button
                type="button"
                onClick={() => setIsPostModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-black/40 border border-[#F5C542]/20 text-xs text-[#C8BDA6]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (!newPostTitle.trim() || !newPostContent.trim()) {
                    showToast('Title and content are required');
                    return;
                  }
                  try {
                    await api.createAlumniActivity({
                      activity_type: newPostType,
                      title: newPostTitle,
                      content: newPostContent,
                      tags: newPostTags
                    });
                    showToast('Milestone published to global alumni network!');
                    setIsPostModalOpen(false);
                    setNewPostTitle('');
                    setNewPostContent('');
                    fetchActivities();
                  } catch (err) {
                    showToast('Failed to publish milestone');
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D9AA35] text-black text-xs font-bold hover:brightness-110 cursor-pointer shadow-sm"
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
