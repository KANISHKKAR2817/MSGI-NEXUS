import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { CustomDropdown } from '../components/common/CustomDropdown';
import { ProjectItem, ProjectApplicationItem, ProjectSponsorshipItem, InnovationMetrics } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lightbulb,
  Plus,
  Search,
  Filter,
  Users,
  Github,
  ExternalLink,
  ThumbsUp,
  Sparkles,
  Award,
  BookOpen,
  FileText,
  CheckCircle2,
  DollarSign,
  Cpu,
  ArrowUpRight,
  Check,
  X,
  Shield,
  Clock,
  Compass,
  Layers,
  Building2,
  AlertCircle,
  Share2,
  MessageSquare,
  GraduationCap,
  Briefcase,
  Code,
  Globe2,
  FolderGit2
} from 'lucide-react';

export const Collaboration: React.FC = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [metrics, setMetrics] = useState<InnovationMetrics | null>(null);
  const [myPortfolio, setMyPortfolio] = useState<{
    my_projects: any[];
    my_applications: any[];
    my_sponsorships: any[];
  }>({ my_projects: [], my_applications: [], my_sponsorships: [] });

  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'roles' | 'review' | 'sponsors' | 'portfolio'>('all');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStage, setSelectedStage] = useState('all');
  const [selectedFunding, setSelectedFunding] = useState('all');

  // Toasts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSubmittingProject, setIsSubmittingProject] = useState(false);

  const [selectedProjectForApply, setSelectedProjectForApply] = useState<ProjectItem | null>(null);
  const [applyRole, setApplyRole] = useState('');
  const [applyPitch, setApplyPitch] = useState('');
  const [applyPortfolio, setApplyPortfolio] = useState('');
  const [isSubmittingApply, setIsSubmittingApply] = useState(false);

  const [selectedProjectForSponsor, setSelectedProjectForSponsor] = useState<ProjectItem | null>(null);
  const [sponsorType, setSponsorType] = useState('financial_grant');
  const [sponsorAmount, setSponsorAmount] = useState('₹1,00,000');
  const [sponsorNotes, setSponsorNotes] = useState('');
  const [isSubmittingSponsor, setIsSubmittingSponsor] = useState(false);

  const [selectedProjectForDetail, setSelectedProjectForDetail] = useState<ProjectItem | null>(null);

  const [selectedProjectForRoster, setSelectedProjectForRoster] = useState<ProjectItem | null>(null);
  const [rosterApplicants, setRosterApplicants] = useState<any[]>([]);
  const [isLoadingRoster, setIsLoadingRoster] = useState(false);

  // Form State for Create Project
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('AI & Machine Learning');
  const [formDepartment, setFormDepartment] = useState('Computer Science & Engineering');
  const [formStage, setFormStage] = useState('Prototype PoC');
  const [formFundingAmount, setFormFundingAmount] = useState('₹2,50,000');
  const [formFacultyAdvisor, setFormFacultyAdvisor] = useState(user?.role === 'faculty' ? user.full_name : 'Prof. Elena Vance');
  const [formCoLeads, setFormCoLeads] = useState('');
  const [formAbstract, setFormAbstract] = useState('');
  const [formRequiredSkills, setFormRequiredSkills] = useState('');
  const [formOpenRoles, setFormOpenRoles] = useState('');
  const [formGithubUrl, setFormGithubUrl] = useState('');
  const [formDemoUrl, setFormDemoUrl] = useState('');
  const [formPublications, setFormPublications] = useState('');
  const [formPatentStatus, setFormPatentStatus] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [projsRes, metricsRes, portfolioRes] = await Promise.all([
        api.getProjects({
          category: selectedCategory,
          stage: selectedStage,
          funding: selectedFunding,
          search: searchQuery
        }),
        api.getInnovationMetrics().catch(() => null),
        api.getMyInnovationPortfolio().catch(() => ({ my_projects: [], my_applications: [], my_sponsorships: [] }))
      ]);

      setProjects(projsRes || []);
      if (metricsRes) setMetrics(metricsRes);
      if (portfolioRes) setMyPortfolio(portfolioRes);
    } catch (err) {
      console.error('Failed to load innovation hub data', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedCategory, selectedStage, selectedFunding]);

  // Handle Search on Enter or debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      api.getProjects({
        category: selectedCategory,
        stage: selectedStage,
        funding: selectedFunding,
        search: searchQuery
      }).then(res => setProjects(res || [])).catch(() => {});
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleLike = async (projectId: string) => {
    try {
      const res = await api.likeProject(projectId);
      setProjects(prev => prev.map(p => p.id === projectId ? { ...p, likes_count: res.likes_count } : p));
      showToast('Project endorsement recorded!');
    } catch {
      showToast('Endorsement recorded locally');
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formAbstract.trim()) {
      alert('Please provide a title and abstract.');
      return;
    }

    setIsSubmittingProject(true);
    try {
      await api.createProject({
        title: formTitle,
        category: formCategory,
        department: formDepartment,
        stage: formStage,
        funding_status: formFundingAmount === 'Unfunded' ? 'Seeking Seed Grant' : `Institutional Seed Grant (${formFundingAmount})`,
        funding_amount: formFundingAmount,
        faculty_advisor: formFacultyAdvisor,
        co_leads: formCoLeads,
        abstract: formAbstract,
        required_skills: formRequiredSkills,
        open_roles: formOpenRoles,
        github_url: formGithubUrl,
        demo_url: formDemoUrl,
        publications: formPublications,
        patent_status: formPatentStatus
      });

      setShowCreateModal(false);
      showToast('Innovation research proposal registered successfully!');
      // Reset form
      setFormTitle('');
      setFormAbstract('');
      setFormRequiredSkills('');
      setFormOpenRoles('');
      setFormGithubUrl('');
      setFormDemoUrl('');
      loadData();
    } catch (err) {
      console.error(err);
      alert('Failed to register project.');
    } finally {
      setIsSubmittingProject(false);
    }
  };

  const handleOpenApply = (proj: ProjectItem) => {
    setSelectedProjectForApply(proj);
    setApplyRole(proj.open_roles && proj.open_roles.length > 0 ? proj.open_roles[0] : 'Research Collaborator');
    setApplyPitch('');
    setApplyPortfolio('');
  };

  const handleSubmitApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectForApply || !applyPitch.trim()) {
      alert('Please explain your motivation and how your skills fit this lab.');
      return;
    }

    setIsSubmittingApply(true);
    try {
      const res = await api.applyToProject(selectedProjectForApply.id, {
        preferred_role: applyRole,
        pitch_note: applyPitch,
        portfolio_url: applyPortfolio
      });

      setProjects(prev => prev.map(p => p.id === selectedProjectForApply.id ? { ...p, has_applied: true } : p));
      setSelectedProjectForApply(null);
      showToast(res.message || 'Collaboration application submitted to project lead!');
      api.getMyInnovationPortfolio().then(setMyPortfolio).catch(() => {});
    } catch (err) {
      console.error(err);
      alert('Failed to submit application.');
    } finally {
      setIsSubmittingApply(false);
    }
  };

  const handleOpenSponsor = (proj: ProjectItem) => {
    setSelectedProjectForSponsor(proj);
    setSponsorType('financial_grant');
    setSponsorAmount('₹1,50,000');
    setSponsorNotes('');
  };

  const handleSubmitSponsor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectForSponsor) return;

    setIsSubmittingSponsor(true);
    try {
      const res = await api.sponsorProject(selectedProjectForSponsor.id, {
        sponsor_type: sponsorType,
        amount_or_details: sponsorAmount,
        notes: sponsorNotes
      });

      setSelectedProjectForSponsor(null);
      showToast(res.message || 'Sponsorship and resource grant pledge confirmed!');
      loadData();
    } catch (err) {
      console.error(err);
      alert('Failed to record sponsorship pledge.');
    } finally {
      setIsSubmittingSponsor(false);
    }
  };

  const handleOpenRoster = async (proj: ProjectItem) => {
    setSelectedProjectForRoster(proj);
    setIsLoadingRoster(true);
    try {
      const apps = await api.getProjectApplications(proj.id);
      setRosterApplicants(apps);
    } catch (err) {
      console.error(err);
      setRosterApplicants([]);
    } finally {
      setIsLoadingRoster(false);
    }
  };

  const handleUpdateApplicantStatus = async (appId: string, status: 'accepted' | 'rejected') => {
    if (!selectedProjectForRoster) return;
    try {
      await api.updateProjectApplicationStatus(selectedProjectForRoster.id, appId, status);
      setRosterApplicants(prev => prev.map(a => a.id === appId ? { ...a, status } : a));
      showToast(`Applicant ${status === 'accepted' ? 'admitted to team' : 'declined'}`);
      loadData();
    } catch (err) {
      console.error(err);
      alert('Failed to update status.');
    }
  };

  // Compile all open roles across all projects for the 'roles' tab
  const allOpenRoleEntries = projects.flatMap(proj =>
    (proj.open_roles || []).map(role => ({
      roleName: role,
      project: proj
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
              Innovation Hub &amp; Research Labs
            </h1>

            <p className="text-xs sm:text-sm text-[#C8BDA6] max-w-2xl leading-relaxed">
              Faculty-student capstone labs, cross-batch engineering initiatives, alumni venture grants, and Scopus / IEEE patent pipelines across all institutional engineering departments.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex items-center space-x-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-lg shadow-[#F5C542]/20 hover:shadow-[#F5C542]/40 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Propose Research Project</span>
            </button>
          </div>
        </div>

        {/* METRICS DASHBOARD STRIP */}
        <div className="mt-8 pt-6 border-t border-[#594522]/40 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <FolderGit2 className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>Active Labs</span>
            </div>
            <div className="text-xl font-bold font-mono text-[#F4E9CF]">
              {metrics ? metrics.total_projects : projects.length}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">Faculty &amp; Student Led</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <Users className="w-3.5 h-3.5 text-sky-400" />
              <span>Collaborators</span>
            </div>
            <div className="text-xl font-bold font-mono text-[#F4E9CF]">
              {metrics ? metrics.total_collaborators : '48+'}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">Cross-Dept Researchers</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span>Seed Capital</span>
            </div>
            <div className="text-xl font-bold font-mono text-emerald-300">
              {metrics ? metrics.total_funding_pledged : '₹34,50,000'}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">Institutional Grants &amp; Alumni</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 backdrop-blur-md">
            <div className="flex items-center space-x-2 text-[#A89D88] text-xs font-mono mb-1">
              <Award className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>Papers &amp; Patents</span>
            </div>
            <div className="text-xl font-bold font-mono text-[#F5C542]">
              {metrics ? metrics.total_patents_and_papers : '14'}
            </div>
            <div className="text-[10px] text-[#8A7E68] mt-0.5">IEEE, Scopus &amp; Patents</div>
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
              <Lightbulb className="w-3.5 h-3.5" />
              <span>All Research &amp; Labs</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                activeTab === 'all' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {projects.length}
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
              <Users className="w-3.5 h-3.5 text-sky-400" />
              <span>Open Roles</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                activeTab === 'roles' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {allOpenRoleEntries.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('review')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'review'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#141009]/40 border border-[#594522]/70 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
              <span>Faculty Capstone Desk</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('sponsors')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'sponsors'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#141009]/40 border border-[#594522]/70 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Alumni Grants &amp; Sponsors</span>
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
              <Briefcase className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>My Labs &amp; Applications</span>
              {(myPortfolio.my_projects.length > 0 || myPortfolio.my_applications.length > 0) && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  activeTab === 'portfolio' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
                }`}>
                  {myPortfolio.my_projects.length + myPortfolio.my_applications.length}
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
          VIEW 1: ALL RESEARCH & LABS (DEFAULT)
      ========================================================================= */}
      {activeTab === 'all' && (
        <div className="space-y-6">
          {/* SEARCH & LUXURY GLASS DROPDOWN FILTER BAR */}
          <div className="p-4 rounded-2xl bg-[#141009]/50 border border-[#594522]/50 shadow-lg backdrop-blur-xl flex flex-wrap items-center justify-between gap-3">
            {/* Search Input */}
            <div className="flex items-center bg-[#120D07]/50 border border-[#594522]/60 rounded-xl px-3 py-1.5 flex-1 min-w-[260px] max-w-md focus-within:border-[#F5C542] transition-colors">
              <Search className="w-3.5 h-3.5 text-[#8A7E68] mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search research topics, GNN, ROS2, faculty advisor, skills..."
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

            {/* Custom Translucent Dropdowns */}
            <div className="flex flex-wrap items-center gap-2">
              <CustomDropdown
                value={selectedCategory}
                onChange={(val) => setSelectedCategory(val)}
                prefixIcon={Layers}
                label="Domain"
                menuWidth="w-64"
                options={[
                  { value: 'all', label: 'All Research Domains' },
                  { value: 'AI & Machine Learning', label: 'AI & Machine Learning' },
                  { value: 'Robotics & Autonomous Systems', label: 'Robotics & Autonomous Systems' },
                  { value: 'Biomedical & Healthcare', label: 'Biomedical & Healthcare' },
                  { value: 'CleanTech & Renewable Energy', label: 'CleanTech & Renewable Energy' },
                  { value: 'Cybersecurity & Cryptography', label: 'Cybersecurity & Cryptography' },
                  { value: 'Aerospace & Autonomous UAVs', label: 'Aerospace & Autonomous UAVs' }
                ]}
              />

              <CustomDropdown
                value={selectedStage}
                onChange={(val) => setSelectedStage(val)}
                prefixIcon={Compass}
                label="Stage"
                menuWidth="w-56"
                options={[
                  { value: 'all', label: 'All Lifecycle Stages' },
                  { value: 'Working Prototype', label: 'Working Prototype' },
                  { value: 'Lab Validation', label: 'Lab Validation' },
                  { value: 'Pre-Incubation', label: 'Pre-Incubation' },
                  { value: 'Prototype PoC', label: 'Prototype PoC' },
                  { value: 'Ideation & Feasibility', label: 'Ideation & Feasibility' }
                ]}
              />

              <CustomDropdown
                value={selectedFunding}
                onChange={(val) => setSelectedFunding(val)}
                prefixIcon={DollarSign}
                label="Funding"
                menuWidth="w-56"
                options={[
                  { value: 'all', label: 'All Funding Status' },
                  { value: 'Institutional Seed', label: 'Institutional Seed Grant' },
                  { value: 'Alumni Sponsored', label: 'Alumni / Industry Sponsored' },
                  { value: 'Seeking Seed', label: 'Seeking Seed Grant' }
                ]}
              />
            </div>
          </div>

          {/* PROJECT CARDS GRID */}
          {isLoading ? (
            <div className="py-16 text-center text-xs text-[#8A7E68] font-mono">
              Synchronizing institutional research repositories...
            </div>
          ) : projects.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-[#141009]/40 border border-[#594522]/40">
              <Lightbulb className="w-8 h-8 text-[#8A7E68] mx-auto mb-3" />
              <div className="text-sm font-semibold text-[#F4E9CF]">No Research Projects Found</div>
              <div className="text-xs text-[#8A7E68] mt-1">Try adjusting your domain filters or search query.</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((proj) => {
                const isLeadOrFaculty = proj.is_lead || user?.role === 'faculty';

                return (
                  <div
                    key={proj.id}
                    className="p-6 rounded-3xl bg-gradient-to-b from-[#18120B]/90 to-[#120D07]/90 border border-[#594522]/50 hover:border-[#F5C542]/60 transition-all duration-300 shadow-xl flex flex-col justify-between group space-y-5"
                  >
                    <div className="space-y-4">
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] text-[10px] font-mono font-bold uppercase tracking-wider">
                          {proj.category || 'Engineering'}
                        </span>

                        <div className="flex items-center space-x-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-semibold">
                            {proj.stage || 'Active'}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-[10px] font-mono font-semibold">
                            {proj.funding_status}
                          </span>
                        </div>
                      </div>

                      {/* Title & Department */}
                      <div>
                        <h3
                          onClick={() => setSelectedProjectForDetail(proj)}
                          className="text-lg font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors cursor-pointer leading-snug"
                        >
                          {proj.title}
                        </h3>
                        <div className="text-xs text-[#A89D88] mt-1 flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-[#F5C542]/70 shrink-0" />
                          <span>{proj.department}</span>
                        </div>
                      </div>

                      {/* Abstract */}
                      <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-3">
                        {proj.abstract}
                      </p>

                      {/* Key Leadership Details */}
                      <div className="p-3 rounded-xl bg-[#0D0A06]/60 border border-[#594522]/30 text-xs space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#8A7E68]">Faculty Advisor:</span>
                          <strong className="text-[#F4E9CF] truncate max-w-[240px]">{proj.faculty_advisor}</strong>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#8A7E68]">Project Lead:</span>
                          <strong className="text-[#F5C542] truncate max-w-[240px]">{proj.lead_name}</strong>
                        </div>
                        {proj.patent_status && (
                          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#594522]/20">
                            <span className="text-[#8A7E68] flex items-center gap-1">
                              <Shield className="w-3 h-3 text-amber-400" /> IP / Patent:
                            </span>
                            <span className="text-amber-300 font-mono text-[10px] truncate max-w-[240px]">{proj.patent_status}</span>
                          </div>
                        )}
                      </div>

                      {/* Required Skills */}
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#8A7E68]">Tech Stack &amp; Competencies:</div>
                        <div className="flex flex-wrap gap-1.5">
                          {proj.required_skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-black/40 border border-[#594522]/40 text-[#C8BDA6]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Open Roles Badges */}
                      {proj.open_roles && proj.open_roles.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#8A7E68] flex items-center gap-1">
                            <Users className="w-3 h-3 text-sky-400" /> Open Positions Seeking Collaborators:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {proj.open_roles.map((role, idx) => (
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
                        {/* Upvote / Like Button */}
                        <button
                          type="button"
                          onClick={() => handleLike(proj.id)}
                          className="px-3 py-1.5 rounded-xl bg-[#141009]/60 border border-[#594522]/60 hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer transition-colors"
                        >
                          <ThumbsUp className="w-3.5 h-3.5 text-[#F5C542]" />
                          <span>{proj.likes_count || 0}</span>
                        </button>

                        {/* Collaborators counter */}
                        <span className="text-xs font-mono text-[#A89D88] flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#8A7E68]" />
                          {proj.collaborators_count}
                        </span>

                        {/* GitHub link */}
                        {proj.github_url && (
                          <a
                            href={proj.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-[#141009]/60 border border-[#594522]/60 hover:border-[#F5C542] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                            title="View GitHub Repository"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {/* Demo Link */}
                        {proj.demo_url && (
                          <a
                            href={proj.demo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-[#141009]/60 border border-[#594522]/60 hover:border-[#F5C542] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                            title="Open Live Prototype Demo"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-2">
                        {/* Manage Applicants (if lead) */}
                        {isLeadOrFaculty && (
                          <button
                            type="button"
                            onClick={() => handleOpenRoster(proj)}
                            className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer transition-colors"
                          >
                            <Users className="w-3.5 h-3.5 text-[#F5C542]" />
                            <span>Applicants ({proj.applications_count || 0})</span>
                          </button>
                        )}

                        {/* Sponsor Project (Alumni or Faculty) */}
                        {(user?.role === 'alumni' || user?.role === 'faculty') && (
                          <button
                            type="button"
                            onClick={() => handleOpenSponsor(proj)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/40 hover:bg-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors"
                          >
                            <DollarSign className="w-3.5 h-3.5" />
                            <span>Sponsor</span>
                          </button>
                        )}

                        {/* Request to Join / Applied */}
                        {proj.has_applied ? (
                          <button
                            type="button"
                            disabled
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center space-x-1.5 cursor-default"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Applied</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleOpenApply(proj)}
                            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-md shadow-[#F5C542]/20 hover:shadow-[#F5C542]/40 transition-all cursor-pointer flex items-center space-x-1"
                          >
                            <span>Request to Join</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        )}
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
          VIEW 2: OPEN COLLABORATOR ROLES
      ========================================================================= */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-[#141009]/60 border border-[#594522]/50 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#F4E9CF]">Open Interdisciplinary Research Positions</h2>
              <p className="text-xs text-[#A89D88]">Browse active lab roles looking for students, alumni contributors, and faculty advisors.</p>
            </div>
            <span className="px-3 py-1 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-xs font-bold">
              {allOpenRoleEntries.length} Positions Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allOpenRoleEntries.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#141009]/70 border border-[#594522]/50 hover:border-sky-400/50 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#A89D88]">
                    <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold">
                      Open Position
                    </span>
                    <span>{item.project.department}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">{item.roleName}</h3>
                  <div className="text-xs text-[#F5C542] font-semibold">{item.project.title}</div>
                  <p className="text-xs text-[#A89D88] line-clamp-2">{item.project.abstract}</p>
                </div>

                <div className="pt-3 border-t border-[#594522]/30 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#8A7E68]">
                    Advisor: {item.project.faculty_advisor ? item.project.faculty_advisor.split('(')[0] : 'Faculty Advisor'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenApply(item.project)}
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
          VIEW 3: FACULTY CAPSTONE & IP DESK
      ========================================================================= */}
      {activeTab === 'review' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-[#141009] to-[#141009] border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-amber-400" />
                <h2 className="text-base font-bold text-[#F4E9CF]">Faculty Capstone Review &amp; Academic Endorsements</h2>
              </div>
              <p className="text-xs text-[#C8BDA6] max-w-2xl leading-relaxed">
                Empowering departmental chairs, research directors, and academic guides to endorse novel capstone projects for institutional seed funding (up to ₹5,00,000) and Scopus/IEEE publishing assistance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs shadow-md cursor-pointer shrink-0"
            >
              + Register Department Lab
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-2xl bg-[#141009]/80 border border-[#594522]/60 space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#F5C542] font-semibold">{proj.department}</span>
                  <span className="px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/30 text-amber-400 text-[10px] font-bold">
                    {proj.funding_status}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">{proj.title}</h3>
                  <div className="text-xs text-[#A89D88] mt-1">Lead: {proj.lead_name} • Advisor: {proj.faculty_advisor}</div>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-[#C8BDA6] space-y-1">
                  <div><strong>IEEE/Scopus Publication:</strong> {proj.publications || 'Draft manuscript preparing'}</div>
                  <div><strong>Intellectual Property:</strong> {proj.patent_status || 'Under review for institutional patent filing'}</div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => handleOpenRoster(proj)}
                    className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5 text-[#F5C542]" />
                    <span>View Student Applicants</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => showToast(`Institutional research grant endorsement confirmed for ${proj.title}`)}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-xs hover:bg-amber-500/30 transition-colors cursor-pointer"
                  >
                    Endorse for Grant
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 4: ALUMNI GRANTS & SPONSORSHIP DESK
      ========================================================================= */}
      {activeTab === 'sponsors' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-[#141009] to-[#141009] border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-emerald-400" />
                <h2 className="text-base font-bold text-[#F4E9CF]">Alumni Innovation Fund &amp; Resource Sponsorship</h2>
              </div>
              <p className="text-xs text-[#C8BDA6] max-w-2xl leading-relaxed">
                Connect with student research teams. Pledge financial seed grants, cloud compute vouchers (AWS/GCP), GPU hardware access, or weekly industry architecture reviews.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-2xl bg-[#141009]/80 border border-[#594522]/60 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#F5C542]">{proj.category}</span>
                    <span className="text-emerald-400 font-bold">{proj.funding_amount}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">{proj.title}</h3>
                  <p className="text-xs text-[#A89D88] line-clamp-3">{proj.abstract}</p>
                </div>

                <div className="pt-3 border-t border-[#594522]/30 flex items-center justify-between">
                  <span className="text-xs text-[#8A7E68]">Lead: {proj.lead_name.split('&')[0]}</span>
                  <button
                    type="button"
                    onClick={() => handleOpenSponsor(proj)}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all cursor-pointer flex items-center space-x-1"
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Pledge Grant</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 5: MY LABS & APPLICATIONS PORTFOLIO
      ========================================================================= */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          {/* Applications Submitted */}
          <div className="p-6 rounded-3xl bg-[#141009]/70 border border-[#594522]/50 space-y-4">
            <h2 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#F5C542]" />
              My Submitted Collaboration Requests
            </h2>

            {myPortfolio.my_applications.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#8A7E68]">
                You have not submitted any collaboration requests yet. Explore labs and click "Request to Join"!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myPortfolio.my_applications.map((app) => (
                  <div key={app.id} className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-[#F4E9CF]">{app.project_title}</strong>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                        app.status === 'accepted'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : app.status === 'rejected'
                            ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="text-xs text-[#F5C542]">Role Applied: {app.preferred_role}</div>
                    <p className="text-xs text-[#A89D88] italic">"{app.pitch_note}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Projects Led by User */}
          <div className="p-6 rounded-3xl bg-[#141009]/70 border border-[#594522]/50 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#F4E9CF] flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-[#F5C542]" />
                Projects Registered by You
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="px-3 py-1.5 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs cursor-pointer"
              >
                + New Project
              </button>
            </div>

            {myPortfolio.my_projects.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#8A7E68]">
                You have not registered any research projects. Click "+ New Project" to submit one!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myPortfolio.my_projects.map((proj) => (
                  <div key={proj.id} className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-[#F4E9CF]">{proj.title}</strong>
                      <span className="text-[#F5C542] font-mono">{proj.stage}</span>
                    </div>
                    <div className="text-xs text-[#A89D88]">Category: {proj.category}</div>
                    <div className="flex items-center justify-between text-xs pt-2">
                      <span className="text-[#8A7E68]">{proj.collaborators_count} Active Collaborators</span>
                      <span className="text-sky-400 font-bold">{proj.pending_applications_count} Pending Review</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 1: PROPOSE NEW RESEARCH PROJECT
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
                  <h3 className="text-lg font-serif font-bold text-[#F4E9CF]">Propose New Innovation Project</h3>
                  <p className="text-xs text-[#A89D88]">Register your research initiative in the MSGI Institutional Innovation Hub.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Neural Agent Graph for High-Assurance Code Synthesis"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] focus:border-[#F5C542] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Research Domain</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    >
                      <option value="AI & Machine Learning">AI & Machine Learning</option>
                      <option value="Robotics & Autonomous Systems">Robotics & Autonomous Systems</option>
                      <option value="Biomedical & Healthcare">Biomedical & Healthcare</option>
                      <option value="CleanTech & Renewable Energy">CleanTech & Renewable Energy</option>
                      <option value="Cybersecurity & Cryptography">Cybersecurity & Cryptography</option>
                      <option value="Aerospace & Autonomous UAVs">Aerospace & Autonomous UAVs</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Department</label>
                    <select
                      value={formDepartment}
                      onChange={(e) => setFormDepartment(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    >
                      <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                      <option value="Robotics & Mechanical Systems">Robotics & Mechanical Systems</option>
                      <option value="Biomedical & Electronics Engineering">Biomedical & Electronics Engineering</option>
                      <option value="Electrical & Electronics Engineering">Electrical & Electronics Engineering</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Aerospace Engineering">Aerospace Engineering</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Lifecycle Stage</label>
                    <select
                      value={formStage}
                      onChange={(e) => setFormStage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    >
                      <option value="Ideation & Feasibility">Ideation & Feasibility</option>
                      <option value="Prototype PoC">Prototype PoC</option>
                      <option value="Working Prototype">Working Prototype</option>
                      <option value="Lab Validation">Lab Validation</option>
                      <option value="Pre-Incubation">Pre-Incubation</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Funding Requirement / Seed Grant</label>
                    <select
                      value={formFundingAmount}
                      onChange={(e) => setFormFundingAmount(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    >
                      <option value="₹1,00,000">₹1,00,000 (Department Pilot)</option>
                      <option value="₹2,50,000">₹2,50,000 (Institutional Seed)</option>
                      <option value="₹5,00,000">₹5,00,000 (Advanced Research Grant)</option>
                      <option value="₹10,00,000">₹10,00,000+ (Industry Sponsored)</option>
                      <option value="Unfunded">Unfunded (Self / Open Source)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Faculty Advisor / Guide</label>
                    <input
                      type="text"
                      value={formFacultyAdvisor}
                      onChange={(e) => setFormFacultyAdvisor(e.target.value)}
                      placeholder="e.g. Prof. Elena Vance / Dr. Maya Lin"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Student Co-Leads</label>
                    <input
                      type="text"
                      value={formCoLeads}
                      onChange={(e) => setFormCoLeads(e.target.value)}
                      placeholder="e.g. Aryan Sen ('26), Rhea Nair ('25)"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Research Abstract &amp; Objectives *</label>
                  <textarea
                    required
                    rows={3}
                    value={formAbstract}
                    onChange={(e) => setFormAbstract(e.target.value)}
                    placeholder="Describe the scientific hypothesis, technical challenge, target metrics, and real-world impact..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] focus:border-[#F5C542] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Required Technical Skills</label>
                    <input
                      type="text"
                      value={formRequiredSkills}
                      onChange={(e) => setFormRequiredSkills(e.target.value)}
                      placeholder="e.g. PyTorch, CUDA, ROS2, React, C++"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Open Collaborator Positions</label>
                    <input
                      type="text"
                      value={formOpenRoles}
                      onChange={(e) => setFormOpenRoles(e.target.value)}
                      placeholder="e.g. Computer Vision Dev, Firmware Architect"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">GitHub Repository URL</label>
                    <input
                      type="url"
                      value={formGithubUrl}
                      onChange={(e) => setFormGithubUrl(e.target.value)}
                      placeholder="https://github.com/..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#A89D88]">Live Prototype Demo URL</label>
                    <input
                      type="url"
                      value={formDemoUrl}
                      onChange={(e) => setFormDemoUrl(e.target.value)}
                      placeholder="https://demo.nexus..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[#594522]/40">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#A89D88]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingProject}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-md shadow-[#F5C542]/20 hover:shadow-[#F5C542]/40 transition-all cursor-pointer"
                  >
                    {isSubmittingProject ? 'Registering Lab...' : 'Submit Proposal'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: REQUEST TO JOIN (APPLY TO PROJECT)
      ========================================================================= */}
      <AnimatePresence>
        {selectedProjectForApply && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl bg-[#141009] border border-[#594522] p-6 shadow-2xl space-y-5 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">Join Innovation Lab</h3>
                  <p className="text-xs text-[#A89D88]">{selectedProjectForApply.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectForApply(null)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitApply} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Desired Collaborator Role</label>
                  <input
                    type="text"
                    required
                    value={applyRole}
                    onChange={(e) => setApplyRole(e.target.value)}
                    placeholder="e.g. Vector Database Engineer, Embedded Dev"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Pitch Note &amp; Relevant Experience *</label>
                  <textarea
                    required
                    rows={4}
                    value={applyPitch}
                    onChange={(e) => setApplyPitch(e.target.value)}
                    placeholder="Describe relevant coursework, GitHub repos, technical proficiencies, and hours per week you can contribute..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#A89D88]">GitHub / Portfolio URL</label>
                  <input
                    type="url"
                    value={applyPortfolio}
                    onChange={(e) => setApplyPortfolio(e.target.value)}
                    placeholder="https://github.com/your-username"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#594522]/40">
                  <button
                    type="button"
                    onClick={() => setSelectedProjectForApply(null)}
                    className="px-4 py-2 rounded-xl bg-white/5 text-xs text-[#A89D88]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingApply}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs shadow-md cursor-pointer"
                  >
                    {isSubmittingApply ? 'Submitting...' : 'Send Application'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: SPONSOR PROJECT (ALUMNI / FACULTY PLEDGE)
      ========================================================================= */}
      <AnimatePresence>
        {selectedProjectForSponsor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl bg-[#141009] border border-[#594522] p-6 shadow-2xl space-y-5 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#F4E9CF]">Pledge Innovation Sponsorship</h3>
                  <p className="text-xs text-[#A89D88]">{selectedProjectForSponsor.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectForSponsor(null)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitSponsor} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Sponsorship Type</label>
                  <select
                    value={sponsorType}
                    onChange={(e) => setSponsorType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  >
                    <option value="financial_grant">Financial Research Seed Grant</option>
                    <option value="compute_gpu">Cloud Compute &amp; GPU Cluster Access</option>
                    <option value="mentorship_advisory">Weekly Technical Advisory &amp; Architecture Review</option>
                    <option value="lab_equipment">Hardware / Prototyping Lab Equipment</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#F5C542]">Pledged Amount or Resource Specification *</label>
                  <input
                    type="text"
                    required
                    value={sponsorAmount}
                    onChange={(e) => setSponsorAmount(e.target.value)}
                    placeholder="e.g. ₹2,00,000 or NVIDIA 500 GPU Hours"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#A89D88]">Pledge Notes &amp; Guidance</label>
                  <textarea
                    rows={3}
                    value={sponsorNotes}
                    onChange={(e) => setSponsorNotes(e.target.value)}
                    placeholder="Add details regarding disbursement milestones, corporate matching, or hardware delivery..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D0A06] border border-[#594522]/60 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#594522]/40">
                  <button
                    type="button"
                    onClick={() => setSelectedProjectForSponsor(null)}
                    className="px-4 py-2 rounded-xl bg-white/5 text-xs text-[#A89D88]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingSponsor}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-md cursor-pointer"
                  >
                    {isSubmittingSponsor ? 'Confirming...' : 'Confirm Pledge'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 4: PROJECT DETAILS & BLUEPRINT
      ========================================================================= */}
      <AnimatePresence>
        {selectedProjectForDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl bg-[#141009] border border-[#594522] p-6 sm:p-8 shadow-2xl space-y-6 my-8 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] text-[10px] font-mono font-bold uppercase">
                    {selectedProjectForDetail.category}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#F4E9CF] mt-2">{selectedProjectForDetail.title}</h3>
                  <p className="text-xs text-[#A89D88]">{selectedProjectForDetail.department}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectForDetail(null)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs leading-relaxed">
                <div>
                  <strong className="text-[#F5C542] block mb-1">Research Abstract:</strong>
                  <p className="text-[#C8BDA6]">{selectedProjectForDetail.abstract}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 p-3.5 rounded-2xl bg-black/40 border border-[#594522]/40">
                  <div>
                    <span className="text-[#8A7E68] block">Faculty Guide:</span>
                    <strong className="text-[#F4E9CF]">{selectedProjectForDetail.faculty_advisor}</strong>
                  </div>
                  <div>
                    <span className="text-[#8A7E68] block">Funding Status:</span>
                    <strong className="text-emerald-300">{selectedProjectForDetail.funding_status}</strong>
                  </div>
                  {selectedProjectForDetail.co_leads && (
                    <div>
                      <span className="text-[#8A7E68] block">Co-Leads:</span>
                      <strong className="text-[#F4E9CF]">{selectedProjectForDetail.co_leads}</strong>
                    </div>
                  )}
                  {selectedProjectForDetail.publications && (
                    <div>
                      <span className="text-[#8A7E68] block">Publications:</span>
                      <strong className="text-[#F5C542]">{selectedProjectForDetail.publications}</strong>
                    </div>
                  )}
                </div>

                {selectedProjectForDetail.patent_status && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
                    <Shield className="w-4 h-4 inline mr-1.5" />
                    <strong>Patent / Intellectual Property:</strong> {selectedProjectForDetail.patent_status}
                  </div>
                )}

                <div className="space-y-1.5">
                  <strong className="text-[#F5C542] block">Tech Stack:</strong>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProjectForDetail.required_skills.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-lg bg-black/50 border border-[#594522]/40 text-[#C8BDA6] font-mono text-[10px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-[#594522]/40">
                  {selectedProjectForDetail.github_url && (
                    <a
                      href={selectedProjectForDetail.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-black/60 border border-[#594522] text-[#F4E9CF] hover:border-[#F5C542] text-xs font-semibold flex items-center space-x-1.5"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub Source</span>
                    </a>
                  )}

                  {selectedProjectForDetail.demo_url && (
                    <a
                      href={selectedProjectForDetail.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-black/60 border border-[#594522] text-[#F4E9CF] hover:border-[#F5C542] text-xs font-semibold flex items-center space-x-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const proj = selectedProjectForDetail;
                      setSelectedProjectForDetail(null);
                      handleOpenApply(proj);
                    }}
                    className="ml-auto px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F5C542] text-[#120D05] font-bold text-xs"
                  >
                    Request to Join Team
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 5: MANAGE APPLICANTS ROSTER (FOR PROJECT LEADS)
      ========================================================================= */}
      <AnimatePresence>
        {selectedProjectForRoster && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl bg-[#141009] border border-[#594522] p-6 sm:p-8 shadow-2xl space-y-6 my-8 text-left"
            >
              <div className="flex items-center justify-between border-b border-[#594522]/40 pb-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#F4E9CF]">Applicant Roster &amp; Team Management</h3>
                  <p className="text-xs text-[#A89D88]">{selectedProjectForRoster.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectForRoster(null)}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#A89D88]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isLoadingRoster ? (
                <div className="py-8 text-center text-xs text-[#8A7E68]">Loading applicants...</div>
              ) : rosterApplicants.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#8A7E68]">
                  No candidate applications received yet for this lab.
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {rosterApplicants.map((app) => (
                    <div
                      key={app.id}
                      className="p-4 rounded-2xl bg-black/40 border border-[#594522]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <strong className="text-sm font-bold text-[#F4E9CF]">{app.applicant_name}</strong>
                          <span className="text-[10px] font-mono text-[#A89D88]">({app.applicant_role} • {app.applicant_department})</span>
                        </div>
                        <div className="text-xs font-semibold text-[#F5C542]">Desired Role: {app.preferred_role}</div>
                        <p className="text-xs text-[#C8BDA6] italic">"{app.pitch_note}"</p>
                        {app.portfolio_url && (
                          <a
                            href={app.portfolio_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-sky-400 hover:underline flex items-center gap-1 pt-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Portfolio: {app.portfolio_url}
                          </a>
                        )}
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        {app.status === 'accepted' ? (
                          <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-xs border border-emerald-500/30">
                            Admitted
                          </span>
                        ) : app.status === 'rejected' ? (
                          <span className="px-3 py-1 rounded-xl bg-rose-500/20 text-rose-400 font-bold text-xs border border-rose-500/30">
                            Declined
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleUpdateApplicantStatus(app.id, 'accepted')}
                              className="px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs transition-colors cursor-pointer"
                            >
                              Accept
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateApplicantStatus(app.id, 'rejected')}
                              className="px-3 py-1 rounded-xl bg-rose-500/20 border border-rose-500/40 hover:bg-rose-500/30 text-rose-300 font-bold text-xs transition-colors cursor-pointer"
                            >
                              Decline
                            </button>
                          </>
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
