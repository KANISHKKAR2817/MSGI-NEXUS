import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { NetworkCanvas } from '../../components/auth/NetworkCanvas';
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Globe,
  Compass,
  Cpu,
  Play,
  Pause
} from 'lucide-react';

export const Login: React.FC = () => {
  const { login, quickSwitchRole, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const videoRef = React.useRef<HTMLVideoElement | null>(null);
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
      setErrorMsg(err.message || 'Authentication failed. Please verify your credentials.');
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
      setErrorMsg(err.message || 'Demo login failed.');
    }
  };

  const handleOAuthClick = (provider: string) => {
    setOauthNotice(
      `${provider} Single Sign-On requires institutional workspace federation. For instant access, use your institutional email or click any demo persona below.`
    );
  };

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col justify-center relative overflow-hidden">
      {/* Ambient background glows & Ambient Video Backdrop */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-1000 ${
            isVideoPlaying ? 'opacity-35' : 'opacity-0'
          }`}
        >
          <source src="/videos/login-bg.mp4" type="video/mp4" />
        </video>

        {/* Sophisticated Obsidian Deep Film & Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#060B18]/95 via-[#060B18]/80 to-[#060B18]/90 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#060B18_95%)]" />

        {/* Subtle Ambient Glowing Orbs */}
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-blue-600/[0.16] blur-[130px]" />
        <div className="absolute -top-20 -right-20 w-[550px] h-[550px] rounded-full bg-amber-400/[0.12] blur-[130px]" />
        <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-teal-500/[0.08] blur-[140px]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[calc(100vh-4rem)]">
          
          {/* ========================================================= */}
          {/* LEFT SECTION — BRAND EXPERIENCE & NETWORK VISUALIZATION   */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 pr-0 lg:pr-6">
            {/* Brand Logo & Tagline */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 p-[1.5px] shadow-lg shadow-amber-400/20">
                  <div className="w-full h-full bg-[#060B18] rounded-[14px] flex items-center justify-center">
                    <span className="font-display font-black text-xl text-amber-300">N</span>
                  </div>
                </div>
                <div>
                  <div className="text-xl font-display font-extrabold tracking-tight text-white flex items-center gap-1.5">
                    MSGI <span className="gold-gradient-text">NEXUS</span>
                    <span className="text-[10px] font-mono uppercase bg-amber-400/10 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/25">v1.0</span>
                  </div>
                  <p className="text-[11px] font-medium tracking-wide text-amber-400/90 uppercase font-mono">
                    Intelligent Connections. Limitless Possibilities.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.15]">
                  Where Global Connections <br />
                  <span className="gold-gradient-text">Become Opportunities.</span>
                </h1>
                <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
                  The institutional intelligence ecosystem uniting students, verified global alumni, faculty researchers, and corporate hiring partners across 32 nations.
                </p>
              </div>
            </div>

            {/* Interactive Abstract Network Canvas */}
            <div className="relative h-64 sm:h-72 w-full glass-panel rounded-2xl overflow-hidden border border-white/[0.1] shadow-2xl">
              <NetworkCanvas className="w-full h-full" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-slate-400 pointer-events-none">
                <span className="flex items-center gap-1.5 text-amber-300/90 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Autonomous Relationship Graph Online
                </span>
                <span className="font-mono text-[10px] text-slate-500">14,250+ Verified Institutional Nodes</span>
              </div>
            </div>

            {/* Demo Quick Persona Switcher */}
            <div className="glass-inner rounded-2xl p-4.5 border border-white/[0.08] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Instant Evaluator Access (1-Click Persona Login)
                </span>
                <span className="text-[10px] text-slate-400">PW: Password123!</span>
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
                    className="p-2.5 rounded-xl glass-panel text-left hover:border-amber-400/50 hover:bg-amber-400/10 transition-all duration-200 group"
                  >
                    <div className="text-[11px] font-bold text-white group-hover:text-amber-300 truncate">
                      {demo.name}
                    </div>
                    <div className="text-[9px] text-slate-400 truncate mt-0.5">{demo.subtitle}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT SECTION — PREMIUM LOGIN PANEL                       */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 w-full">
            <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative specular-highlight">
              
              <div className="space-y-2 mb-6">
                <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                  Welcome Back
                </h2>
                <p className="text-xs text-slate-300">
                  Sign in to continue your journey with MSGI NEXUS.
                </p>
              </div>

              {/* Error Alert */}
              {errorMsg && (
                <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* OAuth Notice */}
              {oauthNotice && (
                <div className="mb-5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{oauthNotice}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block" htmlFor="email-input">
                    Institutional Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aryan.sen@msgi.nexus"
                      className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20 transition-all"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-200" htmlFor="password-input">
                      Password
                    </label>
                    <Link
                      to="/forgot-password"
                      className="text-[11px] text-amber-400 hover:text-amber-300 transition-colors font-medium"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your security password"
                      className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl pl-10 pr-10 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20 transition-all"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300 select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-white/[0.05] border-white/[0.15] text-amber-400 focus:ring-amber-400/30 w-3.5 h-3.5 cursor-pointer"
                    />
                    <span>Remember me on this device</span>
                  </label>
                  <span className="text-[10px] font-mono text-slate-500">256-bit TLS</span>
                </div>

                {/* Primary Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:brightness-110 text-slate-950 font-bold text-xs shadow-lg shadow-amber-400/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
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
                  <div className="w-full border-t border-white/[0.08]" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                  <span className="bg-[#0B1328] px-3">or authenticate with</span>
                </div>
              </div>

              {/* Additional Authentication */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleOAuthClick('Google Workspace')}
                  className="py-2.5 px-3 rounded-xl glass-inner border border-white/[0.08] hover:border-white/[0.2] text-xs font-semibold text-slate-200 hover:text-white flex items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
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
                  Google
                </button>

                <button
                  type="button"
                  onClick={() => handleOAuthClick('Microsoft 365')}
                  className="py-2.5 px-3 rounded-xl glass-inner border border-white/[0.08] hover:border-white/[0.2] text-xs font-semibold text-slate-200 hover:text-white flex items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <rect fill="#F25022" x="1" y="1" width="10" height="10" />
                    <rect fill="#7FBA00" x="13" y="1" width="10" height="10" />
                    <rect fill="#00A4EF" x="1" y="13" width="10" height="10" />
                    <rect fill="#FFB900" x="13" y="13" width="10" height="10" />
                  </svg>
                  Microsoft
                </button>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-5 border-t border-white/[0.08] text-center space-y-3">
                <p className="text-xs text-slate-400">
                  New to MSGI NEXUS?{' '}
                  <Link
                    to="/register"
                    className="font-bold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    Create an account
                  </Link>
                </p>

                <div className="flex items-center justify-center gap-3 text-[10px] text-slate-500">
                  <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
                  <span>•</span>
                  <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
                  <span>•</span>
                  <a href="#" className="hover:text-slate-400 transition-colors">Security Clearance</a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Video Background Micro-Controller */}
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
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-inner border border-white/[0.12] hover:border-amber-400/50 text-[10px] text-slate-300 hover:text-white transition-all shadow-lg backdrop-blur-xl group"
          title={isVideoPlaying ? "Pause ambient background video" : "Play ambient background video"}
        >
          {isVideoPlaying ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <Pause className="w-3 h-3 text-amber-400" />
              <span className="hidden sm:inline">Ambient Video Active</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              <Play className="w-3 h-3 text-slate-400 group-hover:text-amber-400" />
              <span className="hidden sm:inline">Ambient Video Paused</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
