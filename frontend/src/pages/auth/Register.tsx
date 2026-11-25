import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  GraduationCap,
  Briefcase,
  BookOpen,
  Building2,
  Lock,
  Mail,
  User,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Play,
  Pause
} from 'lucide-react';

export const Register: React.FC = () => {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  // Video background control
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  const [role, setRole] = useState<'student' | 'alumni' | 'faculty'>('student');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Role-specific fields
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [graduationYear, setGraduationYear] = useState<number>(2026);
  const [studentId, setStudentId] = useState('');
  const [currentCompany, setCurrentCompany] = useState('');
  const [designation, setDesignation] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  // Autoplay and playback rate setup for video
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.85;
      videoRef.current.play().catch(() => {
        // Fallback if browser requires user interaction
      });
    }
  }, []);

  const departments = [
    'Computer Science & Engineering',
    'AI & Data Science',
    'Electronics & Communication',
    'Mechanical & Robotics Engineering',
    'Information Technology',
    'Electrical & Energy Systems',
    'Biotechnology & Healthcare Tech',
  ];

  const handleRoleChange = (newRole: 'student' | 'alumni' | 'faculty') => {
    setRole(newRole);
    setErrorMsg(null);
    if (newRole === 'alumni') {
      setGraduationYear(2022);
    } else if (newRole === 'student') {
      setGraduationYear(2026);
    }
  };

  const calculatePasswordStrength = (pw: string) => {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score; // 0 to 4
  };

  const pwStrength = calculatePasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('Please complete all mandatory fields.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter your password.');
      return;
    }

    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }

    if (!termsAccepted) {
      setErrorMsg('Please agree to the Institutional Terms and Privacy Policy to proceed.');
      return;
    }

    try {
      const payload: any = {
        email,
        password,
        full_name: fullName,
        role,
        department,
      };

      if (role === 'student') {
        payload.graduation_year = graduationYear;
        payload.student_id = studentId || `STU-${graduationYear}-${Math.floor(100 + Math.random() * 900)}`;
      } else if (role === 'alumni') {
        payload.graduation_year = graduationYear;
        payload.current_company = currentCompany || 'Global Enterprise';
        payload.designation = designation || 'Senior Engineer';
      } else if (role === 'faculty') {
        payload.designation = designation || 'Associate Professor';
      }

      const res = await register(payload);
      // Direct to pending verification screen
      navigate('/pending-verification', {
        state: {
          email,
          verification_url: res.verification_url,
          verification_token: res.verification_token,
          role,
        },
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. Please check your information.');
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#F4EBD8] flex flex-col justify-center relative py-12 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      {/* ========================================================= */}
      {/* 1. HIGH-VISIBILITY CAMPUS VIDEO BACKGROUND (MATCHING LOGIN) */}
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

        {/* Lightweight translucent dark grading with gold tint */}
        <div className="absolute inset-0 bg-black/45 backdrop-blur-[0.4px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-[#211C12]/20" />
      </div>

      {/* Floating Video Controls Toggle */}
      <button
        type="button"
        onClick={() => {
          if (!videoRef.current) return;
          if (isVideoPlaying) {
            videoRef.current.pause();
            setIsVideoPlaying(false);
          } else {
            videoRef.current.play();
            setIsVideoPlaying(true);
          }
        }}
        className="fixed top-4 right-4 z-50 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-[#F5C542]/30 text-[10.5px] font-mono text-[#E8D6A8] hover:text-[#F5C542] backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer shadow-lg"
        title={isVideoPlaying ? 'Pause campus background video' : 'Play campus background video'}
      >
        {isVideoPlaying ? (
          <>
            <Pause className="w-3 h-3 text-[#F5C542]" />
            <span className="hidden sm:inline">Pause Video</span>
          </>
        ) : (
          <>
            <Play className="w-3 h-3 text-[#F5C542]" />
            <span className="hidden sm:inline">Play Video</span>
          </>
        )}
      </button>

      <div className="max-w-2xl w-full mx-auto relative z-10 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 mb-2">
            <img
              src="/images/nexus-logo.png"
              alt="MSGI NEXUS"
              className="h-11 w-auto object-contain drop-shadow-[0_2px_14px_rgba(245,197,66,0.45)] shrink-0 select-none transition-transform duration-300 hover:scale-105"
            />
            <span className="text-xl font-display font-bold text-white tracking-tight">
              MSGI <span className="gold-gradient-text">NEXUS</span>
            </span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F4EBD8] tracking-tight">
            Join the MSGI NEXUS Ecosystem
          </h1>
          <p className="text-xs text-[#C8BDA6] max-w-md mx-auto leading-relaxed">
            Select your institutional affiliation to create your verified credentials.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: 'student', label: 'Student', icon: GraduationCap, desc: 'Enrolled Degree Candidate' },
            { id: 'alumni', label: 'Alumni', icon: Briefcase, desc: 'Graduated Professional' },
            { id: 'faculty', label: 'Faculty', icon: BookOpen, desc: 'Academic & Research Lead' },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = role === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleRoleChange(tab.id as any)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#F5C542]/15 border-[#F5C542] shadow-[0_0_24px_rgba(245,197,66,0.2)] ring-1 ring-[#F5C542]/60'
                    : 'bg-[#18120B]/75 border-[#594522]/50 hover:border-[#F5C542]/50 hover:bg-[#20180F]/85 backdrop-blur-md'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-[#F5C542]' : 'text-[#A99D83]'}`} />
                  {isSelected && <span className="w-2 h-2 rounded-full bg-[#F5C542] animate-pulse" />}
                </div>
                <div className="text-xs font-bold text-[#F4EBD8]">{tab.label}</div>
                <div className="text-[10px] text-[#A99D83] truncate mt-0.5">{tab.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Admin Policy Notice */}
        <div className="p-3.5 rounded-xl bg-[#1E170F]/85 border border-[#F5C542]/35 flex items-start gap-2.5 text-xs text-[#E8D6A8] backdrop-blur-md shadow-md">
          <ShieldAlert className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
          <span>
            Institutional Administrator accounts cannot be self-registered and require board governance authorization.
          </span>
        </div>

        {/* Registration Card */}
        <div className="rounded-3xl p-6 sm:p-8 bg-[#18120B]/85 border border-[#594522]/60 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl relative">
          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Common: Full Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4EBD8] block">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A99D83]" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aryan Sen"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4EBD8] block">
                  Institutional Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A99D83]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@msgi.nexus"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Role Specific Fields */}
            {role === 'student' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-[#100B06] border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3 py-2.5 text-xs text-[#F4EBD8] focus:outline-none transition-colors"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d} className="bg-[#140E08] text-[#F4EBD8]">
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Graduation Year</label>
                  <input
                    type="number"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(Number(e.target.value))}
                    min={2024}
                    max={2030}
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3.5 py-2.5 text-xs text-[#F4EBD8] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Student Identifier</label>
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="e.g. STU-2026-081"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3.5 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            {role === 'alumni' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Current Employer</label>
                  <input
                    type="text"
                    required
                    value={currentCompany}
                    onChange={(e) => setCurrentCompany(e.target.value)}
                    placeholder="e.g. Sony AI, Rakuten, Google"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3.5 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Designation</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Senior AI Engineer"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3.5 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Graduation Year</label>
                  <input
                    type="number"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(Number(e.target.value))}
                    min={1990}
                    max={2024}
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3.5 py-2.5 text-xs text-[#F4EBD8] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            {role === 'faculty' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Academic Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-[#100B06] border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3 py-2.5 text-xs text-[#F4EBD8] focus:outline-none transition-colors"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d} className="bg-[#140E08] text-[#F4EBD8]">
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F4EBD8] block">Academic Designation</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Professor & Lab Director"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl px-3.5 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4EBD8] block">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A99D83]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl pl-10 pr-10 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A99D83] hover:text-[#F4EBD8]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Password strength indicator */}
                {password && (
                  <div className="space-y-1 pt-1">
                    <div className="flex gap-1 h-1">
                      {[1, 2, 3, 4].map((step) => (
                        <div
                          key={step}
                          className={`flex-1 rounded-full transition-colors ${
                            pwStrength >= step
                              ? step <= 2
                                ? 'bg-[#F5C542]'
                                : 'bg-emerald-400'
                              : 'bg-white/[0.1]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-[#A99D83]">
                      {pwStrength <= 1 && 'Weak password'}
                      {pwStrength === 2 && 'Fair password'}
                      {pwStrength === 3 && 'Good password'}
                      {pwStrength === 4 && 'Strong institutional password'}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#F4EBD8] block">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A99D83]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full bg-[#100B06]/85 border border-[#594522]/50 focus:border-[#F5C542] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#F4EBD8] placeholder-[#786C52] focus:outline-none transition-colors"
                  />
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <span className="text-[10px] text-rose-400">Passwords do not match</span>
                )}
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#C8BDA6] select-none">
                <input
                  type="checkbox"
                  required
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="rounded bg-[#100B06] border-[#594522]/50 text-[#F5C542] focus:ring-[#F5C542]/30 w-4 h-4 mt-0.5 cursor-pointer accent-[#F5C542]"
                />
                <span className="leading-relaxed">
                  I agree to the MSGI NEXUS Institutional Code of Conduct, Academic Integrity Guidelines, and Privacy Policy.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#F5C542] via-[#E6B83B] to-[#D6AD55] text-[#140E08] font-bold text-xs shadow-lg shadow-[#F5C542]/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-4 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-[#140E08] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Complete Registration & Verify Email <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-5 border-t border-[#594522]/30 text-center">
            <p className="text-xs text-[#A99D83]">
              Already have an MSGI NEXUS account?{' '}
              <Link to="/login" className="font-bold text-[#F5C542] hover:underline transition-colors">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
