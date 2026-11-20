import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { NetworkCanvas } from '../../components/auth/NetworkCanvas';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Play,
  Pause,
  Sparkles,
  ExternalLink,
  Info,
  X,
  Maximize2,
  Minimize2,
  Compass,
  Calendar,
  Award,
  Globe,
  GraduationCap,
  BookOpen,
  FileText,
  Shield
} from 'lucide-react';

const ROLE_PRESETS = {
  student: {
    key: 'student',
    label: 'Student',
    icon: GraduationCap,
    badge: 'MSEC STUDENT AUTHENTICATION',
    emailLabel: 'Student Institutional Email',
    placeholder: 'e.g. aryan.sen@msec.edu.in or student@msgi.nexus',
    defaultEmail: 'student@msgi.nexus',
    subtitle: 'Sign in to access academic intelligence, mentors & campus opportunities.',
    btnText: 'Sign In as Student',
    personaName: 'Aryan Sen',
    personaRole: 'Final Year CSE • Tokyo AI Aspirant',
  },
  alumni: {
    key: 'alumni',
    label: 'Alumni',
    icon: Globe,
    badge: 'GLOBAL ALUMNI AUTHENTICATION',
    emailLabel: 'Verified Alumni Email',
    placeholder: 'e.g. priya.sharma@sony.com or alumni@msgi.nexus',
    defaultEmail: 'alumni@msgi.nexus',
    subtitle: 'Connect with global chapters, career referrals & institutional legacy.',
    btnText: 'Sign In as Alumni',
    personaName: 'Priya Sharma',
    personaRole: 'Senior AI Engineer @ Sony AI Tokyo',
  },
  faculty: {
    key: 'faculty',
    label: 'Faculty',
    icon: BookOpen,
    badge: 'FACULTY & RESEARCH AUTHENTICATION',
    emailLabel: 'Faculty Institutional Email',
    placeholder: 'e.g. dr.tanaka@msec.edu.in or faculty@msgi.nexus',
    defaultEmail: 'faculty@msgi.nexus',
    subtitle: 'Access academic research, laboratory projects & student mentorship.',
    btnText: 'Sign In as Faculty',
    personaName: 'Dr. Tanaka',
    personaRole: 'Faculty • Autonomous Robotics & AI Dean',
  },
} as const;

type LoginRoleKey = keyof typeof ROLE_PRESETS;

export const Login: React.FC = () => {
  const { login, quickSwitchRole, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isWebsiteModalOpen, setIsWebsiteModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<'terms' | 'privacy' | null>(null);
  const [isMapExpanded, setIsMapExpanded] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<LoginRoleKey>('student');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);

  // Close drawers/modals on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAboutOpen(false);
        setIsWebsiteModalOpen(false);
        setLegalModalTab(null);
        setIsMapExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Return to intended page or default role landing
  const from = (location.state as any)?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setOauthNotice(null);

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both your institutional email and password.');
      return;
    }

    try {
      const res = await login(email, password, rememberMe);
      if (res.requires_verification) {
        navigate('/pending-verification', { state: { email, verification_url: res.verification_url } });
      } else {
        // Redirect by role
        const role = res.user?.role;
        if (role === 'admin') navigate('/institution');
        else if (role === 'recruiter') navigate('/career');
        else if (role === 'faculty') navigate('/collaboration');
        else navigate(from);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please verify your institutional credentials.');
    }
  };

  const handleDemoQuickLogin = async (role: 'student' | 'alumni' | 'faculty' | 'recruiter' | 'admin') => {
    setErrorMsg(null);
    setOauthNotice(null);
    try {
      await quickSwitchRole(role);
      if (role === 'admin') navigate('/institution');
      else if (role === 'recruiter') navigate('/career');
      else if (role === 'faculty') navigate('/collaboration');
      else navigate('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Demo persona login failed.');
    }
  };

  const handleOAuthClick = (provider: string) => {
    setOauthNotice(
      `${provider} Single Sign-On requires institutional federation. For instant evaluator access, select any demo persona below.`
    );
  };

  return (
    <div className="h-screen max-h-screen overflow-hidden text-[#F4E9CF] flex flex-col justify-between relative bg-black font-sans selection:bg-[#F5C542] selection:text-black">
      {/* ========================================================= */}
      {/* 1. HIGH-VISIBILITY CAMPUS VIDEO BACKGROUND                */}
      {/* ========================================================= */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isVideoPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/videos/login-bg.mp4" type="video/mp4" />
        </video>

        {/* Lightweight translucent dark grading */}
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[0.2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        <div className="absolute inset-0 bg-[#211C12]/15" />
      </div>

      {/* ========================================================= */}
      {/* 2. TOP HEADER BAR — FULLSCREEN FLUID WIDTH (EDGE-TO-EDGE) */}
      {/* ========================================================= */}
      <header className="w-full bg-black/45 border-b border-[#785e2f]/40 shadow-2xl sticky top-0 z-40 backdrop-blur-md shrink-0">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-1.5 sm:py-2 flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3">
          
          {/* Left: TNEA CODE Badge + MSEC Crest + College Name & Subtitles */}
          <div className="flex items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-between md:justify-start">
            
            {/* TNEA CODE 1309 Dark Gold Badge */}
            <div className="flex flex-col items-center justify-center bg-[#292113]/90 rounded-lg px-2.5 py-1 border border-[#785e2f]/70 shadow-md shrink-0 select-none">
              <span className="text-[8px] font-bold text-[#c8a860] leading-tight uppercase tracking-widest font-mono">
                TNEA CODE
              </span>
              <span className="text-base sm:text-lg font-black text-[#F5C542] font-mono leading-none mt-0.5">
                1309
              </span>
            </div>

            {/* Official MSEC Shield Crest */}
            <div className="p-1 rounded-lg bg-[#241c10]/60 border border-[#785e2f]/40 shrink-0">
              <img
                src="/images/msec-crest.png"
                alt="Meenakshi Sundararajan Engineering College Crest"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow"
              />
            </div>

            {/* College Title & Institutional Details */}
            <div className="flex flex-col">
              <h1 className="text-xs sm:text-sm md:text-base font-serif font-bold text-[#F4E9CF] tracking-tight leading-snug">
                Meenakshi Sundararajan Engineering College
              </h1>
              <p className="text-[9px] sm:text-[10px] text-[#C8BDA6] leading-tight mt-0.5">
                (An Autonomous Institution | Managed by IIET Society)
              </p>
              <p className="text-[8.5px] sm:text-[9.5px] text-[#A69A7D] leading-tight mt-0.5 hidden sm:block">
                Approved by AICTE, New Delhi | Affiliated to Anna University, Chennai • A Recognized Research Center
              </p>
            </div>

          </div>

          {/* Right: "Explore msec.edu.in", "About MSEC", External Link */}
          <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
            
            {/* "Explore msec.edu.in" Gold Pill Button */}
            <button
              type="button"
              onClick={() => setIsWebsiteModalOpen(true)}
              className="px-3 py-1 sm:py-1.5 rounded-lg bg-[#292113]/80 hover:bg-[#3d301b] text-[#F4E9CF] font-semibold text-xs border border-[#785e2f]/70 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
            >
              <Globe className="w-3 h-3 text-[#F5C542]" />
              <span>Explore msec.edu.in</span>
            </button>

            {/* "About MSEC" Gold Pill Button */}
            <button
              type="button"
              onClick={() => setIsAboutOpen(true)}
              className="px-3 py-1 sm:py-1.5 rounded-lg bg-[#292113]/80 hover:bg-[#3d301b] text-[#F4E9CF] font-semibold text-xs border border-[#785e2f]/70 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-sm"
            >
              <Info className="w-3 h-3 text-[#F5C542]" />
              <span>About MSEC</span>
            </button>

            {/* Direct Browser Link Button */}
            <a
              href="https://msec.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 sm:p-1.5 rounded-lg bg-[#292113]/80 hover:bg-[#3d301b] text-[#F4E9CF] border border-[#785e2f]/70 transition-all cursor-pointer"
              title="Open msec.edu.in in browser"
            >
              <ExternalLink className="w-3 h-3 text-[#C8BDA6]" />
            </a>

          </div>

        </div>
      </header>

      {/* ========================================================= */}
      {/* 3. MAIN WORKSPACE: STATIC ZERO-SCROLL VIEWPORT LAYOUT     */}
      {/* ========================================================= */}
      <main className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-1.5 sm:py-2.5 relative z-10 flex-1 flex items-center justify-center min-h-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center w-full max-h-full">

          {/* ========================================================= */}
          {/* LEFT SECTION — BRANDING & RELATIONSHIP GRAPH              */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-7 flex flex-col space-y-2.5 xl:space-y-3.5">
            
            {/* Logo, Title & Tagline */}
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center gap-3">
                <img
                  src="/images/nexus-logo.png"
                  alt="MSGI NEXUS"
                  className="h-11 sm:h-13 lg:h-15 w-auto object-contain drop-shadow-[0_4px_16px_rgba(245,197,66,0.4)] shrink-0 transition-transform duration-300 hover:scale-105 select-none"
                />
                <div>
                  <div className="text-xl sm:text-2xl lg:text-[26px] font-serif font-bold tracking-tight text-[#F4E9CF] flex items-center gap-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                    MSGI <span className="gold-gradient-text">NEXUS</span>
                  </div>
                  <p className="text-xs font-bold tracking-widest text-[#D9AA35] uppercase font-mono mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                    INTELLIGENT CONNECTIONS. LIMITLESS POSSIBILITIES.
                  </p>
                </div>
              </div>

              {/* Headline */}
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-[33px] font-serif font-bold text-[#F4E9CF] tracking-tight leading-[1.18] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                  Where Global Connections <br />
                  <span className="gold-gradient-text">Become Opportunities.</span>
                </h2>
                <p className="text-xs sm:text-[13px] md:text-sm text-[#F4E9CF]/90 max-w-xl xl:max-w-2xl leading-relaxed font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                  An intelligent institutional ecosystem connecting Meenakshi Sundararajan Engineering College students, accomplished alumni worldwide, faculty researchers, and leading industry partners across 32 countries.
                </p>
              </div>
            </div>

            {/* Global Network Intelligence Map Panel — Expanded Fully */}
            <div className="relative h-80 sm:h-96 lg:h-[420px] xl:h-[480px] 2xl:h-[530px] w-full bg-black/45 backdrop-blur-md rounded-2xl overflow-hidden border border-[#785e2f]/50 hover:border-[#F5C542]/50 shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-all duration-300 group">
              <NetworkCanvas className="w-full h-full" palette="gold" />

              {/* Expand to Fullscreen Action Button */}
              <button
                type="button"
                onClick={() => setIsMapExpanded(true)}
                className="absolute top-2.5 right-3.5 z-20 px-2.5 py-1 rounded-lg bg-black/60 hover:bg-[#292113] border border-[#785e2f]/70 hover:border-[#F5C542] text-[#F4E9CF] hover:text-[#F5C542] text-[10.5px] font-mono flex items-center gap-1.5 transition-all shadow-md cursor-pointer backdrop-blur-md active:scale-95 group-hover:border-[#F5C542]/70"
                title="Expand Global World Map to Fullscreen"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#F5C542]" />
                <span className="hidden sm:inline font-semibold">Expand Fullscreen</span>
              </button>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs sm:text-[11.5px] text-[#C8BDA6] pointer-events-none">
                <span className="flex items-center gap-2 text-[#F5C542] font-semibold drop-shadow-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F5C542] animate-pulse shadow-[0_0_10px_#F5C542]"></span>
                  Global Network Epicenter: Chennai (MSEC) Active
                </span>
                <span className="font-mono text-[10.5px] text-[#F4E9CF] hidden sm:inline drop-shadow-md font-medium">
                  14,250+ Verified Nodes in 32 Countries
                </span>
              </div>
            </div>

          </div>

          {/* ========================================================= */}
          {/* RIGHT LOGIN CARD — COMPACT VIEWPORT-PERFECT LUXURY CARD   */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 w-full flex justify-end">
            <div className="w-full max-w-lg lg:max-w-md xl:max-w-lg bg-black/40 backdrop-blur-md rounded-2xl p-4 sm:p-5 xl:p-5 border border-[#785e2f]/50 shadow-[0_15px_45px_rgba(0,0,0,0.7)] relative specular-highlight">
              
              {/* Badge */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#F5C542] bg-[#382D19]/60 border border-[#785e2f] px-2 py-0.5 rounded-full font-mono backdrop-blur-sm">
                  {ROLE_PRESETS[selectedRole].badge}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-0.5 mb-2.5">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F4E9CF] tracking-tight drop-shadow-sm">
                  Welcome Back
                </h3>
                <p className="text-[11px] sm:text-xs text-[#C8BDA6]">
                  {ROLE_PRESETS[selectedRole].subtitle}
                </p>
              </div>

              {/* 3 Dedicated Role Logins: STUDENT • ALUMNI • FACULTY */}
              <div className="space-y-1.5 mb-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="uppercase tracking-wider text-[#F5C542] font-bold flex items-center gap-1.5 drop-shadow-sm">
                    <Sparkles className="w-3 h-3 text-[#F5C542]" />
                    SELECT LOGIN PORTAL • 1-CLICK ACCESS
                  </span>
                  <span className="text-[9px] text-[#A69A7D]">3 Active Roles</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    {
                      role: 'student' as const,
                      title: 'STUDENT',
                      name: 'Aryan Sen',
                      subtitle: 'Final Year CSE',
                      icon: GraduationCap,
                    },
                    {
                      role: 'alumni' as const,
                      title: 'ALUMNI',
                      name: 'Priya Sharma',
                      subtitle: 'Sony AI Tokyo',
                      icon: Globe,
                    },
                    {
                      role: 'faculty' as const,
                      title: 'FACULTY',
                      name: 'Dr. Tanaka',
                      subtitle: 'Robotics Dean',
                      icon: BookOpen,
                    },
                  ].map((demo) => {
                    const Icon = demo.icon;
                    const isCur = selectedRole === demo.role;
                    return (
                      <button
                        key={demo.role}
                        type="button"
                        onClick={() => {
                          setSelectedRole(demo.role);
                          setEmail(ROLE_PRESETS[demo.role].defaultEmail);
                          setPassword('Password123!');
                          setErrorMsg(null);
                        }}
                        onDoubleClick={() => handleDemoQuickLogin(demo.role)}
                        className={`p-2 rounded-xl border text-left transition-all duration-200 cursor-pointer backdrop-blur-sm relative group ${
                          isCur
                            ? 'bg-gradient-to-b from-[#F5C542]/20 to-[#382D19]/60 border-[#F5C542] shadow-[0_0_12px_rgba(245,197,66,0.25)]'
                            : 'bg-black/35 hover:bg-black/55 border-[#594522]/50 hover:border-[#F5C542]/60'
                        }`}
                        title={`Click to switch to ${demo.title} portal. Double-click to sign in instantly.`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`text-[11px] sm:text-xs font-mono font-bold tracking-wider ${
                              isCur ? 'text-[#F5C542]' : 'text-[#F4E9CF] group-hover:text-[#F5C542]'
                            }`}
                          >
                            {demo.title}
                          </span>
                          <Icon
                            className={`w-3.5 h-3.5 ${
                              isCur ? 'text-[#F5C542]' : 'text-[#A69A7D] group-hover:text-[#F5C542]'
                            }`}
                          />
                        </div>
                        <div
                          className={`text-[10.5px] font-semibold truncate ${
                            isCur ? 'text-[#F4E9CF]' : 'text-[#C8BDA6]'
                          }`}
                        >
                          {demo.name}
                        </div>
                        <div className="text-[8.5px] text-[#A69A7D] truncate mt-0.5">{demo.subtitle}</div>
                      </button>
                    );
                  })}
                </div>

                {/* 1-Click Fast Login Shortcut Pill inside the card */}
                <div className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/40 border border-[#594522]/40 text-[10px]">
                  <span className="text-[#C8BDA6]">
                    Active: <strong className="text-[#F4E9CF]">{ROLE_PRESETS[selectedRole].personaName}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDemoQuickLogin(selectedRole)}
                    className="text-[#F5C542] hover:text-[#fff2d1] font-mono font-bold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>1-Click Sign In</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>

              {/* Error Alert */}
              {errorMsg && (
                <div className="mb-3 p-2.5 rounded-lg bg-red-950/60 backdrop-blur-md border border-red-500/40 text-red-200 text-xs flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                  <span className="font-medium leading-tight">{errorMsg}</span>
                </div>
              )}

              {/* OAuth Notice */}
              {oauthNotice && (
                <div className="mb-3 p-2.5 rounded-lg bg-[#292113]/90 backdrop-blur-md border border-[#F5C542]/30 text-[#F4E9CF] text-xs flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-[#F5C542] shrink-0 mt-0.5" />
                  <span className="leading-tight">{oauthNotice}</span>
                </div>
              )}

              {/* Main Login Form */}
              <form onSubmit={handleSubmit} className="space-y-2.5">
                {/* Email Address */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold text-[#F4E9CF] block drop-shadow-sm" htmlFor="email-input">
                      {ROLE_PRESETS[selectedRole].emailLabel}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setEmail(ROLE_PRESETS[selectedRole].defaultEmail);
                        setPassword('Password123!');
                      }}
                      className="text-[10px] text-[#F5C542] hover:text-[#f3db98] transition-colors font-mono font-medium cursor-pointer"
                    >
                      Quick-fill Demo
                    </button>
                  </div>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A69A7D]" />
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={ROLE_PRESETS[selectedRole].placeholder}
                      className="w-full bg-black/35 backdrop-blur-sm border border-[#594522]/50 hover:bg-black/45 focus:bg-black/55 focus:border-[#F5C542] rounded-lg pl-9 pr-3 py-2 text-xs text-[#F4E9CF] placeholder-[#786c52] focus:outline-none focus:ring-1 focus:ring-[#F5C542]/30 transition-all shadow-inner"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold text-[#F4E9CF] drop-shadow-sm" htmlFor="password-input">
                      Password
                    </label>
                    <Link
                      to="/forgot-password"
                      className="text-[10px] text-[#F5C542] hover:text-[#f3db98] transition-colors font-medium drop-shadow-sm"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A69A7D]" />
                    <input
                      id="password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your security password"
                      className="w-full bg-black/35 backdrop-blur-sm border border-[#594522]/50 hover:bg-black/45 focus:bg-black/55 focus:border-[#F5C542] rounded-lg pl-9 pr-9 py-2 text-xs text-[#F4E9CF] placeholder-[#786c52] focus:outline-none focus:ring-1 focus:ring-[#F5C542]/30 transition-all shadow-inner"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A69A7D] hover:text-[#F4E9CF] transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-0.5">
                  <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-[#C8BDA6] select-none font-medium">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-black/50 border-[#594522] text-[#F5C542] focus:ring-[#F5C542]/30 w-3 h-3 cursor-pointer accent-[#F5C542]"
                    />
                    <span>Remember me</span>
                  </label>
                </div>

                {/* Primary CTA — Dynamic Role Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] hover:brightness-110 active:scale-[0.99] text-[#141009] font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-[#F5C542]/20 hover:shadow-[0_0_20px_rgba(245,197,66,0.45)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-1 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-[#141009] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      {ROLE_PRESETS[selectedRole].btnText} <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-2.5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#594522]/40" />
                </div>
                <div className="relative flex justify-center text-[9px] uppercase font-bold text-[#A69A7D] tracking-wider">
                  <span className="bg-black/50 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-[#594522]/40">
                    OR AUTHENTICATE WITH
                  </span>
                </div>
              </div>

              {/* Secondary Authentication — Google / GitHub */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleOAuthClick('Google Workspace')}
                  className="py-1.5 px-2.5 rounded-lg bg-black/35 hover:bg-black/55 backdrop-blur-sm border border-[#594522]/50 hover:border-[#F5C542]/60 text-[11px] font-semibold text-[#F4E9CF] flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2-6.4-4.8L1.9 16.4C3.7 20.1 7.5 23 12 23z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOAuthClick('GitHub')}
                  className="py-1.5 px-2.5 rounded-lg bg-black/35 hover:bg-black/55 backdrop-blur-sm border border-[#594522]/50 hover:border-[#F5C542]/60 text-[11px] font-semibold text-[#F4E9CF] flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 shrink-0 fill-current" viewBox="0 0 24 24">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>GitHub</span>
                </button>
              </div>

              {/* Card Footer */}
              <div className="mt-2.5 pt-2 border-t border-[#594522]/40 text-center space-y-1">
                <p className="text-[11px] text-[#C8BDA6]">
                  New to MSGI NEXUS?{' '}
                  <Link
                    to="/register"
                    className="font-bold text-[#F5C542] hover:underline transition-colors"
                  >
                    Create an account
                  </Link>
                </p>

                <div className="flex items-center justify-center gap-2.5 text-[9.5px] text-[#A69A7D]">
                  <button
                    type="button"
                    onClick={() => setLegalModalTab('terms')}
                    className="hover:text-[#F5C542] transition-colors cursor-pointer hover:underline"
                  >
                    Terms of Service
                  </button>
                  <span>•</span>
                  <button
                    type="button"
                    onClick={() => setLegalModalTab('privacy')}
                    className="hover:text-[#F5C542] transition-colors cursor-pointer hover:underline"
                  >
                    Privacy Policy
                  </button>
                  <span>•</span>
                  <span className="text-[#A69A7D]">Anna University Approved</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* ========================================================= */}
      {/* 4B. EXPANDED FULLSCREEN GLOBAL WORLD MAP MODAL            */}
      {/* ========================================================= */}
      {isMapExpanded && (
        <div className="fixed inset-0 z-50 overflow-hidden flex flex-col bg-black/92 backdrop-blur-2xl p-3 sm:p-5 lg:p-6 animate-in fade-in duration-200">
          {/* Fullscreen Map Header Bar */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#785e2f]/50 shrink-0">
            <div className="flex items-center gap-3">
              <img
                src="/images/nexus-logo.png"
                alt="MSGI NEXUS"
                className="h-10 w-auto object-contain drop-shadow"
              />
              <div>
                <div className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] flex items-center gap-2">
                  MSGI <span className="gold-gradient-text">NEXUS</span> — Global Network Epicenter
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#D9AA35] font-mono uppercase tracking-wider">
                  Chennai Hub (13.0827° N, 80.2707° E) • Connected Worldwide across 32 Countries
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsMapExpanded(false)}
                className="px-3 py-1.5 rounded-lg bg-[#292113] hover:bg-[#382D19] border border-[#785e2f] hover:border-[#F5C542] text-[#F4E9CF] hover:text-[#F5C542] text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Minimize2 className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>Exit Fullscreen</span>
                <span className="text-[9px] text-[#A69A7D] ml-1 bg-black/50 px-1 py-0.2 rounded border border-[#594522]/50">ESC</span>
              </button>
            </div>
          </div>

          {/* Fullscreen Interactive Canvas */}
          <div className="flex-1 w-full h-full relative rounded-2xl overflow-hidden border border-[#785e2f]/60 bg-black/60 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
            <NetworkCanvas className="w-full h-full" palette="gold" />
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs sm:text-sm text-[#C8BDA6] pointer-events-none">
              <span className="flex items-center gap-2 text-[#F5C542] font-semibold drop-shadow-md">
                <span className="w-3 h-3 rounded-full bg-[#F5C542] animate-pulse shadow-[0_0_12px_#F5C542]"></span>
                Chennai HQ Epicenter (MSEC) Active • 11 Autonomous Global Chapters
              </span>
              <span className="font-mono text-[#F4E9CF] font-medium drop-shadow-md hidden sm:inline">
                14,250+ Verified Institutional Nodes • Live Autonomous Telemetry
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. EMBEDDED OFFICIAL MSEC WEBSITE INTERACTIVE MODAL       */}
      {/* ========================================================= */}
      {isWebsiteModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-2 sm:p-6">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
            onClick={() => setIsWebsiteModalOpen(false)}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-6xl h-[90vh] bg-[#18140e] border border-[#785e2f] rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10">
            {/* Modal Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#241c10] border-b border-[#785e2f]/50 text-white">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-[#F5C542]" />
                <span className="font-bold text-sm text-[#F4E9CF]">Meenakshi Sundararajan Engineering College — Official Portal</span>
                <span className="text-xs font-mono text-[#A69A7D] hidden sm:inline">(https://msec.edu.in)</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://msec.edu.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg bg-[#382d19] hover:bg-[#44351f] text-xs font-semibold text-[#F4E9CF] border border-[#785e2f]/40 flex items-center gap-1.5 transition-all"
                >
                  <span>Open in Browser</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsWebsiteModalOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F4E9CF] transition-all cursor-pointer"
                  title="Close Website Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Live iframe of msec.edu.in */}
            <div className="flex-1 w-full h-full bg-white relative">
              <iframe
                src="https://msec.edu.in/"
                title="MSEC Official Website"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. "ABOUT MSEC" SLIDE-OVER DRAWER                         */}
      {/* ========================================================= */}
      {isAboutOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAboutOpen(false)}
          />

          {/* Slide-over Content Drawer */}
          <div className="relative w-full max-w-2xl bg-[#18140e] border-l border-[#785e2f]/50 text-[#F4E9CF] shadow-2xl h-full overflow-y-auto p-6 sm:p-8 z-10 flex flex-col justify-between">
            
            <div className="space-y-6">
              {/* Drawer Header */}
              <div className="flex items-start justify-between pb-4 border-b border-[#785e2f]/30">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/msec-crest.png"
                    alt="MSEC Crest"
                    className="w-11 h-11 object-contain"
                  />
                  <div>
                    <h4 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] leading-tight">
                      Meenakshi Sundararajan Engineering College
                    </h4>
                    <p className="text-xs text-[#F5C542] font-semibold mt-0.5">
                      (An Autonomous Institution | Managed by IIET Society)
                    </p>
                    <p className="text-[11px] text-[#A69A7D] font-mono">
                      TNEA Counselling Code: 1309 • Estd. 2001
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAboutOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4E9CF] transition-all cursor-pointer"
                  title="Close About Drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tagline & Legacy Hero */}
              <div className="bg-[#241c10] rounded-xl p-4 sm:p-5 border border-[#785e2f]/40 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F5C542] text-[#141009] px-2 py-0.5 rounded font-mono">
                    Our Legacy
                  </span>
                  <span className="text-xs font-semibold text-[#C8BDA6]">
                    Educating Minds, Inspiring Hearts
                  </span>
                </div>
                <h5 className="text-base sm:text-lg font-serif font-bold text-[#F4E9CF] leading-snug">
                  75 Years of Educational Legacy. <br />
                  25 Years of Engineering Excellence.
                </h5>
                <p className="text-xs text-[#C8BDA6] leading-relaxed">
                  A legacy that shaped generations. An ecosystem designed for the future. Set across 15 acres in the heart of the city (363, Arcot Road, Kodambakkam, Chennai), MSEC brings learning, innovation and opportunity together.
                </p>
              </div>

              {/* Vision & Mission */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#241c10]/70 border border-[#785e2f]/30 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#F5C542] text-xs font-bold uppercase tracking-wider">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Our Vision</span>
                  </div>
                  <p className="text-[11px] text-[#C8BDA6] leading-relaxed">
                    To impart state-of-the-art technical education, including sterling values and shining character, producing engineers who contribute to nation building thereby achieving sustained development of society.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#241c10]/70 border border-[#785e2f]/30 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#F5C542] text-xs font-bold uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-[11px] text-[#C8BDA6] leading-relaxed">
                    MSEC constantly strives to be a Centre of Excellence with the singular aim of producing students of outstanding academic excellence and sterling character to benefit society, our nation, and the world.
                  </p>
                </div>
              </div>

              {/* Milestones */}
              <div className="space-y-2.5">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#A69A7D] flex items-center gap-1.5 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Key Milestones (2001 - 2024)</span>
                </h5>
                <div className="space-y-2 text-xs text-[#C8BDA6] bg-[#241c10]/50 p-4 rounded-xl border border-[#785e2f]/30">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#F5C542] shrink-0">2001:</span>
                    <span>Established with CSE, ECE, and IT departments under the IIET Society.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#F5C542] shrink-0">2011:</span>
                    <span>Mechanical Engineering added; PG Construction Engineering Management introduced.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#F5C542] shrink-0">2019:</span>
                    <span>NBA accreditation conferred for Civil, CSE, ECE, and Mechanical.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#F5C542] shrink-0">2021:</span>
                    <span>Artificial Intelligence and Data Science (AI&DS) Department launched.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#F5C542] shrink-0">2022:</span>
                    <span>NAAC Accredited with ‘A’ Grade by AICTE.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#F5C542] shrink-0">2023:</span>
                    <span>Recognized under section 2(f) & 12(B) of UGC; NBA compliance for Civil, CSE, ECE.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#F5C542] shrink-0">2024:</span>
                    <span>Conferred Autonomous Status; launched ME Programs, MSIIC, and MSCDC.</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Drawer Footer Actions */}
            <div className="pt-6 mt-6 border-t border-[#785e2f]/30 flex items-center justify-between gap-3">
              <a
                href="https://msec.edu.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] text-[#141009] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <span>Visit Official Website (msec.edu.in)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. LEGAL MODAL (TERMS OF SERVICE & PRIVACY POLICY)        */}
      {/* ========================================================= */}
      {legalModalTab && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-3 sm:p-6">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
            onClick={() => setLegalModalTab(null)}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-3xl max-h-[88vh] bg-[#18140e] border border-[#785e2f] rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10 text-[#F4E9CF]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#241c10] border-b border-[#785e2f]/50">
              <div className="flex items-center gap-3">
                <img
                  src="/images/msec-crest.png"
                  alt="MSEC Crest"
                  className="w-7 h-7 object-contain"
                />
                <div>
                  <h4 className="text-sm sm:text-base font-serif font-bold text-[#F4E9CF] leading-tight">
                    MSGI NEXUS Legal & Governance Portal
                  </h4>
                  <p className="text-[10px] text-[#A69A7D] font-mono">
                    Meenakshi Sundararajan Engineering College (Autonomous)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLegalModalTab(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F4E9CF] transition-all cursor-pointer"
                title="Close Dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tab Navigation */}
            <div className="flex items-center border-b border-[#785e2f]/40 bg-[#1f180e] px-5 pt-2 gap-4">
              <button
                type="button"
                onClick={() => setLegalModalTab('terms')}
                className={`pb-2.5 text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                  legalModalTab === 'terms'
                    ? 'border-[#F5C542] text-[#F5C542]'
                    : 'border-transparent text-[#A69A7D] hover:text-[#F4E9CF]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Terms of Service</span>
              </button>

              <button
                type="button"
                onClick={() => setLegalModalTab('privacy')}
                className={`pb-2.5 text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                  legalModalTab === 'privacy'
                    ? 'border-[#F5C542] text-[#F5C542]'
                    : 'border-transparent text-[#A69A7D] hover:text-[#F4E9CF]'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Privacy Policy</span>
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 text-xs sm:text-sm leading-relaxed text-[#C8BDA6]">
              {legalModalTab === 'terms' ? (
                <div className="space-y-5">
                  <div className="p-3.5 rounded-xl bg-[#241c10] border border-[#785e2f]/30 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5C542] font-mono">
                      Institutional Usage Terms • Effective Academic Year 2024-2026
                    </div>
                    <p className="text-xs text-[#F4E9CF]">
                      These terms govern access to MSGI NEXUS, an institutional intelligence and alumni engagement platform managed by IIET Society for Meenakshi Sundararajan Engineering College.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">1. Authorized Access & Identity Verification</h5>
                    <p>
                      Access to MSGI NEXUS is restricted to verified students, enrolled scholars, bonafide alumni, faculty members, and authorized institutional partners of Meenakshi Sundararajan Engineering College (MSEC, TNEA Code 1309). Users agree to provide accurate institutional credentials and maintain the confidentiality of their authentication tokens.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">2. Academic Integrity & Professional Conduct</h5>
                    <p>
                      All interactions across the Relationship Graph, Global Connect, Mentorship Circles, and Discussion Communities must adhere to the MSEC Code of Conduct and Anna University Disciplinary Standards. Harassment, unauthorized commercial solicitation, impersonation, or academic dishonesty will result in immediate credential revocation.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">3. Intellectual Property & Research Collaboration</h5>
                    <p>
                      Research publications, patent disclosures, and student innovation artifacts submitted through the Innovation & Research Modules remain protected under institutional intellectual property guidelines. Authors retain attribution while granting MSEC non-exclusive academic review privileges.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">4. AI Career Twin & Recommendation Services</h5>
                    <p>
                      Career Twin readiness scores, skill gap analyses, and automated job matching are algorithmically generated guidance tools designed to empower students and alumni. Final hiring, interview, and admission decisions rest solely with the respective partner enterprises and institutions.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">5. Regulatory Compliance & Governance</h5>
                    <p>
                      MSGI NEXUS is operated in compliance with AICTE guidelines, Anna University autonomous institutional regulations, and applicable digital governance policies. MSEC reserves the right to audit access logs to safeguard institutional cyber security.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="p-3.5 rounded-xl bg-[#241c10] border border-[#785e2f]/30 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5C542] font-mono">
                      Institutional Data Privacy Policy • Updated 2026
                    </div>
                    <p className="text-xs text-[#F4E9CF]">
                      Meenakshi Sundararajan Engineering College is committed to safeguarding personal, academic, and professional telemetry for all community members.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">1. Information We Collect</h5>
                    <ul className="list-disc list-inside space-y-1 pl-1">
                      <li><strong className="text-[#F4E9CF]">Academic & Identity Records:</strong> Full name, institutional roll number, department, graduation year, and official MSEC email address.</li>
                      <li><strong className="text-[#F4E9CF]">Professional & Career Telemetry:</strong> Resume data, employer, designation, LinkedIn references, verified alumni chapter status, and mentor preferences.</li>
                      <li><strong className="text-[#F4E9CF]">System Usage:</strong> Session activity, RAG intelligence query history, and role-based access logs for security audits.</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">2. How Your Data Is Utilized</h5>
                    <p>
                      Your data is utilized exclusively for institutional connectivity, verified alumni networking, mentorship pairing, career opportunities via CareerBridge, and academic analytics. We strictly adhere to a <span className="text-[#F5C542] font-semibold">Zero-Commercial-Sale</span> policy: institutional data is never sold, leased, or monetized with third-party advertising brokers.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">3. Security & Cryptographic Protection</h5>
                    <p>
                      All network traffic is encrypted via 256-bit TLS protocols with JSON Web Token (JWT) role-based authorization. Database storage is protected by cryptographic hashing, automated backups, and strict firewall perimeters.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">4. Data Access, Correction & Deletion</h5>
                    <p>
                      Students, alumni, and faculty may review, amend, or request privacy masking of their profiles through their account preferences or by contacting the Institutional Data Protection Officer.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-bold text-[#F4E9CF] text-sm">5. Institutional Privacy Officer Contact</h5>
                    <p>
                      For privacy inquiries or compliance verification, contact: <br />
                      <span className="font-mono text-[#F5C542]">dpo@msec.edu.in</span> • Office of the Registrar, Meenakshi Sundararajan Engineering College, 363, Arcot Road, Kodambakkam, Chennai - 600024.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 bg-[#241c10] border-t border-[#785e2f]/40 flex items-center justify-between">
              <span className="text-[10px] text-[#A69A7D] font-mono">
                Approved by Anna University & MSEC Governance Council
              </span>
              <button
                type="button"
                onClick={() => setLegalModalTab(null)}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#f7cb4d] via-[#F5C542] to-[#e5b834] text-[#141009] font-bold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md"
              >
                Understood & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Video Background Play/Pause Controller */}
      <div className="fixed bottom-4 right-4 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (videoRef.current) {
              if (isVideoPlaying) {
                videoRef.current.pause();
                setIsVideoPlaying(false);
              } else {
                videoRef.current.play();
                setIsVideoPlaying(true);
              }
            }
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-[#785e2f]/50 text-[10px] text-[#C8BDA6] hover:text-[#F4E9CF] transition-all shadow-xl backdrop-blur-xl group cursor-pointer"
          title={isVideoPlaying ? "Pause ambient background video" : "Play ambient background video"}
        >
          {isVideoPlaying ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542] animate-pulse" />
              <Pause className="w-3 h-3 text-[#F5C542]" />
              <span className="hidden sm:inline font-medium">Ambient Video Active</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-[#A69A7D]" />
              <Play className="w-3 h-3 text-[#A69A7D] group-hover:text-[#F5C542]" />
              <span className="hidden sm:inline font-medium">Ambient Video Paused</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};
