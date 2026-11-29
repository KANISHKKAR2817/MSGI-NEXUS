import React, { useState, useEffect, useRef } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomDropdown } from '../components/common/CustomDropdown';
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
  ChevronDown,
  ChevronUp,
  Copy,
  Brain,
  Terminal,
  Zap,
  Bot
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

  const [activeTab, setActiveTab] = useState<NetworkTab>('discover');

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
  const [connectionSubTab, setConnectionSubTab] = useState<'accepted' | 'received' | 'sent'>('accepted');
  const [followingData, setFollowingData] = useState<{ following: any[]; followers: any[] }>({ following: [], followers: [] });
  const [followingSubTab, setFollowingSubTab] = useState<'following' | 'followers'>('following');

  // Datasets for role subsections
  const [batches, setBatches] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [featuredData, setFeaturedData] = useState<any[]>([]);
  const [communities, setCommunities] = useState<any[]>([]);
  const [researchConnections, setResearchConnections] = useState<any[]>([]);
  const [industryConnections, setIndustryConnections] = useState<any[]>([]);
  const [collaborationOps, setCollaborationOps] = useState<any[]>([]);
  const [careerInspiration, setCareerInspiration] = useState<any>(null);
  const [inspirationFilter, setInspirationFilter] = useState('All');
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

  // AI Discovery Agent Conversational State
  interface AIChatMessage {
    id: string;
    sender: 'user' | 'agent';
    timestamp: string;
    text: string;
    results?: any[];
    total_matched?: number;
    outreach_template?: string;
    synthesis_report?: string;
    suggested_followups?: string[];
  }

  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResults, setAiResults] = useState<any>(null);
  const [selectedAiModel, setSelectedAiModel] = useState<'gemini-1.5-pro' | 'claude-3.5-sonnet' | 'gpt-4o'>('gemini-1.5-pro');
  const [showThinking, setShowThinking] = useState(true);
  const [aiChatMessages, setAiChatMessages] = useState<AIChatMessage[]>([]);
  const chatMessagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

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
    api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
  }, [role]);

  // Automatic Refresh: Watch search query and filters with debounced execution
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      fetchAlumni();
      api.getMyConnections().then(res => setMyConnections(res.items || [])).catch(() => {});
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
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
      api.getConnectionRequests().then(setConnectionRequests).catch(() => {});
    } else if (activeTab === 'following') {
      api.getFollowingList().then(setFollowingData).catch(() => {});
    } else if (activeTab === 'featured') {
      api.getFeaturedAlumni().then(setFeaturedData).catch(() => {});
    } else if (activeTab === 'activities') {
      fetchActivities();
    } else if (activeTab === 'my-profile') {
      fetchMyProfile();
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
      if (data && data.full_name) {
        setAlumniDetail(data);
      } else {
        throw new Error('Incomplete data');
      }
    } catch (err) {
      console.warn('Alumni detail API fallback:', err);
      const matched = alumniList.find((a: any) => a.id === id || a.user_id === id);
      const fallback = matched || {
        id: id || '0aa891c1-4420-467b-befc-1d3af8e160d5',
        user_id: '39e590fa-9153-4c3f-82d3-85c045610d38',
        full_name: role === 'student' ? 'Kenji Sato' : role === 'faculty' ? 'Dr. Maya Lin' : 'Akira Tanaka',
        current_company: role === 'student' ? 'Sony AI' : role === 'faculty' ? 'Google DeepMind' : 'DroneFlow Inc.',
        current_designation: role === 'student' ? 'Senior AI Research Engineer' : role === 'faculty' ? 'Staff Research Scientist' : 'Founder & CEO',
        department: role === 'student' ? 'Information Technology' : role === 'faculty' ? 'School of AI' : 'Mechanical & Robotics',
        graduation_year: role === 'student' ? 2021 : role === 'faculty' ? 2018 : 2019,
        degree: 'B.Tech in Information Technology',
        location_city: role === 'student' ? 'Tokyo' : role === 'faculty' ? 'London' : 'San Francisco',
        location_country: role === 'student' ? 'Japan' : role === 'faculty' ? 'United Kingdom' : 'United States',
        experience_years: 5,
        skills: ['Python', 'PyTorch', 'Computer Vision', 'LangGraph', 'Distributed Training', 'ROS2'],
        achievements: 'Co-authored Sony Sensory Agent framework, 2024 Innovator of the Year Award',
        avatar_url: role === 'student'
          ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300'
          : role === 'faculty'
          ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300'
          : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300',
        connection_status: 'none',
        is_following: false
      };
      setAlumniDetail(fallback);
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

  // Initial Welcome Message Generator for Conversational AI Copilot
  const getInitialAgentMessage = (): AIChatMessage => ({
    id: 'welcome',
    sender: 'agent',
    timestamp: 'Just now',
    text: role === 'student'
      ? `Hello ${user?.full_name?.split(' ')[0] || 'Aryan'}! 👋 I'm your MSEC Career & Alumni Copilot.\n\nI can help you connect with verified seniors across 14,250+ alumni records at Sony AI Tokyo, Google, Amazon, Microsoft, and leading tech corridors. Ask me about senior referrals, mock technical screens, or placement guidance!`
      : role === 'faculty'
      ? `Welcome, ${user?.full_name || 'Professor'}! I'm your Academic Alumni Intelligence Copilot. I can identify department alumni leading research labs, published scientists, and industry leaders for guest lectures and institutional MoUs.`
      : `Welcome back, ${user?.full_name || 'Alumnus'}! I'm your Alumni Network Copilot. Reconnect with classmates, explore peer collaborations in your city, or find fellow founders.`,
    suggested_followups: role === 'student' ? [
      "Seniors willing to refer students for Software Engineer roles in Bengaluru",
      "Find verified CSE alumni in Sony AI Tokyo open to student mentorship",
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
    ]
  });

  // Handle Conversational AI Career Copilot Chat
  const handleRunAIChat = async (queryText?: string) => {
    const q = (queryText || aiQuery).trim();
    if (!q || aiLoading) return;

    const userMsg: AIChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: q
    };

    setAiChatMessages(prev => [...prev, userMsg]);
    setAiQuery('');
    setAiLoading(true);

    try {
      const res = await api.runAIAlumniDiscovery(q, selectedAiModel);
      setAiResults(res);
      const agentMsg: AIChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: res.conversational_response || `I identified ${res.total_matched || res.results?.length || 0} verified senior matches for "${q}":`,
        results: res.results || [],
        total_matched: res.total_matched,
        outreach_template: res.outreach_template,
        synthesis_report: res.synthesis_report,
        suggested_followups: res.suggested_followups || []
      };
      setAiChatMessages(prev => [...prev, agentMsg]);
    } catch (err) {
      const errorMsg: AIChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: "I encountered an issue connecting to the alumni graph. Please try again in a moment."
      };
      setAiChatMessages(prev => [...prev, errorMsg]);
      showToast('AI query failed');
    } finally {
      setAiLoading(false);
    }
  };

  const handleResetChat = () => {
    setAiChatMessages([getInitialAgentMessage()]);
    setAiQuery('');
  };

  // Seed initial welcome message
  useEffect(() => {
    if (aiChatMessages.length === 0) {
      setAiChatMessages([getInitialAgentMessage()]);
    }
  }, [role, user]);

  // Dedicated inner container scroll to bottom (prevents whole-page jumping)
  const scrollChatToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior
      });
    }
  };

  const handleChatScroll = () => {
    if (!chatContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    const isScrolledUp = scrollHeight - scrollTop - clientHeight > 140;
    setShowScrollBottom(isScrolledUp);
  };

  // Smoothly scroll chat container on new message or status change
  useEffect(() => {
    if (activeTab === 'ai-discovery') {
      const timer = setTimeout(() => {
        scrollChatToBottom('smooth');
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [aiChatMessages, aiLoading]);

  // Backward compatibility alias
  const handleRunAIDiscovery = (presetPrompt?: string) => handleRunAIChat(presetPrompt);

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
  // ROLE-BASED NAVIGATION CONFIGURATION
  // =========================================================================
  const getRoleTabs = () => {
    const pendingReqCount = connectionRequests.received?.length || overviewData?.kpis?.pending_requests || 0;
    const connectionsBadge = pendingReqCount > 0 ? pendingReqCount : (myConnections.length || overviewData?.kpis?.my_connections);

    if (role === 'student') {
      return [
        { id: 'discover', label: 'Discover Alumni', icon: Search },
        { id: 'connections', label: 'My Connections', icon: UserCheck, badge: connectionsBadge, badgeHighlight: pendingReqCount > 0 },
        { id: 'mentorship', label: 'Mentorship Discovery', icon: Sparkles },
        { id: 'career-inspiration', label: 'Career Inspiration', icon: Compass },
        { id: 'ai-discovery', label: 'AI Career Agent', icon: Bot, isAi: true }
      ];
    } else if (role === 'faculty') {
      return [
        { id: 'discover', label: 'Discover Alumni', icon: Search },
        { id: 'research', label: 'Research Connections', icon: BookOpen },
        { id: 'achievements', label: 'Alumni Achievements', icon: Award },
        { id: 'industry', label: 'Industry Connections', icon: Briefcase },
        { id: 'collaboration', label: 'Collaboration Hub', icon: Handshake },
        { id: 'activities', label: 'Alumni Activities', icon: Flame },
        { id: 'connections', label: 'My Connections', icon: UserCheck, badge: connectionsBadge, badgeHighlight: pendingReqCount > 0 },
        { id: 'my-profile', label: 'My Faculty Profile', icon: ShieldCheck },
        { id: 'ai-discovery', label: 'Academic AI Agent', icon: Bot, isAi: true }
      ];
    } else {
      // Alumni
      return [
        { id: 'discover', label: 'Discover Alumni', icon: Search },
        { id: 'connections', label: 'My Connections', icon: UserCheck, badge: connectionsBadge, badgeHighlight: pendingReqCount > 0 },
        { id: 'following', label: 'Following & Followers', icon: Heart },
        { id: 'activities', label: 'Alumni Activities', icon: Flame },
        { id: 'featured', label: 'Featured Alumni', icon: Star },
        { id: 'my-profile', label: 'My Alumni Profile', icon: ShieldCheck },
        { id: 'ai-discovery', label: 'Network AI Agent', icon: Bot, isAi: true }
      ];
    }
  };

  const roleTabs = getRoleTabs();

  return (
    <div className={`space-y-6 max-w-[1600px] mx-auto ${activeTab === 'ai-discovery' ? 'pb-0' : 'pb-2'}`}>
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

          {/* Right Column: Featured Alumni Mentor Spotlight Card */}
          <div className="shrink-0 p-4 rounded-2xl bg-gradient-to-b from-[#21180D] to-[#140F08] border border-[#F5C542]/35 shadow-2xl backdrop-blur-xl flex flex-col justify-between gap-3 min-w-[280px] sm:min-w-[310px] lg:max-w-[330px] relative overflow-hidden group">
            {/* Ambient Corner Glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#F5C542]/10 rounded-full blur-2xl pointer-events-none" />

            {/* Top Bar Header */}
            <div className="flex items-center justify-between border-b border-[#F5C542]/15 pb-2 text-[10px] font-mono">
              <span className="flex items-center gap-1.5 text-[#F5C542] font-bold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 text-[#F5C542] fill-[#F5C542]" />
                {role === 'student'
                  ? 'Featured Senior Mentor'
                  : role === 'faculty'
                  ? 'Distinguished Alumnus'
                  : 'Venture Founder Spotlight'}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                {role === 'student' ? 'Tokyo Corridor' : role === 'faculty' ? 'DeepMind Lab' : 'Series-A Founder'}
              </span>
            </div>

            {/* Profile Info */}
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <img
                  src={
                    role === 'student'
                      ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300'
                      : role === 'faculty'
                      ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300'
                      : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300'
                  }
                  alt={role === 'student' ? 'Kenji Sato' : role === 'faculty' ? 'Dr. Maya Lin' : 'Akira Tanaka'}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-[#F5C542]/50 shadow-md"
                />
                <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#18130B]" title="Available for Guidance" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[#F4E9CF] truncate flex items-center gap-1.5">
                  <span>{role === 'student' ? 'Kenji Sato' : role === 'faculty' ? 'Dr. Maya Lin' : 'Akira Tanaka'}</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </h4>
                <p className="text-[11px] text-[#A69A7D] truncate">
                  {role === 'student' ? 'Senior AI Research Engineer' : role === 'faculty' ? 'Staff Research Scientist' : 'Founder & CEO'}
                </p>
                <p className="text-[10.5px] text-[#F5C542] font-semibold truncate">
                  {role === 'student' ? 'Sony AI, Tokyo' : role === 'faculty' ? 'Google DeepMind, London' : 'DroneFlow, San Francisco'} · Class of {role === 'student' ? '2021' : role === 'faculty' ? '2018' : '2019'}
                </p>
              </div>
            </div>

            {/* Highlight Bio Quote */}
            <p className="text-[11px] text-[#C8BDA6] bg-[#140E08] p-2.5 rounded-xl border border-[#F5C542]/15 leading-relaxed italic line-clamp-2">
              {role === 'student'
                ? '"Spearheading autonomous perception at Sony AI Tokyo. Actively mentoring MSEC students for technical placement screens."'
                : role === 'faculty'
                ? '"Published breakthrough RL research at NeurIPS. Welcoming collaborative academic papers and department MoUs."'
                : '"Built autonomous drone logistics following YC. Actively hiring MSEC computer science & robotics engineers."'}
            </p>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const targetCandidate = {
                    id: role === 'student' ? '0aa891c1-4420-467b-befc-1d3af8e160d5' : role === 'faculty' ? '73cf0ddd-9755-4ca0-95cc-6db21e2aebaa' : '38f5d0ad-1187-4dfe-a0d8-e10045be7f31',
                    full_name: role === 'student' ? 'Kenji Sato' : role === 'faculty' ? 'Dr. Maya Lin' : 'Akira Tanaka',
                    current_company: role === 'student' ? 'Sony AI' : role === 'faculty' ? 'Google DeepMind' : 'DroneFlow Inc.',
                    current_designation: role === 'student' ? 'Senior AI Research Engineer' : role === 'faculty' ? 'Staff Research Scientist' : 'Founder & CEO',
                    department: role === 'student' ? 'Information Technology' : role === 'faculty' ? 'School of AI' : 'Mechanical & Robotics',
                    avatar_url: role === 'student'
                      ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300'
                      : role === 'faculty'
                      ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300'
                      : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300'
                  };
                  openInquiryModal(targetCandidate, role === 'student' ? 'mentorship' : role === 'faculty' ? 'research' : 'general');
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(245,197,66,0.25)]"
              >
                <UserPlus className="w-3.5 h-3.5 text-[#141009]" />
                <span>{role === 'student' ? 'Request Mentorship' : role === 'faculty' ? 'Collaborate' : 'Connect'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const targetId = role === 'student' ? '0aa891c1-4420-467b-befc-1d3af8e160d5' : role === 'faculty' ? '73cf0ddd-9755-4ca0-95cc-6db21e2aebaa' : '38f5d0ad-1187-4dfe-a0d8-e10045be7f31';
                  openAlumniDetail(targetId);
                }}
                className="px-3.5 py-2 rounded-xl bg-black/40 hover:bg-[#261E13] border border-[#F5C542]/25 hover:border-[#F5C542]/50 text-xs text-[#C8BDA6] hover:text-[#F4E9CF] transition-colors cursor-pointer"
              >
                Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
       * 2. ROLE-BASED DEDICATED SUBSECTIONS NAVIGATION BAR
       * ========================================================================= */}
      <div className="rounded-2xl p-1.5 bg-[#17120A]/90 border border-[#F5C542]/25 shadow-xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-1.5">
          {roleTabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isAi = tab.isAi;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as NetworkTab)}
                className={`flex-1 min-w-[140px] sm:min-w-[160px] py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer select-none ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] font-bold shadow-[0_0_16px_rgba(245,197,66,0.3)] scale-[1.01]'
                    : isAi
                    ? 'bg-[#22180D] text-[#F5C542] border border-[#F5C542]/35 hover:border-[#F5C542] hover:bg-[#2C1E10]'
                    : 'bg-black/35 text-[#C8BDA6] border border-transparent hover:border-[#F5C542]/20 hover:bg-black/60 hover:text-[#F4E9CF]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#141009]' : isAi ? 'text-[#F5C542]' : 'text-[#D4A333]'}`} />
                <span className="truncate">{tab.label}</span>

                {/* Badge for Pending Requests */}
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none shrink-0 ${
                    tab.badgeHighlight
                      ? 'bg-rose-500 text-white font-bold'
                      : isActive
                      ? 'bg-black/25 text-[#141009] font-bold'
                      : 'bg-[#F5C542]/20 text-[#F5C542]'
                  }`}>
                    {tab.badge}
                  </span>
                )}

                {/* Subtle AI indicator dot */}
                {isAi && (
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isActive ? 'bg-[#141009] animate-pulse' : 'bg-emerald-400 animate-pulse'
                  }`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
       * 1. SUBSECTION: DISCOVER ALUMNI (COMMON FACETED SEARCH)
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

            {/* Filter Pills Grid with Custom Luxury Dropdowns */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#F5C542]/15 text-xs">
              <CustomDropdown
                value={selectedDept}
                onChange={(val) => {
                  setSelectedDept(val);
                  fetchAlumni({ department: val || undefined });
                }}
                label="Department"
                menuWidth="w-56"
                options={[
                  { value: '', label: 'All Departments' },
                  { value: 'Computer Science', label: 'Computer Science' },
                  { value: 'Information Technology', label: 'Information Technology' },
                  { value: 'Artificial Intelligence', label: 'AI & Data Science' },
                  { value: 'Electronics', label: 'ECE' },
                  { value: 'Electrical', label: 'EEE' },
                  { value: 'Mechanical', label: 'Mechanical' },
                  { value: 'Civil', label: 'Civil' }
                ]}
              />

              <CustomDropdown
                value={selectedBatch ? String(selectedBatch) : ''}
                onChange={(val) => {
                  const numVal = val ? Number(val) : undefined;
                  setSelectedBatch(numVal);
                  fetchAlumni({ graduation_year: numVal });
                }}
                label="Batch"
                menuWidth="w-48"
                options={[
                  { value: '', label: 'All Batches' },
                  { value: '2025', label: 'Class of 2025' },
                  { value: '2024', label: 'Class of 2024' },
                  { value: '2023', label: 'Class of 2023' },
                  { value: '2022', label: 'Class of 2022' },
                  { value: '2021', label: 'Class of 2021' },
                  { value: '2020', label: 'Class of 2020' },
                  { value: '2019', label: 'Class of 2019' },
                  { value: '2018', label: 'Class of 2018' }
                ]}
              />

              <CustomDropdown
                value={selectedCountry}
                onChange={(val) => {
                  setSelectedCountry(val);
                  fetchAlumni({ country: val || undefined });
                }}
                label="Country"
                menuWidth="w-48"
                options={[
                  { value: '', label: 'All Countries' },
                  { value: 'India', label: 'India' },
                  { value: 'Japan', label: 'Japan' },
                  { value: 'United States', label: 'United States' },
                  { value: 'United Kingdom', label: 'United Kingdom' },
                  { value: 'Germany', label: 'Germany' },
                  { value: 'Singapore', label: 'Singapore' },
                  { value: 'Canada', label: 'Canada' }
                ]}
              />

              <CustomDropdown
                value={selectedIndustry}
                onChange={(val) => {
                  setSelectedIndustry(val);
                  fetchAlumni({ industry: val || undefined });
                }}
                label="Industry"
                menuWidth="w-56"
                options={[
                  { value: '', label: 'All Industries' },
                  { value: 'Artificial Intelligence', label: 'AI & Robotics' },
                  { value: 'Software', label: 'Enterprise Software' },
                  { value: 'Cloud', label: 'Cloud & DevOps' },
                  { value: 'Hardware', label: 'Semiconductor & VLSI' },
                  { value: 'Automotive', label: 'Autonomous Vehicles' },
                  { value: 'Biotech', label: 'Healthcare AI' }
                ]}
              />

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
       * 4. SUBSECTION: MENTORSHIP DISCOVERY (STUDENT EXCLUSIVE)
       * ========================================================================= */}
      {activeTab === 'mentorship' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Header Card */}
          <div className="rounded-3xl p-6 bg-[#1A140C]/95 border border-[#F5C542]/30 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F5C542]/15 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F5C542] to-[#D9A028] flex items-center justify-center text-[#141009] shadow-[0_0_15px_rgba(245,197,66,0.25)] shrink-0">
                  <Sparkles className="w-5 h-5 text-[#141009]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                    Verified Senior Mentorship Desk
                  </h3>
                  <p className="text-xs text-[#A69A7D] mt-0.5">
                    Connect directly with verified MSEC seniors open to 1-on-1 mentorship, resume reviews, and mock technical screens.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  142 Active Mentors
                </span>
              </div>
            </div>

            {/* Quick Mentorship Corridor Filters */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[10px] font-mono uppercase text-[#A69A7D] mr-1">Focus Area:</span>
              {[
                { label: 'All Open Mentors', override: { willing_to_mentor: true, willing_to_refer: undefined, country: undefined, department: undefined } },
                { label: '★ With Referral Gateways', override: { willing_to_mentor: true, willing_to_refer: true, country: undefined, department: undefined } },
                { label: 'Tokyo Corridor (Sony AI / Rakuten)', override: { willing_to_mentor: true, country: 'Japan', department: undefined } },
                { label: 'Bengaluru Tech Corridor', override: { willing_to_mentor: true, country: 'India', department: undefined } },
                { label: 'CSE Department Seniors', override: { willing_to_mentor: true, department: 'Computer Science', country: undefined } },
              ].map((f, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => fetchAlumni(f.override)}
                  className="px-3 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/25 hover:border-[#F5C542] text-xs text-[#C8BDA6] hover:text-[#F4E9CF] transition-colors cursor-pointer"
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mentors Grid */}
          {isLoadingAlumni ? (
            <div className="p-16 text-center space-y-3 rounded-3xl bg-[#1A140C]/60 border border-[#F5C542]/20">
              <RefreshCw className="w-7 h-7 text-[#F5C542] animate-spin mx-auto" />
              <p className="text-xs text-[#A69A7D]">Loading verified senior mentors...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {alumniList.filter(a => a.willing_to_mentor).map(a => (
                <div
                  key={a.id}
                  className="rounded-2xl p-5 bg-[#18130B]/90 border border-[#F5C542]/30 hover:border-[#F5C542]/70 transition-all flex flex-col justify-between gap-3 shadow-xl group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={a.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                          alt={a.full_name}
                          className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#F4E9CF] truncate">{a.full_name}</h4>
                          <p className="text-[11px] text-[#A69A7D] truncate">{a.current_designation || 'Software Engineer'}</p>
                          <p className="text-[10px] text-[#F5C542] font-semibold truncate">{a.current_company || 'Tech Leader'}</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-[10.5px] font-bold shrink-0">
                        Class of {a.graduation_year}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 text-[10px]">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-medium flex items-center gap-1">
                        <Check className="w-2.5 h-2.5" /> 1-on-1 Mentorship
                      </span>
                      {a.willing_to_refer && (
                        <span className="px-2 py-0.5 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] font-medium flex items-center gap-1">
                          <Star className="w-2.5 h-2.5" /> Referrals Open
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-black/60 border border-[#F5C542]/15 text-[#A69A7D]">
                        {a.location_city ? `${a.location_city}, ${a.location_country}` : a.location_country}
                      </span>
                    </div>

                    {a.headline && (
                      <p className="text-[11px] text-[#C8BDA6] bg-black/40 p-2.5 rounded-xl border border-[#F5C542]/10 leading-snug line-clamp-2">
                        "{a.headline}"
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1 pt-1">
                      {a.skills?.slice(0, 4).map((s: string, sIdx: number) => (
                        <span key={sIdx} className="text-[9px] px-2 py-0.5 rounded bg-black/60 border border-[#F5C542]/15 text-[#A69A7D]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-[#F5C542]/15">
                    <button
                      type="button"
                      onClick={() => openInquiryModal(a, 'mentorship')}
                      className="flex-1 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm transition-all"
                    >
                      <UserPlus className="w-3.5 h-3.5 text-[#141009]" />
                      <span>Request Mentorship</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openAlumniDetail(a.id)}
                      className="px-3.5 py-2 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#F4E9CF] hover:border-[#F5C542] cursor-pointer transition-colors"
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
       * 9. SUBSECTION: CAREER INSPIRATION & TRAJECTORIES (STUDENT ROLE)
       * ========================================================================= */}
      {activeTab === 'career-inspiration' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Main Blueprints Container */}
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F5C542]/15">
              <div>
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#F5C542]" />
                  Proven Career Blueprints: From MSEC to Global Tech Leadership
                </h3>
                <p className="text-xs text-[#A69A7D] mt-1">
                  Deconstructed milestone roadmaps illustrating how previous MSEC undergraduates secured tier-1 global engineering &amp; leadership roles.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#F5C542]/15 border border-[#F5C542]/30 text-xs font-mono text-[#F5C542] font-semibold shrink-0">
                  {careerInspiration?.trajectories?.length || 10} Verified Trajectories
                </span>
              </div>
            </div>

            {/* Domain Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                'All',
                'Distributed Systems & Cloud',
                'Artificial Intelligence & Reinforcement Learning',
                'Semiconductors & Accelerated Computing',
                'Autonomous Vehicles & Robotics',
                'Startups & Venture Incubation',
                'Enterprise Software & SaaS',
                'FinTech & Distributed Ledgers',
                'Systems Programming & Operating Systems',
                'Smart Infrastructure & Digital Construction'
              ].map(domain => {
                const isSelected = inspirationFilter === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setInspirationFilter(domain)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F5C542] text-[#141009] font-bold shadow-md scale-105'
                        : 'bg-black/40 text-[#C8BDA6] border border-[#F5C542]/20 hover:border-[#F5C542]/50 hover:text-[#F4E9CF]'
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>

            {/* Trajectories Cards */}
            <div className="space-y-6 pt-1">
              {(careerInspiration?.trajectories || [])
                .filter((t: any) => inspirationFilter === 'All' || t.domain === inspirationFilter)
                .map((t: any, idx: number) => (
                  <div
                    key={t.id || idx}
                    className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all space-y-4 shadow-lg group"
                  >
                    {/* Trajectory Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-3.5">
                        <img
                          src={t.avatar}
                          alt={t.alumnus}
                          className="w-13 h-13 rounded-2xl object-cover border-2 border-[#F5C542]/40 shrink-0 shadow-md"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-[#F5C542]/15 text-[#F5C542] text-[10px] font-mono font-bold uppercase tracking-wide border border-[#F5C542]/25">
                              {t.domain}
                            </span>
                            <span className="text-[10px] font-mono text-[#A69A7D]">
                              {t.batch}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-[#F4E9CF] mt-1 group-hover:text-[#F5C542] transition-colors">
                            {t.title}
                          </h4>
                          <p className="text-xs text-[#C8BDA6] font-medium">
                            <strong className="text-[#F5C542]">{t.alumnus}</strong> · {t.role}
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const mockTarget = {
                              id: t.user_id || 'priya-google',
                              full_name: t.alumnus,
                              current_company: t.role.split('·')[1]?.trim() || 'Tech Leader',
                              current_designation: t.role.split('·')[0]?.trim() || 'Engineering Lead',
                              department: t.batch,
                              avatar_url: t.avatar
                            };
                            openInquiryModal(mockTarget, 'mentorship');
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <UserPlus className="w-3.5 h-3.5 text-[#141009]" />
                          <span>Request Mentorship</span>
                        </button>
                        {t.user_id && (
                          <button
                            type="button"
                            onClick={() => openAlumniDetail(t.user_id)}
                            className="px-3 py-1.5 rounded-xl bg-[#261E13] hover:bg-[#342817] border border-[#F5C542]/30 text-xs text-[#F4E9CF] transition-colors cursor-pointer"
                          >
                            Profile
                          </button>
                        )}
                      </div>
                    </div>

                    {/* 3-Phase Milestone Roadmap */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                      {t.milestones?.map((m: any, mIdx: number) => (
                        <div
                          key={mIdx}
                          className="p-3.5 rounded-xl bg-[#16120B] border border-[#F5C542]/15 space-y-1.5 relative overflow-hidden group/milestone hover:border-[#F5C542]/35 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono text-[#F5C542] uppercase font-bold tracking-wider flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]" />
                              Phase 0{mIdx + 1} · {m.phase}
                            </span>
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 opacity-60" />
                          </div>
                          <p className="text-xs text-[#C8BDA6] leading-relaxed">
                            {m.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Technical Stack & Advice Section */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-[#F5C542]/15">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10.5px] font-mono text-[#A69A7D] mr-1">Skills to Master:</span>
                        {t.skills_to_master?.map((s: string, sIdx: number) => (
                          <span
                            key={sIdx}
                            className="text-[10px] px-2 py-0.5 rounded-md bg-black/60 border border-[#F5C542]/20 text-[#F4E9CF] font-medium"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      {t.advice && (
                        <div className="flex items-center gap-2 text-xs italic text-[#D4A333] bg-[#16120B] px-3 py-1.5 rounded-xl border border-[#F5C542]/20 max-w-xl">
                          <Lightbulb className="w-3.5 h-3.5 text-[#F5C542] shrink-0 not-italic" />
                          <span className="line-clamp-1">"{t.advice}"</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Top Recruiting Companies Hub */}
          {careerInspiration?.top_recruiting_companies && (
            <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                    <Building className="w-4 h-4 text-[#F5C542]" />
                    Top Global Tech Recruiting Hubs for MSEC Alumni
                  </h3>
                  <p className="text-xs text-[#A69A7D] mt-0.5">
                    Companies with the largest verified MSEC engineering chapters worldwide.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 pt-1">
                {careerInspiration.top_recruiting_companies.map((c: any, cIdx: number) => (
                  <div
                    key={cIdx}
                    className="p-4 rounded-2xl bg-black/45 border border-[#F5C542]/20 hover:border-[#F5C542]/60 transition-all flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                          {c.company}
                        </h4>
                        <span className="px-2 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] text-[10px] font-mono font-bold">
                          {c.alumni_count} Alumni
                        </span>
                      </div>
                      <p className="text-[10.5px] text-[#A69A7D] flex items-center gap-1">
                        <Globe className="w-3 h-3 text-[#D6AD55] shrink-0" />
                        <span className="truncate">{c.hub}</span>
                      </p>
                      <p className="text-[10px] text-[#C8BDA6] line-clamp-2 bg-[#16120B] p-2 rounded-lg border border-[#F5C542]/10">
                        Tracks: <strong className="text-[#F4E9CF] font-normal">{c.open_roles}</strong>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery(c.company);
                        setActiveTab('discover');
                      }}
                      className="w-full py-1.5 px-2 rounded-xl bg-[#261E13] hover:bg-[#342817] border border-[#F5C542]/30 text-[11px] font-semibold text-[#F4E9CF] hover:text-[#F5C542] transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Explore Alumni</span>
                      <ArrowRight className="w-3 h-3 text-[#F5C542]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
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
       * SUBSECTION: MY CONNECTIONS & REQUESTS (UNIFIED)
       * ========================================================================= */}
      {activeTab === 'connections' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="rounded-3xl p-6 bg-[#211C12]/90 border border-[#F5C542]/25 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F5C542]/15">
              <div>
                <h3 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#F5C542]" />
                  My Professional Connections &amp; Requests
                </h3>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Manage confirmed alumni connections and review pending inbound and outbound connection requests.
                </p>
              </div>

              {/* Sub-tab segment pills */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/50 border border-[#F5C542]/25 text-xs">
                <button
                  type="button"
                  onClick={() => setConnectionSubTab('accepted')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    connectionSubTab === 'accepted'
                      ? 'bg-[#F5C542] text-black shadow-sm font-bold'
                      : 'text-[#C8BDA6] hover:text-[#F4E9CF]'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Connected ({myConnections.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConnectionSubTab('received')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    connectionSubTab === 'received'
                      ? 'bg-[#F5C542] text-black shadow-sm font-bold'
                      : 'text-[#C8BDA6] hover:text-[#F4E9CF]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Received ({connectionRequests.received?.length || 0})</span>
                  {(connectionRequests.received?.length || 0) > 0 && (
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setConnectionSubTab('sent')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    connectionSubTab === 'sent'
                      ? 'bg-[#F5C542] text-black shadow-sm font-bold'
                      : 'text-[#C8BDA6] hover:text-[#F4E9CF]'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Sent ({connectionRequests.sent?.length || 0})</span>
                </button>
              </div>
            </div>

            {/* View 1: Accepted Connections */}
            {connectionSubTab === 'accepted' && (
              <div className="space-y-6">
                {myConnections.length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <UserCheck className="w-8 h-8 text-[#A69A7D] mx-auto opacity-60" />
                    <p className="text-xs text-[#A69A7D]">No active connections yet. Explore Discover Alumni to connect!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {myConnections.map(c => (
                      <div key={c.id || c.connection_id} className="p-4 rounded-2xl bg-[#1D170F]/90 border border-[#F5C542]/25 hover:border-[#F5C542]/60 shadow-lg transition-all flex flex-col justify-between gap-3 group">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="relative shrink-0">
                            <img
                              src={c.other_user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                              alt={c.other_user?.full_name}
                              className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/40"
                            />
                            <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#1D170F]" title="Connected" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-xs sm:text-sm font-bold text-[#F4E9CF] truncate group-hover:text-[#F5C542] transition-colors flex items-center gap-1.5">
                              <span>{c.other_user?.full_name}</span>
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            </h4>
                            <p className="text-[11px] text-[#F5C542] font-semibold truncate">{c.other_user?.company || c.other_user?.headline}</p>
                            <p className="text-[10px] text-[#A69A7D] truncate">{c.other_user?.department} · {c.other_user?.location}</p>
                            {c.connected_since && (
                              <p className="text-[9.5px] font-mono text-[#D6AD55]/80 mt-1">
                                Connected since {c.connected_since}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-[#F5C542]/15">
                          <button
                            type="button"
                            onClick={() => openAlumniDetail(c.other_user?.id)}
                            className="flex-1 py-1.5 px-3 rounded-xl bg-black/40 hover:bg-[#261E13] border border-[#F5C542]/25 hover:border-[#F5C542]/60 text-xs font-semibold text-[#F4E9CF] transition-all cursor-pointer text-center"
                          >
                            View Profile
                          </button>
                          <button
                            type="button"
                            onClick={() => openInquiryModal(c.other_user, 'general')}
                            className="flex-1 py-1.5 px-3 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-[#141009]" />
                            <span>Message</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Fast-Connect: Recommended Alumni to Grow Network */}
                <div className="pt-4 border-t border-[#F5C542]/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#F5C542]" />
                        Recommended Alumni to Grow Your Network
                      </h4>
                      <p className="text-[11px] text-[#A69A7D]">Suggested connections based on your CSE department and Tokyo AI placement corridor.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('discover')}
                      className="text-xs text-[#F5C542] hover:underline font-semibold cursor-pointer"
                    >
                      Explore All Alumni →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {alumniList
                      .filter(a => !myConnections.some(c => c.other_user?.id === a.id || c.other_user?.id === a.user_id))
                      .slice(0, 4)
                      .map(alum => (
                        <div key={alum.id} className="p-3.5 rounded-2xl bg-black/40 border border-[#F5C542]/20 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between gap-2.5">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={alum.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                              alt={alum.full_name}
                              className="w-10 h-10 rounded-xl object-cover border border-[#F5C542]/30 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <h5 className="text-xs font-bold text-[#F4E9CF] truncate">{alum.full_name}</h5>
                              <p className="text-[10px] text-[#F5C542] font-semibold truncate">{alum.current_company}</p>
                              <p className="text-[9.5px] text-[#A69A7D] truncate">{alum.location_city}, {alum.location_country}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => openInquiryModal(alum, 'general')}
                            className="w-full py-1.5 rounded-xl bg-[#261E13] hover:bg-[#F5C542] text-[#F5C542] hover:text-[#141009] border border-[#F5C542]/30 hover:border-[#F5C542] text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            <span>Connect</span>
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* View 2: Received Requests */}
            {connectionSubTab === 'received' && (
              <div>
                {(connectionRequests.received || []).length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <Clock className="w-8 h-8 text-[#A69A7D] mx-auto opacity-60" />
                    <p className="text-xs text-[#A69A7D]">No pending connection requests received.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {connectionRequests.received.map(req => (
                      <div key={req.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/25 hover:border-[#F5C542]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all shadow-md">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <img
                            src={req.requester?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                            alt={req.requester?.full_name}
                            className="w-12 h-12 rounded-xl object-cover border border-[#F5C542]/35 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-xs sm:text-sm font-bold text-[#F4E9CF]">{req.requester?.full_name}</h4>
                              <span className="px-2 py-0.5 rounded text-[9.5px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                                {req.requester?.company || req.requester?.department}
                              </span>
                              {req.sent_at && (
                                <span className="text-[10px] font-mono text-[#A69A7D]">
                                  Received on {req.sent_at}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#A69A7D] mt-0.5">{req.requester?.headline || req.requester?.location}</p>
                            {req.note && (
                              <p className="text-xs text-[#D6AD55] mt-2 bg-[#171109] p-2.5 rounded-xl border border-[#F5C542]/20 italic leading-relaxed">
                                "{req.note}"
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex sm:flex-col items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleRespond(req.id, 'accept')}
                            className="w-full px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-black text-xs font-bold hover:brightness-110 active:scale-95 cursor-pointer shadow-md"
                          >
                            Accept Request
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRespond(req.id, 'reject')}
                            className="w-full px-4 py-1.5 rounded-xl bg-black/50 border border-[#F5C542]/30 text-xs text-[#C8BDA6] hover:text-[#F4E9CF] hover:bg-black/80 cursor-pointer"
                          >
                            Decline
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* View 3: Sent Requests */}
            {connectionSubTab === 'sent' && (
              <div>
                {(connectionRequests.sent || []).length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <Send className="w-8 h-8 text-[#A69A7D] mx-auto opacity-60" />
                    <p className="text-xs text-[#A69A7D]">No outbound pending connection requests.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {connectionRequests.sent.map(req => (
                      <div key={req.id} className="p-4 rounded-2xl bg-black/40 border border-[#F5C542]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <img
                            src={req.recipient?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                            alt={req.recipient?.full_name}
                            className="w-11 h-11 rounded-xl object-cover border border-[#F5C542]/30 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-xs sm:text-sm font-bold text-[#F4E9CF]">{req.recipient?.full_name}</h4>
                              <span className="px-2 py-0.5 rounded text-[9.5px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                                {req.recipient?.company || req.recipient?.department}
                              </span>
                              {req.sent_at && (
                                <span className="text-[10px] font-mono text-[#A69A7D]">
                                  Sent on {req.sent_at}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#A69A7D] mt-0.5">{req.recipient?.headline || req.recipient?.location}</p>
                            {req.note && (
                              <p className="text-xs text-[#C8BDA6] mt-2 bg-[#171109] p-2.5 rounded-xl border border-[#F5C542]/15 italic leading-relaxed">
                                Note sent: "{req.note}"
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-3 py-1.5 rounded-xl bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 text-xs font-mono font-bold">
                            Pending Approval
                          </span>
                          <button
                            type="button"
                            onClick={() => handleWithdraw(req.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-black/50 border border-red-500/30 text-xs text-red-300 hover:bg-red-500/20 cursor-pointer transition-colors"
                          >
                            Withdraw
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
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
       * 14. SUBSECTION: MY NETWORK PROFILE (ALUMNI & FACULTY ONLY)
       * ========================================================================= */}
      {role !== 'student' && activeTab === 'my-profile' && (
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
       * 15. SUBSECTION: AI CAREER DISCOVERY AGENT (CONVERSATIONAL COPILOT)
       * ========================================================================= */}
      {activeTab === 'ai-discovery' && (
        <div className="animate-in fade-in pb-0 mb-0">
          {/* Main Agent Chat Console */}
          <div className="rounded-3xl p-5 sm:p-6 pb-4 sm:pb-5 bg-[#17120A]/95 border border-[#F5C542]/30 shadow-2xl relative overflow-hidden backdrop-blur-xl flex flex-col h-[740px] max-h-[85vh]">
            {/* Ambient Background Glow */}
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#F5C542]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Agent Header */}
            <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F5C542]/20 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F5C542] via-[#E8B838] to-[#D9A028] flex items-center justify-center text-[#141009] shadow-[0_0_18px_rgba(245,197,66,0.35)] shrink-0">
                  <Bot className="w-5 h-5 text-[#141009]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                    {role === 'student'
                      ? 'AI Career & Mentorship Copilot'
                      : role === 'faculty'
                      ? 'Academic Alumni Intelligence Copilot'
                      : 'Alumni Network Discovery Copilot'}
                  </h3>
                  <p className="text-xs text-[#A69A7D] mt-0.5">
                    Grounded in 14,250+ verified MSEC alumni across Sony AI Tokyo, Google, Amazon, and global tech corridors.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/50 border border-emerald-500/30 text-emerald-400 text-xs font-mono shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Database Online</span>
                </div>
                <button
                  type="button"
                  onClick={handleResetChat}
                  className="px-3 py-1.5 rounded-xl bg-black/40 hover:bg-[#261E13] border border-[#F5C542]/25 hover:border-[#F5C542]/50 text-xs text-[#C8BDA6] hover:text-[#F4E9CF] transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                  title="Clear conversation and start new chat"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>New Chat</span>
                </button>
              </div>
            </div>

            {/* Conversational Chat Thread Container (Independent Silk-Smooth Scroll) */}
            <div
              ref={chatContainerRef}
              onScroll={handleChatScroll}
              className="flex-1 overflow-y-auto overscroll-contain pr-1 sm:pr-2.5 py-2 space-y-5 custom-scrollbar min-h-0 relative"
            >
              {aiChatMessages.map((msg, index) => (
                <div key={msg.id || index} className="space-y-4">
                  {msg.sender === 'user' ? (
                    /* User Query Bubble */
                    <div className="flex justify-end">
                      <div className="flex items-start gap-2.5 max-w-[85%] sm:max-w-[75%]">
                        <div className="rounded-2xl rounded-tr-none px-4 py-3 bg-gradient-to-r from-[#291F11] to-[#1E170E] border border-[#F5C542]/45 text-xs sm:text-sm text-[#F4E9CF] shadow-lg leading-relaxed">
                          {msg.text}
                        </div>
                        <div className="w-8 h-8 rounded-xl bg-[#F5C542]/20 border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542] font-bold text-xs shrink-0 mt-0.5 shadow-sm">
                          {user?.full_name ? user.full_name.split(' ').map(n => n[0]).join('').slice(0, 2) : 'AS'}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Agent Response Bubble */
                    <div className="flex items-start gap-3 max-w-[98%] sm:max-w-[95%]">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F5C542] to-[#C99726] flex items-center justify-center text-[#141009] shadow-[0_0_12px_rgba(245,197,66,0.25)] shrink-0 mt-1">
                        <Sparkles className="w-4 h-4 text-[#141009]" />
                      </div>

                      <div className="flex-1 space-y-3 rounded-2xl rounded-tl-none p-4 sm:p-5 bg-black/60 border border-[#F5C542]/25 shadow-xl backdrop-blur-md">
                        {/* Natural Language Reply */}
                        <div className="text-xs sm:text-sm text-[#F4E9CF] leading-relaxed whitespace-pre-line font-sans">
                          {msg.text}
                        </div>

                        {/* Contextual Suggested Next Prompts */}
                        {msg.suggested_followups && msg.suggested_followups.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-[#F5C542]/15">
                            <span className="text-[10px] font-mono uppercase text-[#A69A7D] flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-[#F5C542]" />
                              Suggested Follow-Ups:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {msg.suggested_followups.map((followup, fIdx) => (
                                <button
                                  key={fIdx}
                                  type="button"
                                  onClick={() => handleRunAIChat(followup)}
                                  className="px-2.5 py-1 rounded-lg bg-black/50 border border-[#F5C542]/25 hover:border-[#F5C542]/60 text-[11px] text-[#C8BDA6] hover:text-[#F5C542] transition-colors cursor-pointer flex items-center gap-1"
                                >
                                  <ArrowRight className="w-3 h-3 text-[#F5C542]" />
                                  <span>{followup}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Live Loading Pulse */}
              {aiLoading && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F5C542] to-[#C99726] flex items-center justify-center text-[#141009] shrink-0 mt-1 shadow-[0_0_12px_rgba(245,197,66,0.25)]">
                    <Sparkles className="w-4 h-4 text-[#141009] animate-spin" />
                  </div>
                  <div className="rounded-2xl rounded-tl-none p-4 bg-black/60 border border-[#F5C542]/25 flex items-center gap-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-xs text-[#A69A7D]">Traversing verified alumni graph & matching senior mentors...</span>
                  </div>
                </div>
              )}

              <div ref={chatMessagesEndRef} />
            </div>

            {/* Floating Jump to Latest Button (visible when scrolled up) */}
            <AnimatePresence>
              {showScrollBottom && (
                <motion.button
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  type="button"
                  onClick={() => scrollChatToBottom('smooth')}
                  className="absolute bottom-28 right-8 z-30 px-3.5 py-1.5 rounded-full bg-[#1C160E]/95 border border-[#F5C542]/70 text-[#F5C542] text-xs font-semibold shadow-[0_6px_25px_rgba(0,0,0,0.85)] backdrop-blur-md flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
                  <span>Jump to latest</span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Pinned Bottom Chat Input Dock */}
            <div className="shrink-0 pt-3 border-t border-[#F5C542]/20 space-y-2">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#F5C542] absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  value={aiQuery}
                  onChange={e => setAiQuery(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleRunAIChat();
                    }
                  }}
                  placeholder={
                    role === 'student'
                      ? "Ask your Career Agent anything... (e.g. Find seniors at Sony AI Tokyo who can refer me)"
                      : role === 'faculty'
                      ? "e.g. Find alumni in research labs with published IEEE papers..."
                      : "e.g. Find classmates from Batch of 2021 working in Tokyo..."
                  }
                  disabled={aiLoading}
                  className="w-full bg-black/60 border border-[#F5C542]/35 focus:border-[#F5C542] rounded-2xl pl-11 pr-28 py-3.5 text-xs sm:text-sm text-[#F4E9CF] placeholder-[#8C8068] focus:outline-none transition-colors shadow-inner"
                />
                <div className="absolute right-2 flex items-center gap-1.5">
                  {aiQuery && (
                    <button
                      type="button"
                      onClick={() => setAiQuery('')}
                      className="p-1.5 rounded-lg text-[#A69A7D] hover:text-[#F4E9CF] cursor-pointer"
                      title="Clear text"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRunAIChat()}
                    disabled={aiLoading || !aiQuery.trim()}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E8B838] to-[#D9A028] text-[#141009] text-xs font-bold hover:brightness-110 active:scale-95 disabled:opacity-40 transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(245,197,66,0.25)]"
                  >
                    <Send className="w-3.5 h-3.5 text-[#141009]" />
                    <span>Send</span>
                  </button>
                </div>
              </div>

              {/* Quick Prompt Starters */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[10px] font-mono uppercase text-[#A69A7D] flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F5C542]" />
                  Try:
                </span>
                {(role === 'student' ? [
                  "Seniors willing to refer students for Software Engineer roles in Bengaluru",
                  "Find verified CSE alumni in Sony AI Tokyo open to student mentorship",
                  "Alumni who pursued MS in Computer Science in USA or Germany"
                ] : role === 'faculty' ? [
                  "Alumni researchers at Google DeepMind with published IEEE papers",
                  "Industry leaders available for Department Board of Studies"
                ] : [
                  "Classmates from Batch of 2021 working in Tokyo",
                  "Alumni founders in Chennai looking for co-founders"
                ]).map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleRunAIChat(preset)}
                    className="px-2.5 py-0.5 rounded-lg bg-black/45 border border-[#F5C542]/20 text-[10.5px] text-[#C8BDA6] hover:text-[#F5C542] hover:border-[#F5C542]/50 hover:bg-black/70 transition-all cursor-pointer truncate max-w-[280px]"
                  >
                    "{preset}"
                  </button>
                ))}
              </div>
            </div>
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
