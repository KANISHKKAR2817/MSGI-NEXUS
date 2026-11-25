import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { CustomDropdown } from '../components/common/CustomDropdown';
import { StartupItem, StartupInquiryItem, StartupMetrics } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  DollarSign,
  Briefcase,
  ExternalLink,
  Users,
  Building,
  TrendingUp,
  FileText,
  Search,
  Filter,
  Plus,
  ThumbsUp,
  CheckCircle2,
  MapPin,
  Shield,
  Layers,
  Sparkles,
  ArrowUpRight,
  Check,
  X,
  Clock,
  Compass,
  Award,
  GraduationCap,
  FolderGit2
} from 'lucide-react';

export const Startups: React.FC = () => {
  const { user } = useAuth();
  const [startups, setStartups] = useState<StartupItem[]>([]);
  const [metrics, setMetrics] = useState<StartupMetrics | null>(null);
  const [myVenturesData, setMyVenturesData] = useState<{
    my_ventures: any[];
    my_inquiries: any[];
  }>({ my_ventures: [], my_inquiries: [] });

  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'roles' | 'investors' | 'incubation' | 'portfolio'>('all');

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedStage, setSelectedStage] = useState('all');
  const [selectedHiring, setSelectedHiring] = useState('all');

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSubmittingStartup, setIsSubmittingStartup] = useState(false);

  const [selectedStartupForInquiry, setSelectedStartupForInquiry] = useState<StartupItem | null>(null);
  const [inquiryType, setInquiryType] = useState('investor_syndicate');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquiryTicketOrSkills, setInquiryTicketOrSkills] = useState('');
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  const [selectedStartupForDetail, setSelectedStartupForDetail] = useState<StartupItem | null>(null);

  const [selectedStartupForInquiriesList, setSelectedStartupForInquiriesList] = useState<StartupItem | null>(null);
  const [inquiriesList, setInquiriesList] = useState<any[]>([]);
  const [isLoadingInquiries, setIsLoadingInquiries] = useState(false);

  // Form State for Register Startup
  const [formName, setFormName] = useState('');
  const [formTagline, setFormTagline] = useState('');
  const [formIndustry, setFormIndustry] = useState('Autonomous Robotics & Supply Chain');
  const [formStage, setFormStage] = useState('Seed');
  const [formBatchYear, setFormBatchYear] = useState('Class of 2024');
  const [formCoFounders, setFormCoFounders] = useState('');
  const [formWebsite, setFormWebsite] = useState('');
  const [formPitchDeckUrl, setFormPitchDeckUrl] = useState('');
  const [formFundingRaised, setFormFundingRaised] = useState('$1,500,000');
  const [formValuation, setFormValuation] = useState('$12,000,000');
  const [formHiringStatus, setFormHiringStatus] = useState('Actively Hiring (2 Roles)');
  const [formOpenRoles, setFormOpenRoles] = useState('Founding Full Stack Engineer, ML Intern');
  const [formIncubationStatus, setFormIncubationStatus] = useState('MSGI Technology Business Incubator (TBI) Fellow');
  const [formHeadquarters, setFormHeadquarters] = useState('Chennai & Bangalore, India');
  const [formTeamSize, setFormTeamSize] = useState(6);
  const [formDescription, setFormDescription] = useState('');
  const [formLogoUrl, setFormLogoUrl] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [startupsRes, metricsRes, venturesRes] = await Promise.all([
        api.getStartups({
          industry: selectedIndustry,
          stage: selectedStage,
          hiring: selectedHiring,
          search: searchQuery
        }),
        api.getStartupMetrics().catch(() => null),
        api.getMyVentures().catch(() => ({ my_ventures: [], my_inquiries: [] }))
      ]);

      setStartups(startupsRes || []);
      if (metricsRes) setMetrics(metricsRes);
      if (venturesRes) setMyVenturesData(venturesRes);
    } catch (err) {
      console.error('Failed to load startup ecosystem data', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedIndustry, selectedStage, selectedHiring]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      api.getStartups({
        industry: selectedIndustry,
        stage: selectedStage,
        hiring: selectedHiring,
        search: searchQuery
      }).then(res => setStartups(res || [])).catch(() => {});
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleUpvote = async (startupId: string) => {
    try {
      const res = await api.upvoteStartup(startupId);
      setStartups(prev => prev.map(s => s.id === startupId ? { ...s, upvotes_count: res.upvotes_count } : s));
      showToast('Venture endorsement recorded!');
    } catch {
      showToast('Endorsement recorded locally');
    }
  };

  const handleCreateStartup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formTagline.trim() || !formDescription.trim()) {
      alert('Please fill out the venture name, tagline, and description.');
      return;
    }

    setIsSubmittingStartup(true);
    try {
      await api.createStartup({
        name: formName,
        tagline: formTagline,
        industry: formIndustry,
        stage: formStage,
        batch_year: formBatchYear,
        co_founders: formCoFounders,
        website: formWebsite,
        pitch_deck_url: formPitchDeckUrl,
        funding_raised: formFundingRaised,
        valuation: formValuation,
        hiring_status: formHiringStatus,
        open_roles: formOpenRoles,
        incubation_status: formIncubationStatus,
        headquarters: formHeadquarters,
        team_size: formTeamSize,
        description: formDescription,
        logo_url: formLogoUrl
      });

      setShowCreateModal(false);
      showToast(`Venture '${formName}' listed successfully in MSGI Ecosystem!`);
      // Reset
      setFormName('');
      setFormTagline('');
      setFormDescription('');
      loadData();
    } catch (err) {
      console.error(err);
      alert('Failed to register startup.');
    } finally {
      setIsSubmittingStartup(false);
    }
  };

  const handleOpenInquiry = (startup: StartupItem, defaultType = 'investor_syndicate') => {
    setSelectedStartupForInquiry(startup);
    setInquiryType(defaultType);
    setInquiryMessage('');
    setInquiryTicketOrSkills(defaultType === 'investor_syndicate' ? '$25,000 Angel Ticket' : 'Full Stack Next.js + PyTorch');
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStartupForInquiry || !inquiryMessage.trim()) {
      alert('Please provide your inquiry message.');
      return;
    }

    setIsSubmittingInquiry(true);
    try {
      const res = await api.inquireStartup(selectedStartupForInquiry.id, {
        inquiry_type: inquiryType,
        message: inquiryMessage,
        cheque_size_or_skills: inquiryTicketOrSkills
      });

      setStartups(prev => prev.map(s => s.id === selectedStartupForInquiry.id ? { ...s, has_inquired: true } : s));
      setSelectedStartupForInquiry(null);
      showToast(res.message || 'Inquiry dispatched to founding team!');
      api.getMyVentures().then(setMyVenturesData).catch(() => {});
    } catch (err) {
      console.error(err);
      alert('Failed to submit inquiry.');
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  const handleOpenInquiriesList = async (startup: StartupItem) => {
    setSelectedStartupForInquiriesList(startup);
    setIsLoadingInquiries(true);
    try {
      const inqs = await api.getStartupInquiries(startup.id);
      setInquiriesList(inqs);
    } catch (err) {
      console.error(err);
      setInquiriesList([]);
    } finally {
      setIsLoadingInquiries(false);
    }
  };

  const handleUpdateInquiryStatus = async (inquiryId: string, status: string) => {
    if (!selectedStartupForInquiriesList) return;
    try {
      await api.updateStartupInquiryStatus(selectedStartupForInquiriesList.id, inquiryId, status);
      setInquiriesList(prev => prev.map(i => i.id === inquiryId ? { ...i, status } : i));
      showToast(`Inquiry status updated to '${status}'`);
    } catch (err) {
      console.error(err);
      alert('Failed to update status.');
    }
  };

  // Compile all open roles
  const allOpenStartupRoles = startups.flatMap(s =>
    (s.open_roles || []).map(role => ({
      roleName: role,
      startup: s
    }))
  );

  return (
    <div className="space-y-6">
      {/* =========================================================================
          TOP INSTITUTIONAL HEADER & METRICS
      ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E170F] via-[#141009] to-[#0A0704] border border-[#594522]/60 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C542]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F4E9CF] tracking-tight">
              Startup Ecosystem &amp; Founder Guild
            </h1>

            <p className="text-xs sm:text-sm text-[#C8BDA6] max-w-2xl leading-relaxed">
              Alumni-founded deep tech ventures, venture angel syndicate access, co-founder matching, on-campus TBI incubation grants, and high-impact student engineering internships.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex items-center space-x-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-lg shadow-[#F5C542]/20 hover:shadow-[#F5C542]/40 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Rocket className="w-4 h-4" />
              <span>Register Venture</span>
            </button>
          </div>
        </div>

        {/* METRICS DASHBOARD STRIP */}
        <div className="mt-8 pt-6 border-t border-[#594522]/40 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <Rocket className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>Active Ventures</span>
            </div>
            <div className="text-xl font-bold font-mono text-[#F4E9CF]">
              {metrics ? metrics.total_startups : startups.length}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">Alumni &amp; Student Founded</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span>Capital Raised</span>
            </div>
            <div className="text-xl font-bold font-mono text-emerald-300">
              {metrics ? metrics.total_capital_raised : '$18.4M+ USD'}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">Venture &amp; Angel Backed</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <Briefcase className="w-3.5 h-3.5 text-sky-400" />
              <span>Open Roles</span>
            </div>
            <div className="text-xl font-bold font-mono text-[#F4E9CF]">
              {metrics ? metrics.open_startup_jobs : allOpenStartupRoles.length}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">Founding Devs &amp; Interns</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <Award className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>Incubator Cohorts</span>
            </div>
            <div className="text-xl font-bold font-mono text-[#F5C542]">
              {metrics ? metrics.incubated_count : '4'}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">MSGI TBI &amp; Global Accelerators</div>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="mt-6 pt-5 border-t border-[#594522]/40 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#141009]/40 border border-[#594522]/70 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>All Ventures &amp; Portfolios</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                activeTab === 'all' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {startups.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('roles')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'roles'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#141009]/40 border border-[#594522]/70 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-sky-400" />
              <span>Founding &amp; Startup Roles</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                activeTab === 'roles' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {allOpenStartupRoles.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('investors')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'investors'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#141009]/40 border border-[#594522]/70 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span>Alumni Angel Syndicate</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('incubation')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'incubation'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#141009]/40 border border-[#594522]/70 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Building className="w-3.5 h-3.5 text-amber-400" />
              <span>MSGI TBI &amp; Grants</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('portfolio')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'portfolio'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#141009]/40 border border-[#594522]/70 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>My Ventures &amp; Inquiries</span>
              {(myVenturesData.my_ventures.length > 0 || myVenturesData.my_inquiries.length > 0) && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  activeTab === 'portfolio' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
                }`}>
                  {myVenturesData.my_ventures.length + myVenturesData.my_inquiries.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* TOAST MESSAGE */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-xs font-semibold text-emerald-300 flex items-center space-x-2 shadow-lg backdrop-blur-md"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          VIEW 1: ALL VENTURES & PORTFOLIOS (DEFAULT)
      ========================================================================= */}
      {activeTab === 'all' && (
        <div className="space-y-6">
          {/* SEARCH & FILTERS BAR */}
          <div className="p-4 rounded-2xl bg-[#141009]/50 border border-[#594522]/50 shadow-lg backdrop-blur-xl flex flex-wrap items-center justify-between gap-3">
            {/* Search Input */}
            <div className="flex items-center bg-[#120D07]/50 border border-[#594522]/60 rounded-xl px-3 py-1.5 flex-1 min-w-[260px] max-w-md focus-within:border-[#F5C542] transition-colors">
              <Search className="w-3.5 h-3.5 text-[#8A7E68] mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ventures, founder, DroneFlow, YC, robotics..."
                className="bg-transparent text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none w-full"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[#8A7E68] hover:text-[#F4E9CF] text-xs ml-1"
                >
                  &times;
                </button>
              )}
            </div>

            {/* Custom Luxury Dropdowns */}
            <div className="flex flex-wrap items-center gap-2">
              <CustomDropdown
                value={selectedIndustry}
                onChange={(val) => setSelectedIndustry(val)}
                prefixIcon={Layers}
                label="Sector"
                menuWidth="w-64"
                options={[
                  { value: 'all', label: 'All Sectors' },
                  { value: 'Autonomous Robotics', label: 'Autonomous Robotics & Supply Chain' },
                  { value: 'Enterprise Software & AI', label: 'Enterprise Software & AI' },
                  { value: 'HealthTech & Diagnostics', label: 'HealthTech & Diagnostics' },
                  { value: 'CleanTech & EV', label: 'CleanTech & EV Mobility' },
                  { value: 'FinTech & Web3', label: 'FinTech & Web3' }
                ]}
              />

              <CustomDropdown
                value={selectedStage}
                onChange={(val) => setSelectedStage(val)}
                prefixIcon={Compass}
                label="Stage"
                menuWidth="w-56"
                options={[
                  { value: 'all', label: 'All Investment Stages' },
                  { value: 'Pre-Seed', label: 'Pre-Seed' },
                  { value: 'Seed', label: 'Seed' },
                  { value: 'Series A', label: 'Series A' },
                  { value: 'MSGI Incubation', label: 'MSGI Incubation' }
                ]}
              />

              <CustomDropdown
                value={selectedHiring}
                onChange={(val) => setSelectedHiring(val)}
                prefixIcon={Briefcase}
                label="Hiring"
                menuWidth="w-56"
                options={[
                  { value: 'all', label: 'All Hiring Status' },
                  { value: 'Actively Hiring', label: 'Actively Hiring' },
                  { value: 'Founding Engineer', label: 'Founding Engineer Needed' },
                  { value: 'Interns', label: 'Hiring Interns' }
                ]}
              />
            </div>
          </div>

          {/* VENTURES GRID */}
          {isLoading ? (
            <div className="py-16 text-center text-xs text-[#8A7E68] font-mono">
              Connecting to MSGI Venture Guild &amp; Angel Syndicate...
            </div>
          ) : startups.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-[#141009]/40 border border-[#594522]/40">
              <Rocket className="w-8 h-8 text-[#8A7E68] mx-auto mb-3" />
              <div className="text-sm font-semibold text-[#F4E9CF]">No Startups Found</div>
              <div className="text-xs text-[#8A7E68] mt-1">Try adjusting your sector filters or search query.</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {startups.map((s) => {
                const isFounderOrFaculty = s.is_founder || user?.role === 'faculty';

                return (
                  <div
                    key={s.id}
                    className="p-6 rounded-3xl bg-gradient-to-b from-[#18120B]/90 to-[#120D07]/90 border border-[#594522]/50 hover:border-[#F5C542]/60 transition-all duration-300 shadow-xl flex flex-col justify-between group space-y-5"
                  >
                    <div className="space-y-4">
                      {/* Top Header with Logo & Stage */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center space-x-3.5">
                          <img
                            src={s.logo_url}
                            alt={s.name}
                            className="w-13 h-13 rounded-2xl object-cover border border-[#594522]/60 shadow-md shrink-0"
                          />
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3
                                onClick={() => setSelectedStartupForDetail(s)}
                                className="text-lg font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors cursor-pointer leading-snug"
                              >
                                {s.name}
                              </h3>
                              <span className="px-2 py-0.5 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] text-[10px] font-mono font-bold">
                                {s.stage}
                              </span>
                            </div>
                            <p className="text-xs text-[#E8DCC0] font-medium mt-0.5">{s.tagline}</p>
                          </div>
                        </div>

                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold shrink-0">
                          {s.hiring_status}
                        </span>
                      </div>

                      {/* Founder & Location Details */}
                      <div className="p-3 rounded-xl bg-[#0D0A06]/60 border border-[#594522]/30 text-xs space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#8A7E68]">Founder:</span>
                          <strong className="text-[#F4E9CF] truncate max-w-[240px]">{s.founder_name}</strong>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#8A7E68]">Sector:</span>
                          <strong className="text-[#F5C542] truncate max-w-[240px]">{s.industry}</strong>
                        </div>
                        {s.headquarters && (
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-[#8A7E68]">Headquarters:</span>
                            <span className="text-[#C8BDA6] truncate max-w-[240px]">{s.headquarters}</span>
                          </div>
                        )}
                        {s.incubation_status && (
                          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#594522]/20">
                            <span className="text-[#8A7E68] flex items-center gap-1">
                              <Award className="w-3 h-3 text-amber-400" /> Accelerator:
                            </span>
                            <span className="text-amber-300 font-mono text-[10px] truncate max-w-[240px]">{s.incubation_status}</span>
                          </div>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-3">
                        {s.description}
                      </p>

                      {/* Key Traction Metrics Bar */}
                      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5 text-center">
                        <div>
                          <div className="text-[10px] font-mono uppercase text-[#8A7E68]">Raised</div>
                          <div className="text-xs font-bold font-mono text-emerald-400 mt-0.5">{s.funding_raised}</div>
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase text-[#8A7E68]">Valuation</div>
                          <div className="text-xs font-bold font-mono text-[#F4E9CF] mt-0.5">{s.valuation || 'Undisclosed'}</div>
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase text-[#8A7E68]">Team</div>
                          <div className="text-xs font-bold font-mono text-[#F5C542] mt-0.5">{s.team_size || 8} Members</div>
                        </div>
                      </div>

                      {/* Open Roles Badges */}
                      {s.open_roles && s.open_roles.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#8A7E68] flex items-center gap-1">
                            <Briefcase className="w-3 h-3 text-sky-400" /> Actively Recruiting:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {s.open_roles.map((role, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-300"
                              >
                                {role}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="pt-4 border-t border-[#594522]/40 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        {/* Upvote Button */}
                        <button
                          type="button"
                          onClick={() => handleUpvote(s.id)}
                          className="px-3 py-1.5 rounded-xl bg-[#141009]/60 border border-[#594522]/60 hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer transition-colors"
                        >
                          <ThumbsUp className="w-3.5 h-3.5 text-[#F5C542]" />
                          <span>{s.upvotes_count || 0}</span>
                        </button>

                        {/* Website link */}
                        {s.website && (
                          <a
                            href={s.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-[#141009]/60 border border-[#594522]/60 hover:border-[#F5C542] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                            title="Visit Official Website"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {/* Pitch Deck link */}
                        {s.pitch_deck_url && (
                          <a
                            href={s.pitch_deck_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-[#141009]/60 border border-[#594522]/60 hover:border-[#F5C542] text-amber-300 hover:text-white transition-colors"
                            title="Review Pitch Deck (PDF)"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-2">
                        {/* Manage Inquiries (if founder) */}
                        {isFounderOrFaculty && (
                          <button
                            type="button"
                            onClick={() => handleOpenInquiriesList(s)}
                            className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer transition-colors"
                          >
                            <Users className="w-3.5 h-3.5 text-[#F5C542]" />
                            <span>Inquiries ({s.inquiries_count || 0})</span>
                          </button>
                        )}

                        {/* Invest or Join button */}
                        <button
                          type="button"
                          onClick={() => handleOpenInquiry(s, user?.role === 'alumni' ? 'investor_syndicate' : 'internship_job')}
                          className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-md shadow-[#F5C542]/20 hover:shadow-[#F5C542]/40 transition-all cursor-pointer flex items-center space-x-1"
                        >
                          <span>{user?.role === 'alumni' ? 'Invest / Syndicate' : 'Apply / Connect'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          VIEW 2: FOUNDING & STARTUP ROLES (JOB BOARD)
      ========================================================================= */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#F4E9CF]">High-Growth Startup Positions &amp; Internships</h2>
              <p className="text-xs text-[#A89D88]">Join alumni-founded deep tech ventures as a founding engineer, intern, or co-founder.</p>
            </div>
            <span className="px-3 py-1 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-xs font-bold">
              {allOpenStartupRoles.length} Open Positions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allOpenStartupRoles.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#141009]/70 border border-[#594522]/50 hover:border-sky-400/50 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#A89D88]">
                    <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold">
                      {item.startup.stage}
                    </span>
                    <span>{item.startup.industry}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">{item.roleName}</h3>
                  <div className="text-xs text-[#F5C542] font-semibold">{item.startup.name}</div>
                  <p className="text-xs text-[#A89D88] line-clamp-2">{item.startup.tagline}</p>
                </div>

                <div className="pt-3 border-t border-[#594522]/30 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#8A7E68]">
                    Founder: {item.startup.founder_name.split('(')[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenInquiry(item.startup, 'internship_job')}
                    className="px-3 py-1.5 rounded-xl bg-sky-500/20 border border-sky-500/40 hover:bg-sky-500/30 text-sky-300 font-bold text-xs transition-colors cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 3: ALUMNI ANGEL SYNDICATE & INVESTORS
      ========================================================================= */}
      {activeTab === 'investors' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-[#141009] to-[#141009] border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <h2 className="text-base font-bold text-[#F4E9CF]">MSGI Alumni Angel Syndicate &amp; Deal Flow</h2>
              </div>
              <p className="text-xs text-[#C8BDA6] max-w-2xl leading-relaxed">
                Accredited alumni investors, partners at global venture firms, and institutional angel syndicates can review verified founder data-rooms, evaluate pitch decks, and participate in pre-seed &amp; seed rounds.
              </p>
            </div>
            <button
              type="button"
              onClick={() => showToast('Connecting to MSGI Tokyo & Bay Area Angel Syndicate')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-md cursor-pointer shrink-0"
            >
              Join Investor Syndicate
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {startups.map((s) => (
              <div
                key={s.id}
                className="p-5 rounded-2xl bg-[#141009]/80 border border-[#594522]/60 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#F5C542]">{s.industry}</span>
                    <span className="text-emerald-400 font-bold">{s.funding_raised} Raised</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">{s.name}</h3>
                  <div className="text-xs text-emerald-300 font-mono">Valuation: {s.valuation || 'Undisclosed'}</div>
                  <p className="text-xs text-[#A89D88] line-clamp-3">{s.description}</p>
                </div>

                <div className="pt-3 border-t border-[#594522]/30 flex items-center justify-between">
                  {s.pitch_deck_url ? (
                    <a
                      href={s.pitch_deck_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-amber-300 hover:text-white flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Deck</span>
                    </a>
                  ) : (
                    <span className="text-xs text-[#8A7E68]">Deck on Request</span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleOpenInquiry(s, 'investor_syndicate')}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all cursor-pointer flex items-center space-x-1"
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Pledge Ticket</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 4: INCUBATION & SEED GRANTS
      ========================================================================= */}
      {activeTab === 'incubation' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-[#141009] to-[#141009] border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Building className="w-5 h-5 text-amber-400" />
                <h2 className="text-base font-bold text-[#F4E9CF]">MSGI Technology Business Incubator (TBI) Cell</h2>
              </div>
              <p className="text-xs text-[#C8BDA6] max-w-2xl leading-relaxed">
                On-campus incubator space, NIDHI Prayas prototyping grants (up to ₹10,00,000), intellectual property legal counsel, and direct fast-track access to global venture incubators.
              </p>
            </div>
            <button
              type="button"
              onClick={() => showToast('Opening MSGI TBI Cohort Application Portal')}
              className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs shadow-md cursor-pointer shrink-0"
            >
              Apply for Incubation
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {startups.filter(s => s.incubation_status).map((s) => (
              <div
                key={s.id}
                className="p-5 rounded-2xl bg-[#141009]/80 border border-[#594522]/60 space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#F5C542] font-semibold">{s.industry}</span>
                  <span className="px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/30 text-amber-400 text-[10px] font-bold">
                    {s.stage}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">{s.name}</h3>
                  <div className="text-xs text-[#A89D88] mt-1">Founders: {s.founder_name}</div>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-[#C8BDA6] space-y-1">
                  <div><strong>Incubation Status:</strong> {s.incubation_status}</div>
                  <div><strong>Headquarters:</strong> {s.headquarters}</div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <a
                    href={s.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-semibold"
                  >
                    <span>Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleOpenInquiry(s, 'mentorship')}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-xs hover:bg-amber-500/30 transition-colors cursor-pointer"
                  >
                    Offer Mentorship
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 5: MY VENTURES & INQUIRIES
      ========================================================================= */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          {/* Sent Inquiries */}
          <div className="p-6 rounded-3xl bg-[#141009]/70 border border-[#594522]/50 space-y-4">
            <h2 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#F5C542]" />
              My Dispatched Inquiries &amp; Applications
            </h2>

            {myVenturesData.my_inquiries.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#8A7E68]">
                You have not submitted any investment tickets or candidate applications yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myVenturesData.my_inquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-[#F4E9CF]">{inq.startup_name}</strong>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                        inq.status === 'connected'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : inq.status === 'reviewed'
                            ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}>
                        {inq.status}
                      </span>
                    </div>
                    <div className="text-xs text-[#F5C542]">Type: {inq.inquiry_type}</div>
                    <p className="text-xs text-[#A89D88] italic">"{inq.message}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Ventures Registered by User */}
          <div className="p-6 rounded-3xl bg-[#141009]/70 border border-[#594522]/50 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                <Rocket className="w-4 h-4 text-[#F5C542]" />
                Ventures Founded by You
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="px-3 py-1.5 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs cursor-pointer"
              >
                + Register Venture
              </button>
            </div>

            {myVenturesData.my_ventures.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#8A7E68]">
                You have not registered any startups in the ecosystem yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myVenturesData.my_ventures.map((v) => (
                  <div key={v.id} className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-[#F4E9CF]">{v.name}</strong>
                      <span className="text-[#F5C542] font-mono">{v.stage}</span>
                    </div>
                    <div className="text-xs text-[#A89D88]">{v.tagline}</div>
                    <div className="flex items-center justify-between text-xs pt-2">
                      <span className="text-emerald-400 font-bold">{v.funding_raised} Raised</span>
                      <span className="text-sky-400 font-bold">{v.inquiries_count} Inquiries Received</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 1: REGISTER STARTUP VENTURE
      ========================================================================= */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl bg-[#141009] border border-[#594522] p-6 sm:p-8 shadow-2xl space-y-6 my-8 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#F4E9CF]">Register Venture in MSGI Guild</h3>
                  <p className="text-xs text-[#A89D88]">Showcase your startup to alumni angel syndicates, co-founders, and students.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateStartup} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#F5C542]">Venture Name *</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. DroneFlow Technologies"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Tagline *</label>
                    <input
                      type="text"
                      required
                      value={formTagline}
                      onChange={(e) => setFormTagline(e.target.value)}
                      placeholder="e.g. Autonomous Aerial Logistics Infrastructure"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Sector / Industry</label>
                    <select
                      value={formIndustry}
                      onChange={(e) => setFormIndustry(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    >
                      <option value="Autonomous Robotics & Supply Chain">Autonomous Robotics & Supply Chain</option>
                      <option value="Enterprise Software & AI">Enterprise Software & AI</option>
                      <option value="HealthTech & Diagnostics">HealthTech & Diagnostics</option>
                      <option value="CleanTech & EV">CleanTech & EV</option>
                      <option value="FinTech & Web3">FinTech & Web3</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Investment Stage</label>
                    <select
                      value={formStage}
                      onChange={(e) => setFormStage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    >
                      <option value="Pre-Seed">Pre-Seed</option>
                      <option value="Seed">Seed</option>
                      <option value="Series A">Series A</option>
                      <option value="MSGI Incubation">MSGI Incubation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Total Capital Raised</label>
                    <input
                      type="text"
                      value={formFundingRaised}
                      onChange={(e) => setFormFundingRaised(e.target.value)}
                      placeholder="e.g. $1,500,000 or ₹2,50,00,000"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Current Valuation</label>
                    <input
                      type="text"
                      value={formValuation}
                      onChange={(e) => setFormValuation(e.target.value)}
                      placeholder="e.g. $12,000,000"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Co-Founders &amp; Key Team</label>
                    <input
                      type="text"
                      value={formCoFounders}
                      onChange={(e) => setFormCoFounders(e.target.value)}
                      placeholder="e.g. Aryan Sen (CTO), Rhea Nair (Head of Product)"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Open Hiring Positions</label>
                    <input
                      type="text"
                      value={formOpenRoles}
                      onChange={(e) => setFormOpenRoles(e.target.value)}
                      placeholder="e.g. Founding Robotics Dev, Next.js Intern"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Official Website</label>
                    <input
                      type="url"
                      value={formWebsite}
                      onChange={(e) => setFormWebsite(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Pitch Deck URL (PDF)</label>
                    <input
                      type="url"
                      value={formPitchDeckUrl}
                      onChange={(e) => setFormPitchDeckUrl(e.target.value)}
                      placeholder="https://storage.msgi.nexus/decks/..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Venture Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Describe your product architecture, target customer problem, traction metrics, and roadmap..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[#594522]/40">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 text-xs text-[#A89D88]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingStartup}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-md cursor-pointer"
                  >
                    {isSubmittingStartup ? 'Registering...' : 'List Venture'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: INQUIRE / INVEST / APPLY MODAL
      ========================================================================= */}
      <AnimatePresence>
        {selectedStartupForInquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl bg-[#141009] border border-[#594522] p-6 shadow-2xl space-y-5 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">Connect with Founders</h3>
                  <p className="text-xs text-[#A89D88]">{selectedStartupForInquiry.name} • {selectedStartupForInquiry.founder_name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStartupForInquiry(null)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitInquiry} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Inquiry Type</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  >
                    <option value="investor_syndicate">Angel Syndicate / Investor Check</option>
                    <option value="cofounder_interest">Co-Founder / Early Team Matching</option>
                    <option value="internship_job">Job / Internship Application</option>
                    <option value="mentorship">Technical Advisory &amp; Mentorship</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Ticket Size / Skills / Contribution *</label>
                  <input
                    type="text"
                    required
                    value={inquiryTicketOrSkills}
                    onChange={(e) => setInquiryTicketOrSkills(e.target.value)}
                    placeholder="e.g. $50,000 Check or Full Stack Next.js + PyTorch"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Message to Founding Team *</label>
                  <textarea
                    required
                    rows={4}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Introduce yourself, your institutional background, and details on how you want to collaborate or invest..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#594522]/40">
                  <button
                    type="button"
                    onClick={() => setSelectedStartupForInquiry(null)}
                    className="px-4 py-2 rounded-xl bg-white/5 text-xs text-[#A89D88]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingInquiry}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-md cursor-pointer"
                  >
                    {isSubmittingInquiry ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: VENTURE BLUEPRINT DETAIL & DECK VIEWER
      ========================================================================= */}
      <AnimatePresence>
        {selectedStartupForDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl bg-[#141009] border border-[#594522] p-6 sm:p-8 shadow-2xl space-y-6 my-8 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={selectedStartupForDetail.logo_url}
                    alt={selectedStartupForDetail.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#594522]"
                  />
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#F4E9CF]">{selectedStartupForDetail.name}</h3>
                    <p className="text-xs text-[#F5C542]">{selectedStartupForDetail.tagline}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStartupForDetail(null)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs leading-relaxed">
                <div>
                  <strong className="text-[#F5C542] block mb-1">Company Overview:</strong>
                  <p className="text-[#C8BDA6]">{selectedStartupForDetail.description}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-black/40 border border-[#594522]/40 text-center">
                  <div>
                    <span className="text-[#8A7E68] text-[10px] uppercase block">Capital Raised</span>
                    <strong className="text-emerald-400 font-mono text-xs">{selectedStartupForDetail.funding_raised}</strong>
                  </div>
                  <div>
                    <span className="text-[#8A7E68] text-[10px] uppercase block">Valuation</span>
                    <strong className="text-[#F4E9CF] font-mono text-xs">{selectedStartupForDetail.valuation || 'Undisclosed'}</strong>
                  </div>
                  <div>
                    <span className="text-[#8A7E68] text-[10px] uppercase block">Stage</span>
                    <strong className="text-[#F5C542] font-mono text-xs">{selectedStartupForDetail.stage}</strong>
                  </div>
                </div>

                <div className="space-y-1.5 p-3 rounded-xl bg-[#0D0A06]/60 border border-[#594522]/30">
                  <div><strong>Founder:</strong> {selectedStartupForDetail.founder_name}</div>
                  {selectedStartupForDetail.co_founders && (
                    <div><strong>Co-Founders &amp; Key Leads:</strong> {selectedStartupForDetail.co_founders}</div>
                  )}
                  <div><strong>Headquarters:</strong> {selectedStartupForDetail.headquarters}</div>
                  {selectedStartupForDetail.incubation_status && (
                    <div><strong>Incubation / Accelerator:</strong> {selectedStartupForDetail.incubation_status}</div>
                  )}
                </div>

                {selectedStartupForDetail.open_roles && selectedStartupForDetail.open_roles.length > 0 && (
                  <div className="space-y-1.5">
                    <strong className="text-sky-400 block">Open Positions:</strong>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedStartupForDetail.open_roles.map((r, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-300 font-semibold text-[10px]">
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3 pt-4 border-t border-[#594522]/40">
                  {selectedStartupForDetail.website && (
                    <a
                      href={selectedStartupForDetail.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-black/60 border border-[#594522] text-[#F4E9CF] hover:border-[#F5C542] text-xs font-semibold flex items-center space-x-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Official Website</span>
                    </a>
                  )}

                  {selectedStartupForDetail.pitch_deck_url && (
                    <a
                      href={selectedStartupForDetail.pitch_deck_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-black/60 border border-[#594522] text-amber-300 hover:text-white text-xs font-semibold flex items-center space-x-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Pitch Deck (PDF)</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const s = selectedStartupForDetail;
                      setSelectedStartupForDetail(null);
                      handleOpenInquiry(s, 'investor_syndicate');
                    }}
                    className="ml-auto px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs"
                  >
                    Contact Founders
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 4: FOUNDER INQUIRIES CONSOLE
      ========================================================================= */}
      <AnimatePresence>
        {selectedStartupForInquiriesList && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl bg-[#141009] border border-[#594522] p-6 sm:p-8 shadow-2xl space-y-6 my-8 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#F4E9CF]">Inquiries Console</h3>
                  <p className="text-xs text-[#A89D88]">{selectedStartupForInquiriesList.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStartupForInquiriesList(null)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isLoadingInquiries ? (
                <div className="py-8 text-center text-xs text-[#8A7E68]">Loading inquiries...</div>
              ) : inquiriesList.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#8A7E68]">
                  No investor or candidate inquiries received yet for this venture.
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {inquiriesList.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <strong className="text-sm font-bold text-[#F4E9CF]">{inq.sender_name}</strong>
                          <span className="text-[10px] font-mono text-[#A89D88]">({inq.sender_role} • {inq.sender_email})</span>
                        </div>
                        <div className="text-xs font-semibold text-[#F5C542]">Type: {inq.inquiry_type}</div>
                        {inq.cheque_size_or_skills && (
                          <div className="text-xs font-mono text-emerald-400">Pledge / Spec: {inq.cheque_size_or_skills}</div>
                        )}
                        <p className="text-xs text-[#C8BDA6] italic">"{inq.message}"</p>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        {inq.status === 'connected' ? (
                          <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-xs border border-emerald-500/30">
                            Connected
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleUpdateInquiryStatus(inq.id, 'connected')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs transition-colors cursor-pointer"
                          >
                            Mark Connected
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
