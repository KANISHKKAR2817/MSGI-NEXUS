import React, { useState, useRef } from 'react';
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
  ShieldCheck,
  Globe,
  Compass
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
      `${provider} Single Sign-On requires institutional federation. For instant evaluator access, select any demo persona below.`
    );
  };

  return (
    <div className="min-h-screen text-[#F4E9CF] flex flex-col justify-center relative overflow-x-hidden bg-black">
      {/* ========================================================= */}
      {/* 2. HIGH-VISIBILITY CINEMATIC BACKGROUND VIDEO BACKDROP    */}
      {/* ========================================================= */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isVideoPlaying ? 'opacity-95' : 'opacity-0'
          }`}
        >
          <source src="/videos/login-bg.mp4" type="video/mp4" />
        </video>

        {/* Lightweight transparent tint ensuring the video remains crystal clear */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        <div className="absolute inset-0 bg-[#211C12]/20" />
        
        {/* Subtle Ambient Light Orbs for cinematic depth */}
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-[#594522]/25 blur-[140px]" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full bg-[#F5C542]/15 blur-[150px]" />
      </div>

      {/* Main Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-6rem)]">

          {/* ========================================================= */}
          {/* 3. LEFT BRANDING SECTION — TRANSPARENT LUXURY GLASS       */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-7 pr-0 lg:pr-6">
            
            {/* Brand Logo & Tagline */}
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F5C542] via-[#F5D061] to-[#D9AA35] p-[1.5px] shadow-xl shadow-black/60">
                  <div className="w-full h-full bg-[#211C12]/90 backdrop-blur-md rounded-[14px] flex items-center justify-center">
                    <span className="font-display font-black text-xl text-[#F5C542]">N</span>
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-[#F4E9CF] flex items-center gap-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                    MSGI <span className="gold-gradient-text">NEXUS</span>
                    <span className="text-[10px] font-mono uppercase bg-black/50 text-[#F5C542] px-2 py-0.5 rounded-full border border-[rgba(245,197,66,0.35)] backdrop-blur-md">
                      v1.0
                    </span>
                  </div>
                  <p className="text-[11px] font-bold tracking-widest text-[#F5C542] uppercase font-mono mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                    Intelligent Connections. Limitless Possibilities.
                  </p>
                </div>
              </div>

              {/* Headline with Elegant Serif Typography */}
              <div className="space-y-3 pt-2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#F4E9CF] tracking-tight leading-[1.18] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                  Where Global Connections <br />
                  <span className="gold-gradient-text">Become Opportunities.</span>
                </h1>
                <p className="text-sm sm:text-base text-[#F4E9CF]/90 max-w-xl leading-relaxed font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                  The institutional intelligence ecosystem uniting students, verified global alumni, faculty researchers, and corporate hiring partners across 32 nations.
                </p>
              </div>
            </div>

            {/* Transparent Relationship Intelligence Graph */}
            <div className="relative h-60 sm:h-64 w-full bg-black/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-[rgba(245,197,66,0.22)] shadow-2xl">
              <NetworkCanvas className="w-full h-full" palette="gold" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-[#C8BDA6] pointer-events-none">
                <span className="flex items-center gap-1.5 text-[#F5C542] font-semibold drop-shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-pulse"></span>
                  Autonomous Relationship Graph Online
                </span>
                <span className="font-mono text-[10px] text-[#C8BDA6]">14,250+ Verified Institutional Nodes</span>
              </div>
            </div>

            {/* Instant Evaluator Access Role Cards - Ultra-Transparent Glass */}
            <div className="bg-black/45 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-[rgba(245,197,66,0.2)] shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase font-bold tracking-wider text-[#F5C542] flex items-center gap-1.5 drop-shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                  Instant Evaluator Access (1-Click Persona Login)
                </span>
                <span className="text-[10px] text-[#C8BDA6] font-mono">PW: Password123!</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { role: 'student', name: 'Aryan Sen', subtitle: 'Student (Tokyo AI)' },
                  { role: 'alumni', name: 'Priya Sharma', subtitle: 'Alumni (Sony AI)' },
                  { role: 'faculty', name: 'Dr. Tanaka', subtitle: 'Faculty (Robotics)' },
                  { role: 'recruiter', name: 'Naomi Sato', subtitle: 'Recruiter (Rakuten)' },
                  { role: 'admin', name: 'Administrator', subtitle: 'Institutional Lead' },
                ].map((demo) => (
                  <button
                    key={demo.role}
                    type="button"
                    onClick={() => handleDemoQuickLogin(demo.role as any)}
                    className="p-2.5 rounded-xl bg-white/[0.07] hover:bg-[#F5C542]/20 border border-[rgba(245,197,66,0.18)] hover:border-[#F5C542]/60 text-left transition-all duration-200 group cursor-pointer backdrop-blur-sm"
                  >
                    <div className="text-[11px] font-bold text-[#F4E9CF] group-hover:text-[#F5C542] truncate transition-colors">
                      {demo.name}
                    </div>
                    <div className="text-[9px] text-[#C8BDA6] truncate mt-0.5">{demo.subtitle}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ========================================================= */}
          {/* 4. RIGHT LOGIN CARD — ULTRA-TRANSPARENT LUXURY GLASS CARD */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-black/45 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-[rgba(245,197,66,0.25)] shadow-[0_20px_60px_rgba(0,0,0,0.75)] relative specular-highlight">
              
              <div className="space-y-1.5 mb-6">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#F4E9CF] tracking-tight drop-shadow-sm">
                  Welcome Back
                </h2>
                <p className="text-xs sm:text-sm text-[#C8BDA6]">
                  Sign in to continue your journey with MSGI NEXUS.
                </p>
              </div>

              {/* Error Alert */}
              {errorMsg && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-950/50 backdrop-blur-md border border-red-500/40 text-red-200 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">{errorMsg}</span>
                </div>
              )}

              {/* OAuth Notice */}
              {oauthNotice && (
                <div className="mb-5 p-3.5 rounded-xl bg-[#44351F]/70 backdrop-blur-md border border-[rgba(245,197,66,0.35)] text-[#F4E9CF] text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{oauthNotice}</span>
                </div>
              )}

              {/* Main Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4E9CF] block drop-shadow-sm" htmlFor="email-input">
                    Institutional Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C8BDA6]" />
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aryan.sen@msgi.nexus"
                      className="w-full bg-black/40 backdrop-blur-md border border-[rgba(245,197,66,0.22)] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542] focus:ring-2 focus:ring-[#F5C542]/25 focus:bg-black/60 transition-all shadow-inner"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#F4E9CF] drop-shadow-sm" htmlFor="password-input">
                      Password
                    </label>
                    <Link
                      to="/forgot-password"
                      className="text-xs text-[#F5C542] hover:text-[#F5D061] transition-colors font-medium drop-shadow-sm"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C8BDA6]" />
                    <input
                      id="password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your security password"
                      className="w-full bg-black/40 backdrop-blur-md border border-[rgba(245,197,66,0.22)] rounded-xl pl-10 pr-10 py-3 text-xs sm:text-sm text-[#F4E9CF] placeholder-[#A69A7D] focus:outline-none focus:border-[#F5C542] focus:ring-2 focus:ring-[#F5C542]/25 focus:bg-black/60 transition-all shadow-inner"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#C8BDA6] hover:text-[#F4E9CF] transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#F4E9CF]/90 select-none font-medium">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-black/40 border-[rgba(245,197,66,0.3)] text-[#F5C542] focus:ring-[#F5C542]/30 w-3.5 h-3.5 cursor-pointer accent-[#F5C542]"
                    />
                    <span>Remember me on this device</span>
                  </label>
                  <span className="text-[10px] font-mono text-[#C8BDA6] bg-black/40 px-2 py-0.5 rounded border border-[rgba(245,197,66,0.18)] flex items-center gap-1 backdrop-blur-sm">
                    <ShieldCheck className="w-3 h-3 text-[#F5C542]" />
                    256-bit TLS
                  </span>
                </div>

                {/* Primary Button: Sign In to NEXUS → */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#F5D061] to-[#D9AA35] hover:brightness-110 active:scale-[0.99] text-[#141009] font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#F5C542]/30 hover:shadow-[0_0_25px_rgba(245,197,66,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-[#141009] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Sign In to NEXUS <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[rgba(245,197,66,0.18)]" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold text-[#C8BDA6] tracking-wider">
                  <span className="bg-black/60 px-3 py-0.5 rounded-full border border-[rgba(245,197,66,0.18)] backdrop-blur-md">
                    or authenticate with
                  </span>
                </div>
              </div>

              {/* Secondary Authentication — Google / Microsoft */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleOAuthClick('Google Workspace')}
                  className="py-2.5 px-3 rounded-xl bg-black/35 backdrop-blur-md hover:bg-black/55 border border-[rgba(245,197,66,0.2)] hover:border-[rgba(245,197,66,0.4)] text-xs font-semibold text-[#F4E9CF] flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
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
                  className="py-2.5 px-3 rounded-xl bg-black/35 backdrop-blur-md hover:bg-black/55 border border-[rgba(245,197,66,0.2)] hover:border-[rgba(245,197,66,0.4)] text-xs font-semibold text-[#F4E9CF] flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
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
              <div className="mt-6 pt-5 border-t border-[rgba(245,197,66,0.18)] text-center space-y-3">
                <p className="text-xs text-[#C8BDA6]">
                  New to MSGI NEXUS?{' '}
                  <Link
                    to="/register"
                    className="font-bold text-[#F5C542] hover:text-[#F5D061] transition-colors underline"
                  >
                    Create an account
                  </Link>
                </p>

                <div className="flex items-center justify-center gap-3 text-[10px] text-[#A69A7D]">
                  <a href="#" className="hover:text-[#F4E9CF] transition-colors">Terms of Service</a>
                  <span>•</span>
                  <a href="#" className="hover:text-[#F4E9CF] transition-colors">Privacy Policy</a>
                  <span>•</span>
                  <a href="#" className="hover:text-[#F4E9CF] transition-colors">Security Clearance</a>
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
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-[rgba(245,197,66,0.3)] text-[10px] text-[#C8BDA6] hover:text-[#F4E9CF] transition-all shadow-xl backdrop-blur-xl group cursor-pointer"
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
