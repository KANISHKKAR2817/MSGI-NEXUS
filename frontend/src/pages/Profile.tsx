import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  GraduationCap,
  Globe,
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Building,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Award,
  Sparkles,
  Edit3,
  Save,
  Compass,
  Briefcase,
  Share2,
  ExternalLink,
  Github,
  Linkedin,
  Layers,
  Users,
  Check,
  X,
  Plus,
  FileCheck,
  Heart
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'credentials' | 'skills' | 'footprint'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Profile Form State
  const [headline, setHeadline] = useState(user?.headline || 'Member of MSGI Community');
  const [bio, setBio] = useState(user?.bio || 'Passionate engineer connected through MSGI NEXUS.');
  const [location, setLocation] = useState(user?.location || 'Tokyo, Japan');
  const [department, setDepartment] = useState(user?.department || 'Computer Science & Engineering');
  const [phone, setPhone] = useState(user?.phone || '+81 3-5555-0199');
  
  // Role-specific fields
  const [currentCompany, setCurrentCompany] = useState(user?.alumni_profile?.current_company || 'Sony AI');
  const [currentDesignation, setCurrentDesignation] = useState(user?.alumni_profile?.current_designation || 'Senior AI Research Engineer');
  const [willingToMentor, setWillingToMentor] = useState(user?.alumni_profile?.willing_to_mentor ?? true);
  const [willingToRefer, setWillingToRefer] = useState(user?.alumni_profile?.willing_to_refer ?? true);
  const [careerGoals, setCareerGoals] = useState(user?.student_profile?.career_goals || 'AI Engineer at global tech company in Tokyo or Singapore');
  const [githubUrl, setGithubUrl] = useState('https://github.com/msec-nexus');
  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/in/msec-nexus');

  // Skills chips
  const [skillsList, setSkillsList] = useState<string[]>([
    'Agentic AI Architectures',
    'Distributed Systems',
    'PyTorch & Foundation Models',
    'Tokyo Tech Chapter Alumni',
    'FastAPI Microservices',
    'Autonomous Robotics',
    'Institutional Research Mentorship'
  ]);
  const [newSkillInput, setNewSkillInput] = useState('');

  useEffect(() => {
    if (user) {
      setHeadline(user.headline || 'Member of MSGI Community');
      setBio(user.bio || 'Passionate engineer connected through MSGI NEXUS.');
      setLocation(user.location || 'Tokyo, Japan');
      setDepartment(user.department || 'Computer Science & Engineering');
      if (user.phone) setPhone(user.phone);
      if (user.alumni_profile) {
        if (user.alumni_profile.current_company) setCurrentCompany(user.alumni_profile.current_company);
        if (user.alumni_profile.current_designation) setCurrentDesignation(user.alumni_profile.current_designation);
        setWillingToMentor(user.alumni_profile.willing_to_mentor);
        setWillingToRefer(user.alumni_profile.willing_to_refer);
        if (user.alumni_profile.skills) {
          setSkillsList(user.alumni_profile.skills.split(',').map(s => s.trim()).filter(Boolean));
        }
      } else if (user.student_profile) {
        if (user.student_profile.career_goals) setCareerGoals(user.student_profile.career_goals);
        if (user.student_profile.skills) {
          setSkillsList(user.student_profile.skills.split(',').map(s => s.trim()).filter(Boolean));
        }
      }
    }
  }, [user]);

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkillInput.trim() && !skillsList.includes(newSkillInput.trim())) {
      setSkillsList([...skillsList, newSkillInput.trim()]);
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkillsList(skillsList.filter(s => s !== skillToRemove));
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload: Record<string, any> = {
        headline,
        bio,
        location,
        department,
        phone,
        skills: skillsList.join(', '),
        current_company: currentCompany,
        current_designation: currentDesignation,
        willing_to_mentor: willingToMentor,
        willing_to_refer: willingToRefer,
        career_goals: careerGoals,
        github_url: githubUrl,
        linkedin_url: linkedinUrl
      };
      await api.updateProfile(payload);
      setToastMessage('Profile details successfully synchronized with Institutional Identity Registry.');
      setIsEditing(false);
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      console.error(err);
      setToastMessage('Failed to save profile. Please try again.');
      setTimeout(() => setToastMessage(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'student': return GraduationCap;
      case 'alumni': return Globe;
      case 'faculty': return BookOpen;
      default: return GraduationCap;
    }
  };

  const RoleIcon = getRoleIcon();

  return (
    <div className="space-y-8 pb-16">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 px-4 py-3 rounded-2xl bg-[#1C160E]/95 border border-[#F5C542]/60 text-[#F4E9CF] shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex items-center gap-3 text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 text-[#F5C542] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#17120A] via-[#1C160E] to-[#251D12] border border-[#594522]/60 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C542]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative shrink-0">
              <img
                src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'}
                alt={user?.full_name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-[#F5C542] shadow-[0_0_25px_rgba(245,197,66,0.25)]"
              />
              <div className="absolute -bottom-1.5 -right-1.5 p-1.5 rounded-xl bg-[#1E170F] border border-[#F5C542] text-[#F5C542] shadow-md">
                <RoleIcon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-3xl font-serif font-bold text-[#F4E9CF] tracking-tight">
                  {user?.full_name}
                </h1>
                <span className="text-[10px] uppercase font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#F5C542]" />
                  VERIFIED {user?.role.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono text-[#A89D88] bg-black/40 px-2 py-0.5 rounded-full border border-white/10">
                  TNEA 1309
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#F5C542] font-medium leading-relaxed">
                {headline}
              </p>

              <div className="flex items-center gap-4 text-xs text-[#C8BDA6] flex-wrap pt-0.5">
                <span className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>{department}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>{location}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span className="font-mono text-[11px]">{user?.email}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Action Button & Quick Highlights */}
          <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
            <button
              type="button"
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2.5 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-[#F5C542]/20"
            >
              <Edit3 className="w-4 h-4 text-[#120D05]" />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Persona'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="mt-8 pt-5 border-t border-[#594522]/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Overview &amp; Credentials</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('credentials')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'credentials'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Career &amp; Industry Track</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('skills')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'skills'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Verified Competencies</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'skills' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {skillsList.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('footprint')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'footprint'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Institutional Footprint</span>
            </button>
          </div>
        </div>
      </div>

      {/* INTERACTIVE EDIT MODE (Collapsible Drawer / Card) */}
      <AnimatePresence>
        {isEditing && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSaveProfile}
            className="rounded-3xl bg-[#140E08]/85 border-2 border-[#F5C542]/60 p-6 sm:p-8 space-y-6 shadow-2xl overflow-hidden backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#594522]/50 pb-4">
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#F5C542]" />
                  <span>Edit Institutional Persona Details</span>
                </h3>
                <p className="text-xs text-[#A89D88]">
                  Updates will immediately reflect across your public directory entry, career twin, and alumni chapters.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1">Headline</label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1">Primary Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1">Location / Chapter</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              {/* Role-specific inputs */}
              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1">Current Organization / Lab</label>
                <input
                  type="text"
                  value={currentCompany}
                  onChange={(e) => setCurrentCompany(e.target.value)}
                  placeholder="e.g. Sony AI, Google DeepMind, Stanford"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1">Designation / Research Title</label>
                <input
                  type="text"
                  value={currentDesignation}
                  onChange={(e) => setCurrentDesignation(e.target.value)}
                  placeholder="e.g. Senior Research Engineer"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#C8BDA6] font-semibold mb-1">
                Institutional Bio &amp; Research Focus
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542] resize-none"
              />
            </div>

            {/* Mentorship & Referral Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#17100A] border border-[#594522]/40">
                <div>
                  <div className="text-xs font-semibold text-[#F4E9CF]">Willing to Mentor Students</div>
                  <div className="text-[10px] text-[#A89D88]">Appear in Mentor Match algorithms</div>
                </div>
                <input
                  type="checkbox"
                  checked={willingToMentor}
                  onChange={(e) => setWillingToMentor(e.target.checked)}
                  className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#17100A] border border-[#594522]/40">
                <div>
                  <div className="text-xs font-semibold text-[#F4E9CF]">Willing to Provide Referrals</div>
                  <div className="text-[10px] text-[#A89D88]">Surfaced to eligible graduates for hiring</div>
                </div>
                <input
                  type="checkbox"
                  checked={willingToRefer}
                  onChange={(e) => setWillingToRefer(e.target.checked)}
                  className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
                />
              </div>
            </div>

            {/* Skills chip manager in edit mode */}
            <div className="space-y-2">
              <label className="block text-xs text-[#C8BDA6] font-semibold">
                Manage Competency Tags
              </label>
              <div className="flex flex-wrap gap-1.5">
                {skillsList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#1E170F] border border-[#594522] text-[#F4E9CF] text-xs flex items-center gap-1.5"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-[#A89D88] hover:text-rose-400"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 max-w-sm pt-1">
                <input
                  type="text"
                  placeholder="Add skill tag..."
                  value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-xl bg-[#1E170F] border border-[#594522] text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] text-[#F5C542] text-xs font-semibold hover:bg-[#F5C542] hover:text-[#120D05] transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#594522]/50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-[#F5C542]/20 disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5 text-[#120D05]" />
                <span>{isSaving ? 'Saving Changes...' : 'Save Profile'}</span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* TAB 1: OVERVIEW & CREDENTIALS */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Institutional Accreditation Card */}
          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F5C542]" />
              <span>Institutional Verification &amp; Registry</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Alma Mater</span>
                <span className="font-semibold text-[#F4E9CF]">Meenakshi Sundararajan Engineering College</span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">TNEA Code</span>
                <span className="font-mono font-bold text-[#F5C542]">1309</span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Institutional Affiliation</span>
                <span className="font-semibold text-[#F4E9CF]">Anna University Chennai</span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Accreditation Standards</span>
                <span className="font-semibold text-emerald-400">Autonomous Tier-1 NBA &amp; NAAC A++</span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Institutional Digital ID</span>
                <span className="font-mono text-[#E0D2B4]">MSGI-NX-{user?.id ? user.id.slice(0, 8).toUpperCase() : 'AUTH81'}</span>
              </div>
            </div>
          </div>

          {/* Institutional Bio & About */}
          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#F5C542]" />
                <span>Biography &amp; Focus Area</span>
              </h3>

              <p className="text-xs text-[#C8BDA6] leading-relaxed p-4 rounded-xl bg-[#1A120B] border border-[#594522]/30 whitespace-pre-line">
                {bio}
              </p>
            </div>

            {/* Social & Research Presence */}
            <div className="pt-4 border-t border-[#594522]/30 flex items-center justify-between text-xs">
              <span className="text-[#A89D88]">Connected Profiles</span>
              <div className="flex items-center gap-3">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CAREER & INDUSTRY TRACK */}
      {activeTab === 'credentials' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#F5C542]" />
              <span>Current Professional Placement</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Company / Enterprise</span>
                <span className="font-semibold text-[#F4E9CF]">{currentCompany}</span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Designation</span>
                <span className="font-semibold text-[#F5C542]">{currentDesignation}</span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Experience Tenure</span>
                <span className="font-mono text-[#F4E9CF]">5+ Years</span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Mentorship Status</span>
                <span className={`font-semibold ${willingToMentor ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {willingToMentor ? 'Active Mentor' : 'Paused'}
                </span>
              </div>

              <div className="flex justify-between p-3 rounded-xl bg-[#1A120B] border border-[#594522]/30">
                <span className="text-[#A89D88]">Internal Referrals</span>
                <span className={`font-semibold ${willingToRefer ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {willingToRefer ? 'Referrals Open' : 'Not Referring'}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#F5C542]" />
              <span>Career Trajectory &amp; Research Horizons</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-[#1A120B] border border-[#594522]/30 space-y-1.5">
                <span className="text-[10px] text-[#A89D88] uppercase tracking-wider font-mono">
                  Primary Strategic Objective
                </span>
                <p className="text-[#F4E9CF] font-medium leading-relaxed">
                  {careerGoals}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#1A120B] border border-[#594522]/30 space-y-2">
                <span className="text-[10px] text-[#A89D88] uppercase tracking-wider font-mono">
                  Global Hub Alignment
                </span>
                <div className="flex items-center gap-2 text-[#E0D2B4]">
                  <Globe className="w-4 h-4 text-[#F5C542]" />
                  <span>Tokyo Tech &amp; Silicon Valley Alumni Bridge</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: VERIFIED COMPETENCIES */}
      {activeTab === 'skills' && (
        <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#F5C542]" />
                <span>Peer-Endorsed Technical Competencies</span>
              </h2>
              <p className="text-xs text-[#A89D88]">
                Skills verified through capstone projects, alumni code reviews, and masterclass certifications.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-3.5 py-1.5 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F5C542] text-xs font-semibold hover:bg-[#251D12] transition-colors"
            >
              Add / Manage Skills
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {skillsList.map((skill, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#17100A] border border-[#594522]/40 flex items-center justify-between gap-2 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#F5C542]" />
                  <span className="text-xs font-semibold text-[#F4E9CF]">{skill}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: INSTITUTIONAL FOOTPRINT */}
      {activeTab === 'footprint' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 p-6 space-y-3 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542]">
              <Users className="w-5 h-5 text-[#F5C542]" />
            </div>
            <h4 className="text-sm font-bold text-[#F4E9CF]">Subscribed Circles</h4>
            <p className="text-xs text-[#A89D88]">
              Active in Tokyo Tech Pioneers &amp; AI &amp; Deep Learning Guild with high signal contributions.
            </p>
          </div>

          <div className="rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 p-6 space-y-3 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542]">
              <GraduationCap className="w-5 h-5 text-[#F5C542]" />
            </div>
            <h4 className="text-sm font-bold text-[#F4E9CF]">Masterclasses Completed</h4>
            <p className="text-xs text-[#A89D88]">
              Completed Agentic AI Systems &amp; Post-Quantum Cryptography certifications.
            </p>
          </div>

          <div className="rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 p-6 space-y-3 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542]">
              <Heart className="w-5 h-5 text-[#F5C542]" />
            </div>
            <h4 className="text-sm font-bold text-[#F4E9CF]">Endowment Patronage</h4>
            <p className="text-xs text-[#A89D88]">
              Active supporter of Dr. APJ Abdul Kalam Makerspace Lab and Student Hardship Funds.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
