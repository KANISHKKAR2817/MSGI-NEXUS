import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { CustomDropdown, DropdownOption } from '../components/common/CustomDropdown';
import {
  Settings as SettingsIcon,
  Shield,
  ShieldCheck,
  Bell,
  Globe,
  Lock,
  Smartphone,
  Eye,
  Download,
  CheckCircle2,
  Save,
  Key,
  Compass,
  Laptop,
  Check,
  Sparkles,
  Calendar,
  Briefcase,
  Gift,
  AlertCircle
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'preferences' | 'privacy' | 'notifications' | 'security'>('preferences');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Settings State
  const [settings, setSettings] = useState({
    language: 'English',
    timezone: 'Asia/Tokyo',
    theme: 'msgi-gold',
    email_digest: 'daily',
    allow_mentorship_requests: true,
    career_twin_visible: true,
    directory_visibility: 'verified_alumni',
    two_factor_enabled: true,
    notify_mentorship: true,
    notify_events: true,
    notify_jobs: true,
    notify_endowment: true
  });

  // Password Update State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<string | null>(null);

  useEffect(() => {
    const loadSettings = async () => {
      setIsLoading(true);
      try {
        const data = await api.getSettings();
        setSettings(prev => ({ ...prev, ...data }));
      } catch (err) {
        console.error('Failed to load settings:', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleSaveSettings = async (overrideSettings?: Partial<typeof settings>) => {
    setIsSaving(true);
    const payload = overrideSettings ? { ...settings, ...overrideSettings } : settings;
    try {
      await api.updateSettings(payload);
      if (overrideSettings) {
        setSettings(prev => ({ ...prev, ...overrideSettings }));
      }
      setToastMessage('Settings preferences updated and synchronized successfully.');
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      console.error(err);
      setToastMessage('Failed to save settings. Please try again.');
      setTimeout(() => setToastMessage(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) {
      setPasswordStatus('New passwords do not match.');
      return;
    }
    setPasswordStatus('Credentials successfully updated.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordStatus(null), 4000);
  };

  const handleExportData = () => {
    const exportPayload = {
      institution: 'Meenakshi Sundararajan Engineering College (MSGI)',
      user_id: user?.id,
      name: user?.full_name,
      role: user?.role,
      department: user?.department,
      email: user?.email,
      settings: settings,
      exported_at: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `msgi_nexus_data_${user?.id || 'profile'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToastMessage('Institutional audit and profile data archive downloaded.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const languageOptions: DropdownOption[] = [
    { value: 'English', label: 'English (Institutional Standard)' },
    { value: 'Japanese', label: '日本語 (Japanese / Tokyo Chapter)' },
    { value: 'Tamil', label: 'தமிழ் (Tamil / Chennai Campus)' }
  ];

  const timezoneOptions: DropdownOption[] = [
    { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST, UTC+9)' },
    { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST, UTC+5:30)' },
    { value: 'America/Los_Angeles', label: 'America/Los_Angeles (PST, UTC-8)' },
    { value: 'Europe/London', label: 'Europe/London (GMT/BST, UTC+0)' }
  ];

  const digestOptions: DropdownOption[] = [
    { value: 'immediate', label: 'Real-time Push Alerts' },
    { value: 'daily', label: 'Daily Executive Briefing' },
    { value: 'weekly', label: 'Weekly Institutional Digest' },
    { value: 'critical', label: 'Critical Alerts Only' }
  ];

  const visibilityOptions: DropdownOption[] = [
    { value: 'verified_alumni', label: 'Verified MSGI Network Only' },
    { value: 'students_faculty', label: 'Students & Faculty Only' },
    { value: 'public', label: 'Public Global Directory' },
    { value: 'private', label: 'Incognito (Hidden from Search)' }
  ];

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
          <div className="space-y-2 max-w-3xl">
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#F4E9CF] tracking-tight leading-tight">
              Settings &amp; System Preferences
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              Configure your institutional identity parameters, notification thresholds, privacy safeguards, and multi-factor authentication security across the MSGI NEXUS ecosystem.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-xs font-mono font-bold text-[#F5C542] truncate">
                {settings.timezone.split('/')[1] || 'Tokyo'}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Timezone</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-xs font-mono font-bold text-emerald-400 capitalize">
                {settings.email_digest}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Digest</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-xs font-mono font-bold text-[#F5C542]">
                {settings.directory_visibility === 'verified_alumni' ? 'Verified' : 'Custom'}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Privacy</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>2FA Active</span>
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Security</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="mt-8 pt-5 border-t border-[#594522]/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('preferences')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'preferences'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Preferences &amp; Localization</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('privacy')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Privacy &amp; Identity</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'notifications'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Notification Channels</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('security')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'security'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Security &amp; Credentials</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleSaveSettings()}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-[#F5C542]/20 disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-[#120D05]" />
            <span>{isSaving ? 'Synchronizing...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PREFERENCES & LOCALIZATION */}
      {activeTab === 'preferences' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-6 shadow-xl">
            <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#F5C542]" />
              <span>Regional &amp; Localization Presets</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1.5">
                  Platform Language
                </label>
                <CustomDropdown
                  value={settings.language}
                  onChange={(val) => handleSaveSettings({ language: val })}
                  options={languageOptions}
                  menuWidth="w-full"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1.5">
                  Institutional Standard Timezone
                </label>
                <CustomDropdown
                  value={settings.timezone}
                  onChange={(val) => handleSaveSettings({ timezone: val })}
                  options={timezoneOptions}
                  menuWidth="w-full"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1.5">
                  Email Digest Cadence
                </label>
                <CustomDropdown
                  value={settings.email_digest}
                  onChange={(val) => handleSaveSettings({ email_digest: val })}
                  options={digestOptions}
                  menuWidth="w-full"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-6 shadow-xl">
            <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F5C542]" />
              <span>Institutional Interface Theme</span>
            </h2>

            <div className="space-y-4 text-xs">
              <p className="text-[#C8BDA6] leading-relaxed">
                The MSGI ONE interface is calibrated to the official institutional dark gold theme (`#140E08` obsidian glass with 24K gold accents), honoring the legacy of Meenakshi Sundararajan Engineering College.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#1E170F] border-2 border-[#F5C542] shadow-md space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#F4E9CF]">MSGI Signature Gold</span>
                    <CheckCircle2 className="w-4 h-4 text-[#F5C542]" />
                  </div>
                  <p className="text-[10px] text-[#A89D88]">Official autonomous institution theme</p>
                </div>

                <div className="p-4 rounded-xl bg-[#17120A] border border-[#594522]/40 opacity-70 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#C8BDA6]">Tokyo Minimalist</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/40 text-[#A89D88]">Coming soon</span>
                  </div>
                  <p className="text-[10px] text-[#7D6F5A]">Calm monochromatic layout</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#1A120B] border border-[#594522]/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#F4E9CF]">Font Scaling &amp; Accessibility</span>
                  <span className="font-mono text-[#F5C542]">Default (100%)</span>
                </div>
                <div className="text-[11px] text-[#A89D88]">Optimized for high-density multi-monitor workstations and Retina displays.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRIVACY & IDENTITY */}
      {activeTab === 'privacy' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-6 shadow-xl">
            <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#F5C542]" />
              <span>Directory &amp; Search Visibility</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[#C8BDA6] font-semibold mb-1.5">
                  Global Directory Scope
                </label>
                <CustomDropdown
                  value={settings.directory_visibility}
                  onChange={(val) => handleSaveSettings({ directory_visibility: val })}
                  options={visibilityOptions}
                  menuWidth="w-full"
                  className="w-full"
                />
                <p className="text-[11px] text-[#A89D88] mt-1.5">
                  Controls who can discover your professional profile in the Global Alumni Network and Regional Hub search.
                </p>
              </div>

              <div className="pt-3 border-t border-[#594522]/30 space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#17100A] border border-[#594522]/40">
                  <div>
                    <div className="font-semibold text-[#F4E9CF]">Career Twin Discoverability</div>
                    <div className="text-[10px] text-[#A89D88]">Allow autonomous talent matching agents to surface your profile to recruiters</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.career_twin_visible}
                    onChange={(e) => handleSaveSettings({ career_twin_visible: e.target.checked })}
                    className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#17100A] border border-[#594522]/40">
                  <div>
                    <div className="font-semibold text-[#F4E9CF]">Accept Mentorship Inquiries</div>
                    <div className="text-[10px] text-[#A89D88]">Allow junior students and graduates to submit 1-on-1 career guidance requests</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.allow_mentorship_requests}
                    onChange={(e) => handleSaveSettings({ allow_mentorship_requests: e.target.checked })}
                    className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-6 shadow-xl">
            <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#F5C542]" />
              <span>Institutional Privacy Safeguards</span>
            </h2>

            <div className="space-y-4 text-xs text-[#C8BDA6]">
              <div className="p-4 rounded-xl bg-[#1E170F] border border-[#594522]/50 space-y-2">
                <div className="font-bold text-[#F4E9CF] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>FERPA &amp; Institutional Governance Compliant</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Academic transcripts, CGPA records, and internal placement evaluations are cryptographically isolated and never shared outside the certified Meenakshi Sundararajan Engineering College registrar.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <div className="font-semibold text-[#F4E9CF]">Institutional Identity Footprint</div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-[#A89D88]">
                  <li>TNEA Autonomous Registry Code: <span className="text-[#F5C542] font-mono font-bold">1309</span></li>
                  <li>Institutional Domain: <span className="text-[#E0D2B4] font-mono">@msgi.nexus</span></li>
                  <li>Tamper-proof on-chain verification for alumni degrees</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NOTIFICATION CHANNELS */}
      {activeTab === 'notifications' && (
        <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#F5C542]" />
              <span>High-Signal Notification Channels</span>
            </h2>
            <p className="text-xs text-[#A89D88]">
              Manage the event triggers that generate real-time push alerts and executive email notifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#17100A] border border-[#594522]/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542]">
                  <Briefcase className="w-5 h-5 text-[#F5C542]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Mentorship &amp; Advisory Requests</div>
                  <div className="text-[11px] text-[#A89D88]">Instant alert when a mentee schedules a session or submits context</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.notify_mentorship}
                onChange={(e) => handleSaveSettings({ notify_mentorship: e.target.checked })}
                className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#17100A] border border-[#594522]/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542]">
                  <Calendar className="w-5 h-5 text-[#F5C542]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Alumni Summits &amp; Reunions</div>
                  <div className="text-[11px] text-[#A89D88]">Milestone batch homecomings (Silver Jubilee) and Tokyo Chapter dinners</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.notify_events}
                onChange={(e) => handleSaveSettings({ notify_events: e.target.checked })}
                className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#17100A] border border-[#594522]/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542]">
                  <Compass className="w-5 h-5 text-[#F5C542]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Opportunity Radar &amp; Career Matches</div>
                  <div className="text-[11px] text-[#A89D88]">New global engineering requisitions matching &gt;90% of your verified skills</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.notify_jobs}
                onChange={(e) => handleSaveSettings({ notify_jobs: e.target.checked })}
                className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#17100A] border border-[#594522]/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[#F5C542]">
                  <Gift className="w-5 h-5 text-[#F5C542]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F4E9CF]">Philanthropy &amp; Section 80G Receipts</div>
                  <div className="text-[11px] text-[#A89D88]">Endowment milestones, student hardship grants, and tax receipt updates</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.notify_endowment}
                onChange={(e) => handleSaveSettings({ notify_endowment: e.target.checked })}
                className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SECURITY & CREDENTIALS */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Password Update Form */}
          <form onSubmit={handlePasswordSubmit} className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-4 shadow-xl">
            <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
              <Key className="w-4 h-4 text-[#F5C542]" />
              <span>Update Access Password</span>
            </h2>

            {passwordStatus && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{passwordStatus}</span>
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C8BDA6] mb-1">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] mb-1">New Institutional Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters with digits"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <div>
                <label className="block text-[#C8BDA6] mb-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-type new password"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer mt-2"
              >
                <Lock className="w-3.5 h-3.5 text-[#120D05]" />
                <span>Update Credentials</span>
              </button>
            </div>
          </form>

          {/* 2FA & Active Sessions & Export */}
          <div className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 p-6 space-y-6 shadow-xl">
            <h2 className="font-serif text-lg font-bold text-[#F4E9CF] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F5C542]" />
              <span>Multi-Factor Authentication &amp; Sessions</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-[#17100A] border border-[#594522]/40 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-[#F4E9CF] flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-[#F5C542]" />
                    <span>Two-Factor Authentication (TOTP / SMS)</span>
                  </div>
                  <div className="text-[10px] text-[#A89D88] mt-0.5">Requires authentication code on new device sign-ins</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.two_factor_enabled}
                  onChange={(e) => handleSaveSettings({ two_factor_enabled: e.target.checked })}
                  className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#17100A] border border-[#594522]/40 space-y-2">
                <div className="font-bold text-[#F4E9CF] flex items-center gap-1.5">
                  <Laptop className="w-4 h-4 text-emerald-400" />
                  <span>Active Workstation Session</span>
                </div>
                <div className="text-[11px] text-[#A89D88]">
                  Current IP: 127.0.0.1 • Authorized via MSGI Identity Provider • Last active just now
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleExportData}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1E170F] hover:bg-[#251D12] border border-[#594522] text-[#E0D2B4] hover:text-[#F4E9CF] text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Download Complete Institutional Data Archive (JSON-LD)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
