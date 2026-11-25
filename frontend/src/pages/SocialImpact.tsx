import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { CampaignItem } from '../types';
import { useAuth } from '../context/AuthContext';
import { CustomDropdown, DropdownOption } from '../components/common/CustomDropdown';
import {
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Lock,
  Gift,
  Award,
  Users,
  Search,
  Sparkles,
  FileCheck,
  Building,
  GraduationCap,
  X,
  Download,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const SocialImpact: React.FC = () => {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [honorRoll, setHonorRoll] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any>({
    total_campaigns: 5,
    total_funds_mobilized: '₹1,85,50,000',
    total_alumni_backers: 480,
    scholarships_supported: 34,
    tax_exemption_status: '100% Tax Deductible under Section 80G'
  });
  const [activeTab, setActiveTab] = useState<'campaigns' | 'honor_roll' | 'stories' | 'tax_info'>('campaigns');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // Donation Modal State
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignItem | null>(null);
  const [donationAmount, setDonationAmount] = useState<number>(25000);
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [isProcessingDonation, setIsProcessingDonation] = useState<boolean>(false);
  const [donationReceipt, setDonationReceipt] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [campaignsData, honorData, metricsData] = await Promise.all([
        api.getCampaigns(selectedCategory, searchQuery).catch(() => []),
        api.getHonorRoll().catch(() => []),
        api.getSocialImpactMetrics().catch(() => null)
      ]);
      setCampaigns(campaignsData);
      setHonorRoll(honorData);
      if (metricsData) setMetrics(metricsData);
    } catch (err) {
      console.error('Failed to load social impact data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedCategory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadData();
  };

  const handleProcessDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCampaign || donationAmount <= 0) return;

    setIsProcessingDonation(true);
    try {
      const res = await api.donate(selectedCampaign.id, donationAmount, isAnonymous);
      setDonationReceipt(res);
      setToastMessage(`Endowment of ₹${donationAmount.toLocaleString()} recorded successfully!`);

      // Refresh campaigns & metrics
      const [updatedCampaigns, updatedHonor, updatedMetrics] = await Promise.all([
        api.getCampaigns(selectedCategory, searchQuery),
        api.getHonorRoll(),
        api.getSocialImpactMetrics()
      ]);
      setCampaigns(updatedCampaigns);
      setHonorRoll(updatedHonor);
      if (updatedMetrics) setMetrics(updatedMetrics);

      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      console.error(err);
      setToastMessage('Donation failed. Please try again.');
      setTimeout(() => setToastMessage(null), 3000);
    } finally {
      setIsProcessingDonation(false);
    }
  };

  const categoryOptions: DropdownOption[] = [
    { value: 'all', label: 'All Endowment Initiatives', badge: `${campaigns.length}` },
    { value: 'Scholarships', label: 'Student Scholarships & Relief' },
    { value: 'Infrastructure', label: 'Makerspace & Lab Endowments' },
    { value: 'Fellowships', label: 'Deep Tech & Research Fellowships' },
    { value: 'Outreach', label: 'Rural STEM & Community Outreach' },
    { value: 'Sustainability', label: 'Clean Energy & Net Zero' }
  ];

  const presetAmounts = [5000, 15000, 25000, 50000, 100000];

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
              Social Impact, Philanthropy &amp; Endowment
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              Empower the next generation through alumni-backed scholarships, emergency student relief, cutting-edge makerspace labs, and sustainable campus initiatives. All contributions are eligible for 100% tax deduction under Section 80G.
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-[#F5C542]">
                {metrics.total_funds_mobilized || '₹1.85 Cr'}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Mobilized</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-emerald-400">
                {metrics.total_alumni_backers || 480}+
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Patrons</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-[#F5C542]">
                {metrics.scholarships_supported || 34}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Scholars</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-amber-300">
                80G
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Tax Exempt</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="mt-8 pt-5 border-t border-[#594522]/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('campaigns')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'campaigns'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Active Campaigns</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'campaigns' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {campaigns.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('honor_roll')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'honor_roll'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Benefactor Honor Roll</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('stories')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'stories'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Impact Stories</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('tax_info')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'tax_info'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Section 80G Verification</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar (Campaigns Tab) */}
      {activeTab === 'campaigns' && (
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A89D88]" />
            <input
              type="text"
              placeholder="Search campaigns by cause, lab initiative, or student cohort..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#140E08]/80 border border-[#594522]/60 text-xs text-[#F4E9CF] placeholder-[#7D6F5A] focus:outline-none focus:border-[#F5C542] transition-colors"
            />
          </form>

          <CustomDropdown
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={categoryOptions}
            menuWidth="w-72"
          />
        </div>
      )}

      {/* TAB 1: ACTIVE CAMPAIGNS */}
      {activeTab === 'campaigns' && (
        <>
          {isLoading ? (
            <div className="py-20 text-center text-xs text-[#A89D88]">
              Loading endowment campaigns...
            </div>
          ) : campaigns.length === 0 ? (
            <div className="py-20 text-center rounded-2xl bg-[#140E08]/40 border border-[#594522]/30 p-8">
              <HeartHandshake className="w-10 h-10 text-[#594522] mx-auto mb-3" />
              <div className="text-sm font-bold text-[#F4E9CF]">No campaigns matching this category</div>
              <p className="text-xs text-[#A89D88] mt-1">Please select all initiatives to see the full endowment portfolio.</p>
              <button
                type="button"
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] text-xs font-bold"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between overflow-hidden group shadow-lg"
                >
                  <div>
                    {/* Banner Image */}
                    <div className="relative h-44 w-full overflow-hidden bg-[#1E170F]">
                      <img
                        src={camp.banner_url || 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=600'}
                        alt={camp.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#140E08] via-transparent to-black/40" />

                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#140E08]/90 text-[#F5C542] border border-[#F5C542]/40 backdrop-blur-md">
                          {camp.category}
                        </span>
                      </div>

                      <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/70 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
                        <Users className="w-3 h-3 text-emerald-400" />
                        <span>{camp.donors_count} Alumni Patrons</span>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-5 space-y-3">
                      <h3 className="font-serif text-base font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors leading-snug line-clamp-2">
                        {camp.title}
                      </h3>

                      <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-2">
                        {camp.description}
                      </p>

                      {/* Progress Bar & Amount Numbers */}
                      <div className="space-y-2 pt-2 border-t border-[#594522]/30">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-[#F5C542] font-bold">
                            ₹{camp.raised_amount.toLocaleString()}
                          </span>
                          <span className="text-[11px] text-[#A89D88] font-mono">
                            of ₹{camp.target_amount.toLocaleString()} goal
                          </span>
                        </div>

                        <div className="w-full h-2 rounded-full bg-[#1E170F] overflow-hidden border border-[#594522]/40">
                          <div
                            className="h-full bg-gradient-to-r from-amber-600 via-[#F5C542] to-amber-300 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(camp.progress_percent, 100)}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-[#A89D88] pt-1 font-mono">
                          <span>{camp.progress_percent}% Funded</span>
                          <span className="text-emerald-400 truncate max-w-[160px]">
                            {camp.impact_stat || 'Direct Student Aid'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Donate Action Button */}
                  <div className="p-5 pt-0 border-t border-[#594522]/30 flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCampaign(camp);
                        setDonationReceipt(null);
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-[#F5C542]/10"
                    >
                      <Gift className="w-3.5 h-3.5 text-[#120D05]" />
                      <span>Contribute to Endowment</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* TAB 2: BENEFACTOR HONOR ROLL */}
      {activeTab === 'honor_roll' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#140E08]/60 border border-[#594522]/50 p-6 space-y-2">
            <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">
              MSGI Chancellor’s Circle of Benefactors
            </h2>
            <p className="text-xs text-[#C8BDA6] leading-relaxed max-w-3xl">
              Honoring distinguished alumni, global corporate partners, and family foundations whose leadership gifts directly establish permanent student endowments and cutting-edge laboratory facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {honorRoll.map((donor, idx) => (
              <div
                key={donor.id || idx}
                className="rounded-2xl bg-[#140E08]/80 border border-[#594522]/60 p-5 space-y-3 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    donor.tier === 'Visionary Patron'
                      ? 'bg-[#F5C542]/20 text-[#F5C542] border border-[#F5C542]/50'
                      : donor.tier === 'Gold Fellow'
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                      : 'bg-white/10 text-slate-300 border border-white/20'
                  }`}>
                    {donor.tier}
                  </span>
                  <Award className="w-4 h-4 text-[#F5C542]" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#F4E9CF]">{donor.donor_name}</h4>
                  <div className="text-xs font-mono font-bold text-[#F5C542] mt-1">
                    ₹{donor.amount.toLocaleString()} Contributed
                  </div>
                </div>

                <div className="text-[10px] text-[#A89D88] pt-2 border-t border-[#594522]/40 flex items-center justify-between">
                  <span>Tamper-Proof Receipt</span>
                  <span className="font-mono text-emerald-400">Section 80G Certified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: STUDENT IMPACT STORIES */}
      {activeTab === 'stories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#140E08]/70 border border-[#594522]/60 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#1E170F] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                <GraduationCap className="w-6 h-6 text-[#F5C542]" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#F4E9CF]">Aishwarya Rao (Batch of 2024)</h3>
                <p className="text-xs text-[#A89D88]">Recipient of Women in Deep Tech Fellowship</p>
              </div>
            </div>
            <p className="text-xs text-[#C8BDA6] leading-relaxed italic">
              "The alumni fellowship provided complete tuition and research hardware sponsorship for my work on quantum error correction. Today, I am joining the Quantum Research Labs at Tokyo Institute of Technology directly thanks to this support."
            </p>
            <div className="text-[11px] text-emerald-400 font-mono">
              Funded by Alumni Batch of 2014 &amp; Silicon Valley Chapter
            </div>
          </div>

          <div className="rounded-2xl bg-[#140E08]/70 border border-[#594522]/60 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#1E170F] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                <Building className="w-6 h-6 text-[#F5C542]" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#F4E9CF]">Dr. APJ Abdul Kalam Makerspace Lab</h3>
                <p className="text-xs text-[#A89D88]">Campus Infrastructure Impact</p>
              </div>
            </div>
            <p className="text-xs text-[#C8BDA6] leading-relaxed italic">
              "Equipped with 5-axis CNC mills, 3D metal printers, and NVIDIA Jetson robotics benches. Over 450 engineering undergraduates utilized the facility this academic semester alone, producing 14 patent disclosures."
            </p>
            <div className="text-[11px] text-emerald-400 font-mono">
              Co-funded by Decennial Alumni Reunion Cohort
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 80G TAX EXEMPTION & GOVERNANCE */}
      {activeTab === 'tax_info' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#140E08]/70 border border-[#594522]/60 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-[#F5C542]" />
              <div>
                <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">
                  Statutory 80G Tax Deductibility Guarantee
                </h2>
                <p className="text-xs text-[#A89D88]">
                  MSGI Educational Trust • Registration No: 80G-AACTM4912EF20214
                </p>
              </div>
            </div>

            <p className="text-xs text-[#C8BDA6] leading-relaxed">
              Under Section 80G of the Indian Income Tax Act, 1961, all donations made by Indian resident alumni and entities to the MSGI Institutional Endowment are eligible for a 100% tax deduction on qualifying amounts. For international alumni residing in the United States or Japan, dual 501(c)(3) tax equivalency receipts are automatically issued upon checkout.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#594522]/40">
              <div className="p-4 rounded-xl bg-[#1A120B] border border-[#594522]/40 text-xs">
                <div className="font-bold text-[#F4E9CF]">Instant PDF Certificate</div>
                <p className="text-[11px] text-[#A89D88] mt-1">Generated instantly with QR verification matching Form 10BE filing.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1A120B] border border-[#594522]/40 text-xs">
                <div className="font-bold text-[#F4E9CF]">Audit Transparency</div>
                <p className="text-[11px] text-[#A89D88] mt-1">100% of proceeds go directly to designated student grants and lab hardware.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#1A120B] border border-[#594522]/40 text-xs">
                <div className="font-bold text-[#F4E9CF]">Anonymous Option</div>
                <p className="text-[11px] text-[#A89D88] mt-1">Opt to keep your public honor-roll presence private while retaining tax receipts.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DONATION & TAX RECEIPT MODAL */}
      <AnimatePresence>
        {selectedCampaign && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedCampaign(null);
                setDonationReceipt(null);
              }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl rounded-3xl bg-[#140E08] border border-[#594522] p-6 sm:p-8 shadow-2xl z-10 space-y-6"
            >
              {donationReceipt ? (
                /* RECEIPT COMPLETED VIEW */
                <div className="space-y-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-serif text-2xl font-bold text-[#F4E9CF]">
                      Thank You for Your Generosity!
                    </h2>
                    <p className="text-xs text-[#A89D88]">
                      Your institutional endowment contribution has been successfully processed.
                    </p>
                  </div>

                  {/* Receipt Summary Card */}
                  <div className="rounded-2xl bg-[#1A120B] border border-[#594522]/60 p-5 text-left space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#A89D88]">Campaign:</span>
                      <span className="font-bold text-[#F4E9CF] truncate max-w-[220px]">
                        {donationReceipt.campaign_title}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#A89D88]">Amount Donated:</span>
                      <span className="font-mono font-bold text-[#F5C542] text-sm">
                        ₹{Number(donationReceipt.amount).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#A89D88]">Transaction Reference:</span>
                      <span className="font-mono text-[#E0D2B4]">
                        {donationReceipt.transaction_reference}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#A89D88]">80G Tax Exemption Code:</span>
                      <span className="font-mono text-emerald-400 font-semibold">
                        {donationReceipt.tax_exemption_code}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCampaign(null);
                        setDonationReceipt(null);
                      }}
                      className="px-6 py-2.5 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                /* DONATION FORM VIEW */
                <form onSubmit={handleProcessDonation} className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1E170F] text-[#F5C542] border border-[#594522]">
                        {selectedCampaign.category}
                      </span>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F4E9CF] pt-1">
                        Support {selectedCampaign.title}
                      </h2>
                      <p className="text-xs text-[#A89D88]">
                        Current Progress: ₹{selectedCampaign.raised_amount.toLocaleString()} / ₹{selectedCampaign.target_amount.toLocaleString()}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCampaign(null)}
                      className="p-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Preset Amount Chips */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#C8BDA6]">
                      Select Contribution Amount (INR)
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {presetAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setDonationAmount(amt)}
                          className={`py-2 px-1 rounded-xl text-xs font-mono font-bold transition-all ${
                            donationAmount === amt
                              ? 'bg-[#F5C542] text-[#120D05] shadow-md shadow-[#F5C542]/20'
                              : 'bg-[#1E170F] border border-[#594522] text-[#E0D2B4] hover:border-[#F5C542]/50'
                          }`}
                        >
                          ₹{(amt / 1000).toFixed(0)}k
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Amount Input */}
                  <div>
                    <label className="block text-xs font-semibold text-[#C8BDA6] mb-1.5">
                      Or Enter Custom Amount (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#F5C542] font-mono">₹</span>
                      <input
                        type="number"
                        min="500"
                        step="500"
                        required
                        value={donationAmount}
                        onChange={(e) => setDonationAmount(Number(e.target.value))}
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-xs font-mono text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                      />
                    </div>
                  </div>

                  {/* Anonymous Toggle */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#1A120B] border border-[#594522]/40">
                    <input
                      type="checkbox"
                      id="anonCheck"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="w-4 h-4 rounded text-[#F5C542] accent-[#F5C542] bg-[#1E170F] border-[#594522] cursor-pointer"
                    />
                    <label htmlFor="anonCheck" className="text-xs text-[#C8BDA6] cursor-pointer select-none">
                      Keep my name anonymous on the public Benefactor Honor Roll
                    </label>
                  </div>

                  {/* Tax Note */}
                  <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-[11px] text-amber-300 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Eligible for 100% tax deduction under Section 80G. Form 10BE receipt provided instantly.</span>
                  </div>

                  <div className="pt-4 border-t border-[#594522]/50 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCampaign(null)}
                      className="px-4 py-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] text-xs font-semibold"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={isProcessingDonation}
                      className="px-5 py-2 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-[#F5C542]/20 disabled:opacity-50"
                    >
                      <Gift className="w-3.5 h-3.5 text-[#120D05]" />
                      <span>{isProcessingDonation ? 'Securing Endowment...' : `Donate ₹${donationAmount.toLocaleString()}`}</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
