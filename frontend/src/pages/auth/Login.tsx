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
  MapPin,
  Award,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Info,
  X,
  Building,
  BookOpen,
  GraduationCap,
  Landmark,
  Compass,
  Calendar,
  Layers,
  ChevronRight,
  Menu
} from 'lucide-react';

export const Login: React.FC = () => {
  const { login, quickSwitchRole, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);

  // Close About drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAboutOpen(false);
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
      `${provider} Single Sign-On requires institutional Google Workspace federation for @msec.edu.in. For instant evaluation access, click any demo persona below.`
    );
  };

  return (
    <div className="min-h-screen text-[#172B45] flex flex-col justify-between relative overflow-x-hidden bg-[#0c2442]">
      {/* ========================================================= */}
      {/* FULL-SCREEN MSEC CAMPUS VIDEO BACKGROUND                  */}
      {/* ========================================================= */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isVideoPlaying ? 'opacity-85' : 'opacity-0'
          }`}
        >
          <source src="/videos/login-bg.mp4" type="video/mp4" />
        </video>

        {/* Official MSEC Website Colour Overlay (#0c2442 & #013483) */}
        <div className="absolute inset-0 bg-[#0c2442]/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c2442]/95 via-[#013483]/75 to-[#0c2442]/65" />
      </div>

      {/* ========================================================= */}
      {/* 1. TOP INSTITUTIONAL HEADER (EXACT MSEC WEBSITE PATTERN)  */}
      {/* ========================================================= */}
      <header className="w-full bg-[#013483] border-b-2 border-[#df1529] shadow-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Exact Banner from Screenshot & Website */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4.5 text-center sm:text-left">
            
            {/* TNEA Code White Button (Official MSEC Style) */}
            <div className="hidden lg:flex flex-col items-center justify-center bg-white rounded-xl px-3.5 py-1.5 shadow-md border border-slate-200 shrink-0 select-none">
              <span className="text-[11px] font-bold text-[#172B45] leading-tight uppercase tracking-wider">
                TNEA code
              </span>
              <span className="text-2xl font-black text-[#df1529] font-mono leading-none mt-0.5">
                1309
              </span>
            </div>

            {/* Crest inside rounded blue-bordered container (exact from user's image) */}
            <div className="p-1.5 rounded-xl border-2 border-[#005fcc] bg-[#0c2442] shrink-0 shadow-lg flex items-center justify-center">
              <img
                src="/images/msec-crest.png"
                alt="Meenakshi Sundararajan Engineering College Crest"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-md"
              />
            </div>

            {/* Institutional Title & Official Subtitles (exact layout from user's image) */}
            <div className="flex flex-col items-center sm:items-start">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-[30px] font-black text-white tracking-tight leading-tight">
                Meenakshi Sundararajan Engineering College
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-white/95 mt-1 tracking-wide">
                (An Autonomous Institution) | Managed by IIET Society
              </p>
              <p className="text-[11px] sm:text-xs text-white/90 mt-0.5">
                Approved by AICTE, New Delhi | Affiliated to Anna University, Chennai
              </p>
              <p className="text-[11px] sm:text-xs text-white/90 mt-0.5 font-medium">
                A Recognized Research Center by Anna University
              </p>
            </div>

          </div>

          {/* Right: Admissions 2026, About MSEC & Site Link */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 self-center md:self-center">
            
            {/* Admissions 2026 White Button (Official MSEC Style) */}
            <div className="hidden sm:flex flex-col items-center justify-center bg-white rounded-xl px-3.5 py-1.5 shadow-md border border-slate-200 select-none">
              <span className="text-[11px] font-bold text-[#172B45] leading-tight uppercase tracking-wider">
                Admissions
              </span>
              <span className="text-2xl font-black text-[#df1529] font-mono leading-none mt-0.5">
                2026
              </span>
            </div>

            {/* About MSEC Button in #df1529 Red */}
            <button
              type="button"
              onClick={() => setIsAboutOpen(true)}
              className="px-4 py-2 sm:py-2.5 rounded-xl bg-[#df1529] hover:bg-[#b31222] text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#df1529]/30 transition-all flex items-center gap-2 cursor-pointer active:scale-95 border border-white/20"
            >
              <Info className="w-4 h-4" />
              <span>About MSEC</span>
            </button>

            {/* Official Website Link */}
            <a
              href="https://msec.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 sm:py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs border border-white/25 transition-all flex items-center gap-1.5"
              title="Visit official college website"
            >
              <span>msec.edu.in</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/80" />
            </a>

          </div>

        </div>
      </header>

      {/* ========================================================= */}
      {/* MAIN CONTENT AREA — 2 COLUMN RESPONSIVE GRID              */}
      {/* ========================================================= */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* ========================================================= */}
          {/* LEFT SIDE — EXACT INFORMATION FROM HTTPS://MSEC.EDU.IN/   */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Card 1: 75 Years Legacy & Campus Overview from msec.edu.in */}
            <div className="bg-[#0c2442]/90 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#df1529] text-white">
                    75 Years Legacy
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#013483] text-white border border-white/20">
                    25 Years Engineering Excellence
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-300 hidden sm:inline">
                  TNEA Code: 1309
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  A Legacy That Shaped Generations. <br />
                  <span className="text-white">An Ecosystem Designed for the Future.</span>
                </h2>
                <div className="w-16 h-1 bg-[#df1529] rounded-full my-3" />
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Set across 15 acres in the heart of the city (363, Arcot Road, Kodambakkam, Chennai), MSEC brings learning, innovation, and career opportunity together.
                </p>
              </div>

              {/* Four Verified Capability Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {[
                  { title: 'Autonomous', desc: 'Conferred 2024' },
                  { title: 'NAAC "A" Grade', desc: 'AICTE Accredited' },
                  { title: 'Research Center', desc: 'Anna University' },
                  { title: 'NBA Accredited', desc: 'Core Engineering' },
                ].map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#013483]/60 border border-white/15 text-center">
                    <div className="text-xs font-bold text-white truncate">{item.title}</div>
                    <div className="text-[10px] text-slate-300 mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>

              {/* Centres of Excellence Snippet */}
              <div className="pt-2 border-t border-white/10 text-xs text-slate-200 flex flex-wrap items-center gap-y-1 gap-x-3">
                <span className="font-semibold text-white">Centres of Excellence:</span>
                <span className="text-slate-300">MSIIC (Industry & Innovation)</span>
                <span>•</span>
                <span className="text-slate-300">MSCIIC</span>
                <span>•</span>
                <span className="text-slate-300">MSCDC (Career Development)</span>
                <span>•</span>
                <span className="text-slate-300">IIC</span>
              </div>
            </div>

            {/* Card 2: MSGI NEXUS Ecosystem Block */}
            <div className="bg-[#013483]/85 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#df1529] flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-[#df1529]/40">
                    N
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                      MSGI <span className="text-white">NEXUS</span>
                      <span className="text-[10px] font-mono uppercase bg-[#0c2442] text-white px-2 py-0.5 rounded-full border border-white/20">
                        Institutional Intelligence
                      </span>
                    </div>
                    <p className="text-xs font-bold tracking-wide text-[#df1529] uppercase font-mono mt-0.5">
                      Intelligent Connections. Limitless Possibilities.
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0c2442]/70 border border-white/10 text-slate-200 text-xs">
                  <span className="w-2 h-2 rounded-full bg-[#df1529] animate-pulse" />
                  <span className="font-semibold text-[11px]">Autonomous Graph Online</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Empowering MSEC students, verified global alumni, researchers, and hiring partners with autonomous career pathways, mentorship graphs, and institutional intelligence.
              </p>

              {/* Live Institutional Network Visualizer */}
              <div className="relative h-44 sm:h-48 w-full bg-[#0c2442]/90 rounded-xl overflow-hidden border border-white/10">
                <NetworkCanvas className="w-full h-full" palette="msec" />
                <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-slate-300 pointer-events-none">
                  <span className="flex items-center gap-1.5 text-white font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#df1529] animate-pulse"></span>
                    MSEC Autonomous Graph Active
                  </span>
                  <span className="font-mono text-[10px] text-slate-300">14,250+ Verified Institutional Nodes</span>
                </div>
              </div>
            </div>

            {/* Card 3: Instant Evaluator 1-Click Persona Access */}
            <div className="bg-[#0c2442]/90 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-white/15 shadow-2xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-bold tracking-wider text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#df1529]" />
                  Instant Institutional Persona Access (1-Click Login)
                </span>
                <span className="text-[10px] text-slate-300 font-mono">PW: Password123!</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { role: 'student', name: 'Aryan Sen', subtitle: 'CSE Batch 2026' },
                  { role: 'alumni', name: 'Priya Sharma', subtitle: 'Alumni (Sony AI)' },
                  { role: 'faculty', name: 'Dr. K. Balaji', subtitle: 'HOD / Robotics' },
                  { role: 'recruiter', name: 'Naomi Sato', subtitle: 'Global Recruiter' },
                  { role: 'admin', name: 'College Admin', subtitle: 'Dean Academic' },
                ].map((demo) => (
                  <button
                    key={demo.role}
                    type="button"
                    onClick={() => handleDemoQuickLogin(demo.role as any)}
                    className="p-2.5 rounded-xl bg-[#013483]/60 hover:bg-[#013483] border border-white/15 hover:border-[#df1529] text-left transition-all duration-200 group cursor-pointer"
                  >
                    <div className="text-xs font-bold text-white group-hover:text-[#df1529] truncate transition-colors">
                      {demo.name}
                    </div>
                    <div className="text-[10px] text-slate-300 truncate mt-0.5">{demo.subtitle}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ========================================================= */}
          {/* RIGHT SIDE — TOP-RIGHT ABOUT CARD & WHITE LOGIN CARD      */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 w-full flex flex-col space-y-4">
            
            {/* Top-Right "About MSEC" Institutional Snapshot Card */}
            <div className="bg-[#0c2442]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-xl text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#df1529]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    About MSEC
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAboutOpen(true)}
                  className="text-[11px] font-bold text-[#df1529] hover:text-red-400 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Explore Full Profile</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                Founded in 2001 under the IIET Society. An Autonomous Institution affiliated to Anna University and approved by AICTE, cultivating engineering leaders across a 15-acre campus in Kodambakkam, Chennai.
              </p>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300 font-mono">
                <span>Kodambakkam, Chennai - 600024</span>
                <span className="text-[#df1529] font-bold">Estd. 2001</span>
              </div>
            </div>

            {/* Premium White Authentication Card */}
            <div className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(1,52,131,0.35)] p-6 sm:p-8 border border-slate-200 text-[#172B45] relative">
              
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#df1529] bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
                    MSEC Authentication
                  </span>
                  <span className="text-[10px] font-mono text-[#657386] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#013483]" />
                    256-Bit SSL Secured
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#013483] tracking-tight">
                  Welcome Back
                </h2>
                <p className="text-xs sm:text-sm text-[#657386]">
                  Sign in to your MSGI NEXUS account.
                </p>
              </div>

              {/* Error Alert */}
              {errorMsg && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-[#df1529] text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#df1529]" />
                  <span className="font-medium leading-relaxed">{errorMsg}</span>
                </div>
              )}

              {/* OAuth Notice */}
              {oauthNotice && (
                <div className="mb-5 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-[#013483] text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#013483]" />
                  <span className="leading-relaxed">{oauthNotice}</span>
                </div>
              )}

              {/* Main Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#172B45] block" htmlFor="email-input">
                    Institutional Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#657386]" />
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aryan.sen@msec.edu.in"
                      className="w-full bg-[#F1F4F7] border border-[#DCE3EA] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#172B45] placeholder-[#657386] focus:outline-none focus:border-[#013483] focus:ring-2 focus:ring-[#013483]/15 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#172B45]" htmlFor="password-input">
                      Password
                    </label>
                    <Link
                      to="/forgot-password"
                      className="text-xs font-semibold text-[#013483] hover:text-[#df1529] transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#657386]" />
                    <input
                      id="password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your security password"
                      className="w-full bg-[#F1F4F7] border border-[#DCE3EA] rounded-xl pl-10 pr-10 py-3 text-xs sm:text-sm text-[#172B45] placeholder-[#657386] focus:outline-none focus:border-[#013483] focus:ring-2 focus:ring-[#013483]/15 focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#657386] hover:text-[#172B45] transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#172B45] select-none font-medium">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-[#DCE3EA] text-[#df1529] focus:ring-[#df1529]/30 w-4 h-4 cursor-pointer accent-[#df1529]"
                    />
                    <span>Remember me on this device</span>
                  </label>
                  <span className="text-[10px] font-mono text-[#657386] bg-[#F1F4F7] px-2 py-0.5 rounded border border-[#DCE3EA]">
                    Trusted Device
                  </span>
                </div>

                {/* Primary CTA — Red SIGN IN Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-[#df1529] hover:bg-[#b31222] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-lg shadow-[#df1529]/25 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      SIGN IN <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#DCE3EA]" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold text-[#657386] tracking-wider">
                  <span className="bg-white px-3 py-0.5 rounded-full border border-[#DCE3EA]">
                    or authenticate with
                  </span>
                </div>
              </div>

              {/* Secondary Authentication — Google / Microsoft */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleOAuthClick('Google Workspace')}
                  className="py-2.5 px-3 rounded-xl bg-white border border-[#DCE3EA] hover:border-[#013483] hover:bg-[#F1F4F7] text-xs font-bold text-[#172B45] flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
                  onClick={() => handleOAuthClick('Microsoft 365')}
                  className="py-2.5 px-3 rounded-xl bg-white border border-[#DCE3EA] hover:border-[#013483] hover:bg-[#F1F4F7] text-xs font-bold text-[#172B45] flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <rect fill="#F25022" x="1" y="1" width="10" height="10" />
                    <rect fill="#7FBA00" x="13" y="1" width="10" height="10" />
                    <rect fill="#00A4EF" x="1" y="13" width="10" height="10" />
                    <rect fill="#FFB900" x="13" y="13" width="10" height="10" />
                  </svg>
                  <span>Microsoft</span>
                </button>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-5 border-t border-[#DCE3EA] text-center space-y-3">
                <p className="text-xs text-[#657386]">
                  Don't have an account?{' '}
                  <Link
                    to="/register"
                    className="font-extrabold text-[#df1529] hover:underline transition-colors"
                  >
                    Create Account
                  </Link>
                </p>

                <div className="flex items-center justify-center gap-3 text-[10px] text-[#657386] pt-1">
                  <a href="#" className="hover:text-[#013483] transition-colors">Institutional Privacy</a>
                  <span>•</span>
                  <a href="#" className="hover:text-[#013483] transition-colors">Terms of Use</a>
                  <span>•</span>
                  <a href="#" className="hover:text-[#013483] transition-colors">AICTE / Anna Univ</a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </main>

      {/* ========================================================= */}
      {/* 2. "ABOUT MSEC" SLIDE-OVER DRAWER (EXACT FROM MSEC.EDU.IN)*/}
      {/* ========================================================= */}
      {isAboutOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAboutOpen(false)}
          />

          {/* Slide-over Content Drawer */}
          <div className="relative w-full max-w-2xl bg-[#0c2442] border-l border-white/20 text-white shadow-2xl h-full overflow-y-auto p-6 sm:p-8 z-10 flex flex-col justify-between">
            
            <div className="space-y-6">
              {/* Drawer Header */}
              <div className="flex items-start justify-between pb-4 border-b border-white/15">
                <div className="flex items-center gap-3.5">
                  <div className="p-1.5 rounded-lg border border-[#005fcc] bg-[#0c2442] shrink-0">
                    <img
                      src="/images/msec-crest.png"
                      alt="MSEC Crest"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                      Meenakshi Sundararajan Engineering College
                    </h3>
                    <p className="text-xs text-[#df1529] font-semibold mt-0.5">
                      (An Autonomous Institution) | Managed by IIET Society
                    </p>
                    <p className="text-[11px] text-slate-300">
                      TNEA Counselling Code: 1309 • Estd. 2001
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAboutOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-all cursor-pointer"
                  title="Close About Drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tagline & Legacy Hero */}
              <div className="bg-[#013483] rounded-xl p-4 sm:p-5 border border-white/15 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#df1529] text-white px-2 py-0.5 rounded">
                    Our Legacy
                  </span>
                  <span className="text-xs font-semibold text-slate-300">
                    Educating Minds, Inspiring Hearts
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                  75 Years of Educational Legacy. <br />
                  25 Years of Engineering Excellence.
                </h4>
                <p className="text-xs text-slate-200 leading-relaxed">
                  A legacy that shaped generations. An ecosystem designed for the future. Set across 15 acres in the heart of the city (363, Arcot Road, Kodambakkam, Chennai), MSEC brings learning, innovation and opportunity together.
                </p>
              </div>

              {/* Vision & Mission from msec.edu.in */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#013483]/60 border border-white/15 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#df1529] text-xs font-bold uppercase tracking-wider">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Our Vision</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    To impart state-of-the-art technical education, including sterling values and shining character, producing engineers who contribute to nation building thereby achieving sustained development of society.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#013483]/60 border border-white/15 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[#df1529] text-xs font-bold uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    MSEC constantly strives to be a Centre of Excellence with the singular aim of producing students of outstanding academic excellence and sterling character to benefit society, our nation, and the world.
                  </p>
                </div>
              </div>

              {/* Core Values */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Institutional Core Values
                </h5>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { title: 'Academic Excellence', desc: 'Industry-relevant skills' },
                    { title: 'Community', desc: 'Social outreach & values' },
                    { title: 'Innovation', desc: 'Hands-on problem solving' },
                    { title: 'Global Perspective', desc: 'International benchmarks' },
                  ].map((v, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                      <div className="text-xs font-bold text-white">{v.title}</div>
                      <div className="text-[10px] text-slate-300 mt-0.5">{v.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Milestones from msec.edu.in/about.html */}
              <div className="space-y-2.5">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#df1529]" />
                  <span>Key Milestones (2001 - 2024)</span>
                </h5>
                <div className="space-y-2 text-xs text-slate-200 bg-[#013483]/40 p-4 rounded-xl border border-white/15">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#df1529] shrink-0">2001:</span>
                    <span>Established with CSE, ECE, and IT departments under the IIET Society.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#df1529] shrink-0">2011:</span>
                    <span>Mechanical Engineering added; PG Construction Engineering Management introduced.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#df1529] shrink-0">2019:</span>
                    <span>NBA accreditation conferred for Civil, CSE, ECE, and Mechanical.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#df1529] shrink-0">2021:</span>
                    <span>Artificial Intelligence and Data Science (AI&DS) Department launched.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#df1529] shrink-0">2022:</span>
                    <span>NAAC Accredited with ‘A’ Grade by AICTE.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#df1529] shrink-0">2023:</span>
                    <span>Recognized under section 2(f) & 12(B) of UGC; NBA compliance for Civil, CSE, ECE.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#df1529] shrink-0">2024:</span>
                    <span>Conferred Autonomous Status; launched ME Programs, MSIIC, and MSCDC.</span>
                  </div>
                </div>
              </div>

              {/* Centres of Excellence */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Centres of Excellence & Innovation
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="font-bold text-white">MSIIC</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Industry & Innovation Centre bridging student prototypes to production.</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="font-bold text-white">MSCDC</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Career Development Centre powering 100% placement readiness.</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Drawer Footer Actions */}
            <div className="pt-6 mt-6 border-t border-white/15 flex items-center justify-between gap-3">
              <a
                href="https://msec.edu.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#df1529] hover:bg-[#b31222] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <span>Visit Official MSEC Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* FOOTER BAR                                                */}
      {/* ========================================================= */}
      <footer className="w-full bg-[#013483] border-t border-white/15 py-3 relative z-10 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-[11px] text-white/90">
            © {new Date().getFullYear()} Meenakshi Sundararajan Engineering College (Autonomous) • 363, Arcot Road, Kodambakkam, Chennai - 600024
          </p>
          <div className="flex items-center gap-4 text-[11px] text-white/90">
            <span>TNEA Code: <strong className="text-white">1309</strong></span>
            <span>•</span>
            <button
              type="button"
              onClick={() => setIsAboutOpen(true)}
              className="text-white hover:text-red-200 transition-colors underline cursor-pointer"
            >
              About MSEC
            </button>
            <span>•</span>
            <a
              href="https://msec.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-red-200 transition-colors"
            >
              msec.edu.in
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Video Play/Pause Micro-Controller */}
      <div className="fixed bottom-12 right-4 z-20 flex items-center gap-2">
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
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#013483]/90 hover:bg-[#0c2442] border border-white/20 text-[10px] text-white transition-all shadow-xl backdrop-blur-xl group cursor-pointer"
          title={isVideoPlaying ? "Pause campus background video" : "Play campus background video"}
        >
          {isVideoPlaying ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-[#df1529] animate-pulse" />
              <Pause className="w-3 h-3 text-[#df1529]" />
              <span className="hidden sm:inline font-medium">Campus Video Active</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              <Play className="w-3 h-3 text-slate-300 group-hover:text-white" />
              <span className="hidden sm:inline font-medium">Play Video</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};
