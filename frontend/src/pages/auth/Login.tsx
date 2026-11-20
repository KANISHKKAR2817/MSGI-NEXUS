import React, { useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { NetworkCanvas } from '../../components/auth/NetworkCanvas';
import { MSECLogo } from '../../components/common/MSECLogo';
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
  CheckCircle2
} from 'lucide-react';

export const Login: React.FC = () => {
  const { login, quickSwitchRole, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);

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
    <div className="min-h-screen text-[#172B45] flex flex-col justify-center relative overflow-x-hidden bg-[#102947]">
      {/* ========================================================= */}
      {/* 2. FULL-SCREEN MSEC CAMPUS VIDEO BACKGROUND               */}
      {/* ========================================================= */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isVideoPlaying ? 'opacity-90' : 'opacity-0'
          }`}
        >
          <source src="/videos/login-bg.mp4" type="video/mp4" />
        </video>

        {/* Official Dark Navy Overlay & Subtle Navy Gradient */}
        {/* Navy #102947 dominates while keeping the campus video clearly visible */}
        <div className="absolute inset-0 bg-[#102947]/75 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102947]/95 via-[#102947]/75 to-[#102947]/60" />
      </div>

      {/* Main Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-6rem)]">

          {/* ========================================================= */}
          {/* 3 & 4. LEFT SIDE — COLLEGE IDENTITY & MSGI NEXUS BRANDING */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 lg:space-y-8 pr-0 lg:pr-4">
            
            {/* College Crest & Official Identity Header */}
            <div className="bg-[#102947]/80 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-start sm:items-center gap-4">
                <MSECLogo size={68} className="shrink-0" />
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E5252A] text-white">
                    <Award className="w-3 h-3" />
                    NBA & NAAC Accredited
                  </span>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight uppercase">
                    Meenakshi Sundararajan <br />
                    <span className="text-white">Engineering College</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#E5252A] shrink-0" />
                    <span>Kodambakkam, Chennai, Tamil Nadu • Affiliated to Anna University • Approved by AICTE</span>
                  </p>
                </div>
              </div>

              {/* Red Accent Divider */}
              <div className="w-16 h-1 bg-[#E5252A] rounded-full my-3" />

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                A distinguished institution of technical education founded under the aegis of the IIET Society, dedicated to academic distinction, ethical engineering, industry innovation, and global career leadership.
              </p>
            </div>

            {/* MSGI NEXUS Platform Branding Block */}
            <div className="bg-[#172D48]/85 backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E5252A] flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-[#E5252A]/40">
                    N
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                      MSGI <span className="text-[#FFFFFF]">NEXUS</span>
                      <span className="text-[10px] font-mono uppercase bg-[#102947] text-white px-2 py-0.5 rounded-full border border-white/20">
                        Official MSEC Portal
                      </span>
                    </div>
                    <p className="text-xs font-bold tracking-wide text-[#E5252A] uppercase font-mono mt-0.5">
                      Intelligent Connections. Limitless Possibilities.
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#102947]/70 border border-white/10 text-slate-200 text-xs">
                  <span className="w-2 h-2 rounded-full bg-[#E5252A] animate-pulse" />
                  <span className="font-semibold text-[11px]">Campus Network Live</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                An intelligent institutional ecosystem connecting students, alumni, faculty, recruiters, and global opportunities across research labs, industry consortia, and international chapters.
              </p>

              {/* Live Institutional Network Visualizer */}
              <div className="relative h-48 sm:h-52 w-full bg-[#102947]/90 rounded-xl overflow-hidden border border-white/10">
                <NetworkCanvas className="w-full h-full" palette="msec" />
                <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-slate-300 pointer-events-none">
                  <span className="flex items-center gap-1.5 text-white font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#E5252A] animate-pulse"></span>
                    MSEC Relationship Graph Active
                  </span>
                  <span className="font-mono text-[10px] text-slate-300">14,250+ Verified Institutional Nodes</span>
                </div>
              </div>
            </div>

            {/* Instant Evaluator Persona Quick Access */}
            <div className="bg-[#102947]/80 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-white/15 shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-bold tracking-wider text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#E5252A]" />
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
                    className="p-2.5 rounded-xl bg-[#172D48] hover:bg-[#102947] border border-white/15 hover:border-[#E5252A] text-left transition-all duration-200 group cursor-pointer"
                  >
                    <div className="text-xs font-bold text-white group-hover:text-[#E5252A] truncate transition-colors">
                      {demo.name}
                    </div>
                    <div className="text-[10px] text-slate-300 truncate mt-0.5">{demo.subtitle}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ========================================================= */}
          {/* 5. RIGHT SIDE — PREMIUM WHITE LOGIN CARD                  */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(16,41,71,0.4)] p-6 sm:p-8 sm:py-9 border border-[#DCE3EA] text-[#172B45] relative">
              
              {/* College Mini Seal & Card Header */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#E5252A] bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
                    MSEC Authentication
                  </span>
                  <span className="text-[10px] font-mono text-[#657386] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#102947]" />
                    256-Bit SSL Secured
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102947] tracking-tight">
                  Welcome Back
                </h2>
                <p className="text-xs sm:text-sm text-[#657386]">
                  Sign in to your MSGI NEXUS account.
                </p>
              </div>

              {/* Error Alert */}
              {errorMsg && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-[#E5252A] text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#E5252A]" />
                  <span className="font-medium leading-relaxed">{errorMsg}</span>
                </div>
              )}

              {/* OAuth Notice */}
              {oauthNotice && (
                <div className="mb-5 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-[#102947] text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#102947]" />
                  <span className="leading-relaxed">{oauthNotice}</span>
                </div>
              )}

              {/* Main Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Institutional Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#172B45] block" htmlFor="email-input">
                    Email Address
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
                      className="w-full bg-[#F1F4F7] border border-[#DCE3EA] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#172B45] placeholder-[#657386] focus:outline-none focus:border-[#102947] focus:ring-2 focus:ring-[#102947]/15 focus:bg-white transition-all"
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
                      className="text-xs font-semibold text-[#102947] hover:text-[#E5252A] transition-colors"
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
                      className="w-full bg-[#F1F4F7] border border-[#DCE3EA] rounded-xl pl-10 pr-10 py-3 text-xs sm:text-sm text-[#172B45] placeholder-[#657386] focus:outline-none focus:border-[#102947] focus:ring-2 focus:ring-[#102947]/15 focus:bg-white transition-all"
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
                      className="rounded border-[#DCE3EA] text-[#E5252A] focus:ring-[#E5252A]/30 w-4 h-4 cursor-pointer accent-[#E5252A]"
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
                  className="w-full py-3.5 rounded-xl bg-[#E5252A] hover:bg-[#c81e22] active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-lg shadow-[#E5252A]/25 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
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
                  className="py-2.5 px-3 rounded-xl bg-white border border-[#DCE3EA] hover:border-[#102947] hover:bg-[#F1F4F7] text-xs font-bold text-[#172B45] flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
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
                  className="py-2.5 px-3 rounded-xl bg-white border border-[#DCE3EA] hover:border-[#102947] hover:bg-[#F1F4F7] text-xs font-bold text-[#172B45] flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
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
                    className="font-extrabold text-[#E5252A] hover:underline transition-colors"
                  >
                    Create Account
                  </Link>
                </p>

                <div className="flex items-center justify-center gap-3 text-[10px] text-[#657386] pt-1">
                  <a href="#" className="hover:text-[#102947] transition-colors">Institutional Privacy</a>
                  <span>•</span>
                  <a href="#" className="hover:text-[#102947] transition-colors">Terms of Use</a>
                  <span>•</span>
                  <a href="#" className="hover:text-[#102947] transition-colors">AICTE / Anna Univ</a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Video Background Play/Pause Controller */}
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
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#102947]/90 hover:bg-[#172D48] border border-white/20 text-[10px] text-slate-200 hover:text-white transition-all shadow-xl backdrop-blur-xl group cursor-pointer"
          title={isVideoPlaying ? "Pause campus background video" : "Play campus background video"}
        >
          {isVideoPlaying ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5252A] animate-pulse" />
              <Pause className="w-3 h-3 text-[#E5252A]" />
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
