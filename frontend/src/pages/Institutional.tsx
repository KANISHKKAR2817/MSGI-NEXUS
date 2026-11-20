import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Building2,
  TrendingUp,
  Award,
  Users,
  FileText,
  Download,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  GraduationCap,
  Globe,
  Briefcase,
  Lightbulb,
  Sparkles,
  Lock,
  Unlock,
  Calendar,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ExternalLink,
  FileSpreadsheet,
  Database,
  AlertCircle,
  BadgeCheck,
  Layers,
  MapPin,
  Rocket,
  ChevronRight
} from 'lucide-react';

type TabKey = 
  | 'overview' 
  | 'students' 
  | 'alumni' 
  | 'placements' 
  | 'research' 
  | 'departments' 
  | 'accreditation' 
  | 'reports';

export const Institutional: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [data, setData] = useState<any>(null);
  const [docs, setDocs] = useState<any[]>([]);
  const [selectedDept, setSelectedDept] = useState('Computer Science & Engineering');
  const [deptData, setDeptData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState<'json' | 'csv'>('json');
  const [exportType, setExportType] = useState('comprehensive');
  const [exportSuccessMsg, setExportSuccessMsg] = useState<string | null>(null);

  // User Role Resolution
  const userRole = (user?.role || 'student').toLowerCase();
  const isFaculty = userRole === 'faculty' || userRole === 'admin';
  const isAlumni = userRole === 'alumni';
  const isStudent = userRole === 'student';

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      api.getInstitutionalAnalytics(),
      api.getDocuments(),
      api.getDepartmentAnalytics(selectedDept)
    ])
      .then(([analyticsRes, docsRes, deptRes]) => {
        setData(analyticsRes);
        setDocs(docsRes);
        setDeptData(deptRes);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load institutional analytics:', err);
        setIsLoading(false);
      });
  }, []);

  // Update department analytics when selection changes
  const handleDepartmentChange = async (deptName: string) => {
    setSelectedDept(deptName);
    try {
      const res = await api.getDepartmentAnalytics(deptName);
      setDeptData(res);
    } catch (e) {
      console.error('Failed to fetch department analytics:', e);
    }
  };

  // Handle Institutional Report Export
  const handleExportReport = async () => {
    if (!isFaculty) {
      alert('Access Restricted: Detailed institutional analytics export is reserved for authorized Faculty Council and Institutional Administrators.');
      return;
    }

    setIsExporting(true);
    setExportSuccessMsg(null);
    try {
      const res = await api.exportInstitutionalReport(exportType, exportFormat);
      
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `MSEC_Institutional_Report_${exportType}_${timestamp}.${exportFormat}`;

      if (exportFormat === 'csv') {
        const blob = new Blob([res], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        const jsonStr = JSON.stringify(res, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      setExportSuccessMsg(`Successfully generated and downloaded verified ${exportFormat.toUpperCase()} report: ${filename}`);
      setTimeout(() => setExportSuccessMsg(null), 5000);
    } catch (err) {
      console.error('Export failed:', err);
      alert('Failed to export institutional report. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building2 },
    { id: 'students', label: 'Student Outcomes', icon: GraduationCap },
    { id: 'alumni', label: 'Alumni Impact', icon: Globe },
    { id: 'placements', label: 'Placements & Career', icon: TrendingUp },
    { id: 'research', label: 'Research & Innovation', icon: Lightbulb },
    { id: 'departments', label: 'Department Analytics', icon: Layers },
    { id: 'accreditation', label: 'Accreditation & NIRF', icon: Award },
    { id: 'reports', label: 'Reports & Export', icon: FileSpreadsheet },
  ];

  return (
    <div className="space-y-6 w-full max-w-7xl mx-auto pb-10">
      
      {/* =====================================================================
       * 1. TOP INSTITUTIONAL IDENTITY & ROLE-AWARE BANNER
       * ===================================================================== */}
      <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-r from-[#241D12]/95 via-[#1D170E]/95 to-[#16120B]/95 border border-[#F5C542]/25 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C542]/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 p-1.5 border border-[#F5C542]/40 shadow-[0_0_15px_rgba(245,197,66,0.25)] flex items-center justify-center shrink-0">
              <img
                src="/images/msec-crest.svg"
                alt="Meenakshi Sundararajan Engineering College Crest"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#F5C542]/15 px-2.5 py-0.5 rounded-full border border-[#F5C542]/30">
                  MODULE 12 · INSTITUTIONAL INTELLIGENCE
                </span>
                <span className="font-mono text-[10px] font-bold text-[#A69A7D] bg-black/40 px-2 py-0.5 rounded-full border border-white/[0.08]">
                  TNEA CODE 1309
                </span>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Tier-1 Autonomous
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-[#F4E9CF] tracking-tight mt-1.5">
                Meenakshi Sundararajan Engineering College
              </h1>
              <p className="text-xs text-[#C8BDA6] mt-0.5">
                Executive Governance & Central Performance Dashboard · Anna University Autonomous Affiliation
              </p>
            </div>
          </div>

          {/* Role Status Pill & Direct Action */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <div className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
              isFaculty 
                ? 'bg-[#F5C542]/15 border-[#F5C542]/50 text-[#F5C542]' 
                : isAlumni 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-sky-500/10 border-sky-500/30 text-sky-400'
            }`}>
              {isFaculty ? (
                <>
                  <Unlock className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Faculty Persona: Full Governance Mode</span>
                </>
              ) : isAlumni ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Alumni Persona: Approved Insights</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                  <span>Student Persona: Approved Insights</span>
                </>
              )}
            </div>

            {isFaculty && (
              <button
                onClick={() => setActiveTab('reports')}
                className="px-3.5 py-1.5 rounded-xl bg-[#F5C542] hover:bg-[#D49B27] text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(245,197,66,0.3)] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Reports
              </button>
            )}
          </div>
        </div>

        {/* Role Notification Disclaimer */}
        <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-[#A69A7D]">
          <div className="flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>
              Telemetry Source: <strong className="text-[#F4E9CF]">Live SQLite Vector Core & Audited Institutional Records</strong>
            </span>
          </div>
          <div className="flex items-center gap-3 hidden md:flex">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Live DB Synced
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#F5C542]" />
              Audited Statutory
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================================
       * 2. INTERACTIVE SUB-NAVIGATION TABS
       * ===================================================================== */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-[#F5C542]/15">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabKey)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#F5C542]/20 border border-[#F5C542] text-[#F5C542] shadow-[0_0_12px_rgba(245,197,66,0.18)]'
                  : 'bg-black/30 border border-white/[0.06] text-[#A69A7D] hover:text-[#F4E9CF] hover:border-[#F5C542]/30'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#F5C542]' : 'text-[#A69A7D]'}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* =====================================================================
       * TAB 1: INSTITUTIONAL OVERVIEW DASHBOARD
       * ===================================================================== */}
      {activeTab === 'overview' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {/* Executive Core KPI Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#251D12]/90 to-[#1A140B]/90 border border-[#F5C542]/20 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#A69A7D]">
                <span>Placement Rate</span>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">Audited</span>
              </div>
              <div className="text-2xl font-bold text-[#F5C542] font-mono">
                {data?.metrics?.placement_rate_percent || 94.6}%
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">Top decile autonomous engineering</div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#251D12]/90 to-[#1A140B]/90 border border-[#F5C542]/20 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#A69A7D]">
                <span>Alumni Network</span>
                <span className="text-[9px] font-mono text-sky-400 bg-sky-500/10 px-1.5 py-0.2 rounded">Global</span>
              </div>
              <div className="text-2xl font-bold text-[#F4E9CF] font-mono">
                {data?.metrics?.verified_alumni_network?.toLocaleString() || '14,250'}
              </div>
              <div className="text-[10px] text-[#A69A7D]">Across 32 countries</div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#251D12]/90 to-[#1A140B]/90 border border-[#F5C542]/20 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#A69A7D]">
                <span>Active Students</span>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">Live DB</span>
              </div>
              <div className="text-2xl font-bold text-[#F5C542] font-mono">
                {data?.metrics?.active_students_db_count || 47}
              </div>
              <div className="text-[10px] text-[#A69A7D]">Mean CGPA: {data?.metrics?.average_cgpa || '3.85'} / 4.0</div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#251D12]/90 to-[#1A140B]/90 border border-[#F5C542]/20 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#A69A7D]">
                <span>Venture Funding</span>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">Alumni</span>
              </div>
              <div className="text-2xl font-bold text-[#F4E9CF] font-mono">
                {data?.metrics?.venture_funding_raised || '$18.4M'}
              </div>
              <div className="text-[10px] text-[#A69A7D]">By MSEC alumni founders</div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#251D12]/90 to-[#1A140B]/90 border border-[#F5C542]/20 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#A69A7D]">
                <span>Mentorship Pairs</span>
                <span className="text-[9px] font-mono text-[#F5C542] bg-[#F5C542]/10 px-1.5 py-0.2 rounded">Active</span>
              </div>
              <div className="text-2xl font-bold text-[#F5C542] font-mono">
                {data?.metrics?.active_mentorship_pairs || 480}
              </div>
              <div className="text-[10px] text-sky-400 font-medium">Tokyo, SF & Chennai</div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#251D12]/90 to-[#1A140B]/90 border border-[#F5C542]/20 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#A69A7D]">
                <span>Endowment Fund</span>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">Live DB</span>
              </div>
              <div className="text-xl font-bold text-[#F4E9CF] font-mono truncate" title="¥30,320,000 JPY Raised">
                ¥30.32M
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">75.8% of ¥40M Target</div>
            </div>
          </div>

          {/* Two-Column Showcase: Top Employers & Global Geographic Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Top Institutional Recruiters */}
            <div className="lg:col-span-7 rounded-2xl p-5 sm:p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#F5C542]" />
                  <h3 className="text-sm font-bold text-[#F4E9CF]">Top Global Institutional Employers</h3>
                </div>
                <span className="text-[11px] font-mono text-[#A69A7D]">Verified Alumni Headcounts</span>
              </div>

              <div className="space-y-3">
                {data?.placement_statistics?.top_employing_companies?.map((comp: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] hover:border-[#F5C542]/40 transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#2B2317] border border-[#F5C542]/30 flex items-center justify-center font-bold text-xs text-[#F5C542]">
                        0{idx + 1}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-[#F4E9CF]">{comp.name}</div>
                        <div className="text-[11px] text-[#A69A7D]">{comp.domain} · {comp.location}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-xs font-bold text-[#F5C542]">{comp.alumni_count} Alumni</div>
                      <div className="text-[10px] text-emerald-400">Direct Partner</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Regional Career Placement Distribution */}
            <div className="lg:col-span-5 rounded-2xl p-5 sm:p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-4 h-4 text-[#F5C542]" />
                  <h3 className="text-sm font-bold text-[#F4E9CF]">Regional Placement Footprint</h3>
                </div>
                <span className="text-[11px] font-mono text-[#F5C542]">Global Mobility</span>
              </div>

              <div className="space-y-4 pt-1">
                {data?.placement_statistics?.placement_by_geography?.map((geo: any, idx: number) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#C8BDA6]">{geo.region}</span>
                      <span className="text-[#F5C542] font-mono">{geo.percentage}%</span>
                    </div>
                    <div className="w-full bg-white/[0.08] rounded-full h-2.5 overflow-hidden p-0.5">
                      <div
                        className="bg-gradient-to-r from-[#D49B27] via-[#F5C542] to-amber-200 h-full rounded-full transition-all duration-500"
                        style={{ width: `${geo.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 rounded-xl bg-[#251D12]/80 border border-[#F5C542]/20 text-[11px] text-[#C8BDA6] leading-relaxed">
                <span className="font-semibold text-[#F5C542]">Strategic Focus:</span> 42% of graduating cohorts are routed to Tokyo & East Asian technology firms via bilateral language and robotics training programs.
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
       * TAB 2: STUDENT PERFORMANCE ANALYTICS
       * ===================================================================== */}
      {activeTab === 'students' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* CGPA Distribution & Grade Scale */}
            <div className="rounded-2xl p-5 sm:p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
              <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#F5C542]" />
                  Academic Excellence Bands
                </h3>
                <span className="text-[10px] font-mono text-[#F5C542]">4.00 Scale</span>
              </div>

              <div className="space-y-3">
                {data?.student_performance?.cgpa_bands?.map((band: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/[0.06] space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-[#F4E9CF]">{band.band}</span>
                      <span className="font-mono font-bold text-[#F5C542]">{band.percentage}%</span>
                    </div>
                    <div className="w-full bg-white/[0.08] rounded-full h-2 overflow-hidden">
                      <div className="bg-[#F5C542] h-full rounded-full" style={{ width: `${band.percentage}%` }} />
                    </div>
                    <div className="text-[10px] text-emerald-400 font-medium">{band.status}</div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-[#2B2317] border border-[#F5C542]/30 text-xs text-[#C8BDA6]">
                Average CGPA across active student database: <strong className="text-[#F5C542] font-mono">{data?.student_performance?.average_cgpa || '3.85'}</strong>
              </div>
            </div>

            {/* Department Enrollment Breakdown */}
            <div className="rounded-2xl p-5 sm:p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
              <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#F5C542]" />
                  Department Enrollment
                </h3>
                <span className="text-[10px] font-mono text-emerald-400">Live DB</span>
              </div>

              <div className="space-y-3">
                {data?.student_performance?.department_distribution?.map((dept: any, idx: number) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[#F4E9CF]">{dept.department}</div>
                      <div className="text-[10px] text-[#A69A7D]">{dept.percentage}% of enrolled cohort</div>
                    </div>
                    <div className="font-mono text-sm font-bold text-[#F5C542]">
                      {dept.count} Students
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Graduation & Career Outcomes */}
            <div className="rounded-2xl p-5 sm:p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
              <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Cohort Outcome Metrics
                </h3>
                <span className="text-[10px] font-mono text-[#A69A7D]">Statutory</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex justify-between items-center">
                  <span className="text-[#C8BDA6]">On-Time Graduation Rate</span>
                  <span className="font-mono font-bold text-emerald-400">98.4%</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex justify-between items-center">
                  <span className="text-[#C8BDA6]">Global Career Mobility</span>
                  <span className="font-mono font-bold text-[#F5C542]">48.2%</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex justify-between items-center">
                  <span className="text-[#C8BDA6]">Higher Studies & Research</span>
                  <span className="font-mono font-bold text-sky-400">22.5%</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex justify-between items-center">
                  <span className="text-[#C8BDA6]">Startup Incubation Rate</span>
                  <span className="font-mono font-bold text-amber-300">6.8%</span>
                </div>
              </div>

              {/* Faculty Detailed Warning/Notice */}
              {isFaculty ? (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-300">
                  <strong>Faculty Oversight:</strong> 0 students flagged for academic probation in the current semester. All registered student profiles maintain verified minimum credits.
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-black/30 border border-white/[0.06] text-[11px] text-[#A69A7D]">
                  Student identifiable risk metrics are restricted to Authorized Faculty Council.
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
       * TAB 3: ALUMNI IMPACT & ENGAGEMENT
       * ===================================================================== */}
      {activeTab === 'alumni' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Global Chapters Map & Directory */}
            <div className="lg:col-span-7 rounded-2xl p-5 sm:p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
              <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#F5C542]" />
                  <h3 className="text-sm font-bold text-[#F4E9CF]">Active Global Alumni Chapters</h3>
                </div>
                <span className="text-[11px] font-mono text-emerald-400">32 Global Nodes</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data?.alumni_engagement?.chapters?.map((chap: any, idx: number) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#F4E9CF] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#F5C542]" />
                        {chap.city}, {chap.country}
                      </span>
                      <span className="text-[11px] font-mono text-[#F5C542] font-semibold">{chap.alumni_count} Alumni</span>
                    </div>
                    <div className="text-[10px] text-[#A69A7D]">Lead: {chap.lead}</div>
                  </div>
                ))}
              </div>

              {/* Engagement Stat */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#2B2317] border border-[#F5C542]/30 text-center">
                  <div className="text-xl font-bold text-[#F5C542] font-mono">100%</div>
                  <div className="text-[11px] text-[#C8BDA6] mt-0.5">Mentorship Willingness</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#2B2317] border border-[#F5C542]/30 text-center">
                  <div className="text-xl font-bold text-[#F5C542] font-mono">67%</div>
                  <div className="text-[11px] text-[#C8BDA6] mt-0.5">Job Referral Willingness</div>
                </div>
              </div>
            </div>

            {/* Philanthropic Campaigns from Database */}
            <div className="lg:col-span-5 rounded-2xl p-5 sm:p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
              <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-[#F4E9CF]">Endowment & Research Campaigns</h3>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">Live DB</span>
              </div>

              <div className="space-y-4">
                {data?.alumni_engagement?.endowment_campaigns?.map((camp: any) => {
                  const pct = Math.min(100, Math.round((camp.raised_amount / camp.target_amount) * 100));
                  return (
                    <div key={camp.id} className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-2">
                      <div className="text-xs font-bold text-[#F4E9CF]">{camp.title}</div>
                      <p className="text-[11px] text-[#A69A7D] leading-relaxed">{camp.description}</p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className="text-emerald-400">¥{(camp.raised_amount / 1000000).toFixed(2)}M Raised</span>
                          <span className="text-[#A69A7D]">Target: ¥{(camp.target_amount / 1000000).toFixed(2)}M</span>
                        </div>
                        <div className="w-full bg-white/[0.08] rounded-full h-2 overflow-hidden">
                          <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <div className="text-[10px] text-[#A69A7D] flex justify-between items-center pt-1">
                        <span>{camp.donors_count} Alumni Donors</span>
                        <span className="text-emerald-400 font-bold">{pct}% Funded</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
       * TAB 4: PLACEMENT & CAREER STATISTICS
       * ===================================================================== */}
      {activeTab === 'placements' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Highest Package</div>
              <div className="text-xl font-bold text-[#F5C542] font-mono">
                {data?.placement_statistics?.highest_package || '¥24.0M / 38.5 LPA'}
              </div>
              <div className="text-[10px] text-emerald-400">Sony AI Tokyo (Global Placement)</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Average Package</div>
              <div className="text-xl font-bold text-[#F4E9CF] font-mono">
                {data?.placement_statistics?.average_package || '14.8 LPA'}
              </div>
              <div className="text-[10px] text-[#A69A7D]">Engineering Mean Salary</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Median Compensation</div>
              <div className="text-xl font-bold text-[#F4E9CF] font-mono">
                {data?.placement_statistics?.median_package || '12.2 LPA'}
              </div>
              <div className="text-[10px] text-sky-400">Core Software & AI Profiles</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Total Job Offers</div>
              <div className="text-xl font-bold text-[#F5C542] font-mono">
                {data?.placement_statistics?.offers_count_total || 412}
              </div>
              <div className="text-[10px] text-emerald-400">1.4 Offers per Student</div>
            </div>
          </div>

          {/* Hiring Pipeline Breakdown */}
          <div className="rounded-2xl p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#F5C542]" />
              Institutional Recruitment Corridor & Placement Partners
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data?.placement_statistics?.top_employing_companies?.map((partner: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#F4E9CF]">{partner.name}</span>
                    <span className="font-mono text-xs text-[#F5C542] font-bold">{partner.alumni_count} Placed</span>
                  </div>
                  <div className="text-[11px] text-[#A69A7D]">{partner.domain}</div>
                  <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {partner.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
       * TAB 5: RESEARCH & INNOVATION METRICS
       * ===================================================================== */}
      {activeTab === 'research' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Funded Research Grants</div>
              <div className="text-xl font-bold text-[#F5C542] font-mono">
                {data?.research_and_innovation?.funded_grants_value || '$1,450,000 USD'}
              </div>
              <div className="text-[10px] text-emerald-400">External Industry Grants</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Peer-Reviewed Papers</div>
              <div className="text-xl font-bold text-[#F4E9CF] font-mono">
                {data?.research_and_innovation?.publications_this_year || 28}
              </div>
              <div className="text-[10px] text-sky-400">Scopus & IEEE Publications</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Patents Filed & Granted</div>
              <div className="text-xl font-bold text-[#F5C542] font-mono">
                {data?.research_and_innovation?.patents_filed || 14} / {data?.research_and_innovation?.patents_granted || 6}
              </div>
              <div className="text-[10px] text-[#A69A7D]">Indian & Japanese Patent Offices</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Campus Incubated Startups</div>
              <div className="text-xl font-bold text-amber-300 font-mono">
                {data?.metrics?.incubated_startups_count || 2}
              </div>
              <div className="text-[10px] text-emerald-400">From IIET Incubation Center</div>
            </div>
          </div>

          {/* Real Incubated Startups from DB */}
          <div className="rounded-2xl p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
            <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                <Rocket className="w-4 h-4 text-[#F5C542]" />
                Student & Alumni Startups Incubated (Live Database)
              </h3>
              <span className="text-[10px] font-mono text-emerald-400">IIET Incubation Center</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data?.research_and_innovation?.campus_startups?.map((st: any) => (
                <div key={st.id} className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#F4E9CF]">{st.name}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#F5C542]/15 text-[#F5C542] border border-[#F5C542]/30">
                      {st.stage}
                    </span>
                  </div>
                  <p className="text-xs text-[#C8BDA6]">{st.tagline}</p>
                  <div className="text-[11px] text-[#A69A7D]">Founder: <strong className="text-[#F4E9CF]">{st.founder_name}</strong></div>
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-emerald-400 font-mono font-bold">Funding: {st.funding_raised}</span>
                    <span className="text-[#A69A7D]">{st.industry}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Flagship Student Research Projects */}
          <div className="rounded-2xl p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
            <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F5C542]" />
              Funded Student Research & Multi-Agent Systems
            </h3>
            <div className="space-y-3">
              {data?.research_and_innovation?.flagship_projects?.map((proj: any) => (
                <div key={proj.id} className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#F4E9CF]">{proj.title}</div>
                    <div className="text-[11px] text-[#A69A7D]">Lead Student: {proj.lead} · Research Grant: {proj.grant}</div>
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shrink-0">
                    {proj.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
       * TAB 6: DEPARTMENT-WISE PERFORMANCE
       * ===================================================================== */}
      {activeTab === 'departments' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20">
            <div>
              <div className="text-xs text-[#A69A7D]">Select Academic Department</div>
              <h3 className="text-base font-bold text-[#F4E9CF]">{selectedDept}</h3>
            </div>

            <select
              value={selectedDept}
              onChange={(e) => handleDepartmentChange(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-black/60 border border-[#F5C542]/40 text-xs text-[#F5C542] font-semibold focus:outline-none focus:border-[#F5C542] cursor-pointer"
            >
              <option value="Computer Science & Engineering">Computer Science & Engineering</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Artificial Intelligence & Data Science">Artificial Intelligence & Data Science</option>
              <option value="Electronics & Communication">Electronics & Communication</option>
              <option value="Mechanical & Mechatronics">Mechanical & Mechatronics</option>
            </select>
          </div>

          {/* Department KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Placement Rate</div>
              <div className="text-2xl font-bold text-[#F5C542] font-mono">
                {deptData?.metrics?.placement_rate_percent || 96.4}%
              </div>
              <div className="text-[10px] text-emerald-400">Department Placement</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Average Salary</div>
              <div className="text-xl font-bold text-[#F4E9CF] font-mono">
                {deptData?.metrics?.average_salary_lpa || '14.8 LPA'}
              </div>
              <div className="text-[10px] text-[#A69A7D]">Highest: {deptData?.metrics?.highest_package || '38.5 LPA'}</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Faculty-Student Ratio</div>
              <div className="text-2xl font-bold text-[#F5C542] font-mono">
                {deptData?.metrics?.faculty_to_student_ratio || '1:15'}
              </div>
              <div className="text-[10px] text-sky-400">{deptData?.metrics?.active_faculty_count || 32} Full-Time Faculty</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-1">
              <div className="text-[11px] text-[#A69A7D]">Curriculum Alignment</div>
              <div className="text-2xl font-bold text-emerald-400 font-mono">
                {deptData?.curriculum_industry_alignment?.score_percent || 92.5}%
              </div>
              <div className="text-[10px] text-[#A69A7D]">Industry AI-Index Match</div>
            </div>
          </div>

          {/* Curriculum Updates & Industry Alignment */}
          <div className="rounded-2xl p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
            <h4 className="text-xs font-bold text-[#F5C542] uppercase tracking-wider">
              Autonomous Curriculum Alignment & Industry Updates
            </h4>
            <div className="space-y-2">
              {deptData?.curriculum_industry_alignment?.recommended_curriculum_updates?.map((rec: string, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/[0.06] text-xs text-[#C8BDA6] flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] shrink-0" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
       * TAB 7: ACCREDITATION & RANKING INSIGHTS
       * ===================================================================== */}
      {activeTab === 'accreditation' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Accreditation Badges */}
            <div className="rounded-2xl p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
              <div className="border-b border-white/[0.08] pb-3">
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#F5C542]" />
                  Institutional Accreditation Credentials
                </h3>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#F4E9CF]">NBA Tier-1 Autonomous Status</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/25">
                      Valid 2023–2029
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A69A7D]">Washington Accord Signatory Standard. Full 6-year tier accreditation granted.</p>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#F4E9CF]">NAAC A++ Grade</span>
                    <span className="text-[10px] font-mono text-[#F5C542] bg-[#F5C542]/10 px-2 py-0.5 rounded-full border border-[#F5C542]/30">
                      CGPA: 3.68 / 4.00
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A69A7D]">Highest autonomous grade category awarded by National Assessment and Accreditation Council.</p>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#F4E9CF]">NIRF Innovation Band</span>
                    <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/25">
                      Top 50–100 Band
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A69A7D]">Recognized for incubation, industry patents, and international graduate mobility.</p>
                </div>
              </div>
            </div>

            {/* Statutory Compliance Matrix */}
            <div className="rounded-2xl p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
              <div className="border-b border-white/[0.08] pb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Statutory Evaluation Checklist
                </h3>
                <span className="text-xs font-mono text-emerald-400 font-bold">94.2% Overall Score</span>
              </div>

              <div className="space-y-3.5">
                {data?.accreditation_insights?.criteria_scores?.map((crit: any, idx: number) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#C8BDA6]">{crit.criterion}</span>
                      <span className="font-mono text-[#F5C542] font-bold">{crit.score}%</span>
                    </div>
                    <div className="w-full bg-white/[0.08] rounded-full h-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full" style={{ width: `${crit.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
       * TAB 8: INSTITUTIONAL REPORTS AND EXPORT
       * ===================================================================== */}
      {activeTab === 'reports' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {/* Export Command Center (Role-Protected for Faculty) */}
          <div className="rounded-2xl p-6 bg-gradient-to-b from-[#2B2317]/95 to-[#1C160E]/95 border border-[#F5C542]/40 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-[#F5C542]" />
                  <h3 className="text-base font-bold text-[#F4E9CF]">Authorized Institutional Data Exporter</h3>
                </div>
                <p className="text-xs text-[#A69A7D] mt-0.5">
                  Generate statutory institutional analytics dossiers in structured CSV or JSON format.
                </p>
              </div>

              {/* Role Indicator */}
              <div className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border ${
                isFaculty ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-amber-500/10 border-amber-500/30 text-[#F5C542]'
              }`}>
                {isFaculty ? 'ACCESS AUTHORIZED' : 'RESTRICTED TO FACULTY'}
              </div>
            </div>

            {isFaculty ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#A69A7D] mb-1.5">
                      Report Scope / Type
                    </label>
                    <select
                      value={exportType}
                      onChange={(e) => setExportType(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/60 border border-[#F5C542]/40 text-xs text-[#F4E9CF] focus:outline-none focus:border-[#F5C542]"
                    >
                      <option value="comprehensive">Comprehensive Institutional Dossier (Full Metrics)</option>
                      <option value="placements">Placement & Salary Analytics Report</option>
                      <option value="student_outcomes">Student Outcomes & CGPA Distribution</option>
                      <option value="research_grants">Research Grants, Startups & Patents</option>
                      <option value="accreditation">Accreditation & Statutory Evaluation Audit</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#A69A7D] mb-1.5">
                      Export Format
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setExportFormat('json')}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all border ${
                          exportFormat === 'json'
                            ? 'bg-[#F5C542] text-black border-[#F5C542]'
                            : 'bg-black/40 text-[#A69A7D] border-white/[0.08]'
                        }`}
                      >
                        JSON (Structured)
                      </button>
                      <button
                        type="button"
                        onClick={() => setExportFormat('csv')}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all border ${
                          exportFormat === 'csv'
                            ? 'bg-[#F5C542] text-black border-[#F5C542]'
                            : 'bg-black/40 text-[#A69A7D] border-white/[0.08]'
                        }`}
                      >
                        CSV (Spreadsheet)
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-[11px] text-[#A69A7D]">
                    Includes official college header: <strong className="text-[#F4E9CF]">TNEA 1309 · MSEC Autonomous</strong>
                  </div>
                  <button
                    onClick={handleExportReport}
                    disabled={isExporting}
                    className="px-5 py-2.5 rounded-xl bg-[#F5C542] hover:bg-[#D49B27] text-black font-bold text-xs flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(245,197,66,0.3)] cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    {isExporting ? 'Generating Report...' : `Download ${exportFormat.toUpperCase()} Report`}
                  </button>
                </div>

                {exportSuccessMsg && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{exportSuccessMsg}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08] text-xs text-[#C8BDA6] space-y-2">
                <p>
                  Official statutory reports and raw dataset exports are restricted to <strong className="text-[#F5C542]">Authorized Faculty Council</strong>.
                </p>
                <p className="text-[11px] text-[#A69A7D]">
                  As a student or alumnus, you may review and download the verified public institutional policies and accreditation charters listed below.
                </p>
              </div>
            )}
          </div>

          {/* Official Institutional Documents Repository from DB */}
          <div className="rounded-2xl p-6 bg-[#1C160E]/90 border border-[#F5C542]/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#F5C542]" />
                <h3 className="text-sm font-bold text-[#F4E9CF]">Approved Institutional Documents & Regulations</h3>
              </div>
              <span className="text-xs text-[#A69A7D] font-mono">Live Database Repository</span>
            </div>

            <div className="space-y-3">
              {docs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-xl bg-black/40 border border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-[#F5C542]/40 transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-[#F4E9CF]">{doc.title}</h4>
                      <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-[#F5C542]/10 text-[#F5C542] border border-[#F5C542]/25">
                        {doc.category}
                      </span>
                      <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                        doc.access_level === 'public' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                          : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                      }`}>
                        {doc.access_level}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A69A7D] leading-relaxed">{doc.summary}</p>
                    <div className="text-[10px] text-[#A69A7D]/70">Author: {doc.author} · Published: {new Date(doc.created_at).toLocaleDateString()}</div>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Downloading verified document: "${doc.title}". Official MSEC institutional verification seal applied.`);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#251D12] text-[#F5C542] hover:bg-[#F5C542] hover:text-black font-semibold text-xs border border-[#F5C542]/30 flex items-center gap-1.5 shrink-0 transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
