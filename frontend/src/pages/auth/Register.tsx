import React, { useState } from 'react';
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
  Sparkles
} from 'lucide-react';

export const Register: React.FC = () => {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState<'student' | 'alumni' | 'faculty' | 'recruiter'>('student');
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

  const departments = [
    'Computer Science & Engineering',
    'AI & Data Science',
    'Electronics & Communication',
    'Mechanical & Robotics Engineering',
    'Information Technology',
    'Electrical & Energy Systems',
    'Biotechnology & Healthcare Tech',
  ];

  const handleRoleChange = (newRole: 'student' | 'alumni' | 'faculty' | 'recruiter') => {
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
      } else if (role === 'recruiter') {
        payload.current_company = currentCompany || 'Hiring Partner';
        payload.designation = designation || 'Lead Technical Recruiter';
        payload.company_website = companyWebsite || 'https://company.com';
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
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col justify-center relative py-12 px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-blue-600/[0.14] blur-[130px]" />
        <div className="absolute -top-20 -right-20 w-[550px] h-[550px] rounded-full bg-amber-400/[0.10] blur-[130px]" />
        <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-teal-500/[0.08] blur-[140px]" />
      </div>

      <div className="max-w-2xl w-full mx-auto relative z-10 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 p-[1.5px] shadow-md shadow-amber-400/20">
              <div className="w-full h-full bg-[#060B18] rounded-[10px] flex items-center justify-center">
                <span className="font-display font-black text-lg text-amber-300">N</span>
              </div>
            </div>
            <span className="text-xl font-display font-bold text-white tracking-tight">
              MSGI <span className="gold-gradient-text">NEXUS</span>
            </span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Join the MSGI NEXUS Ecosystem
          </h1>
          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
            Select your institutional affiliation to create your verified credentials.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: 'student', label: 'Student', icon: GraduationCap, desc: 'Enrolled Degree Candidate' },
            { id: 'alumni', label: 'Alumni', icon: Briefcase, desc: 'Graduated Professional' },
            { id: 'faculty', label: 'Faculty', icon: BookOpen, desc: 'Academic & Research Lead' },
            { id: 'recruiter', label: 'Recruiter', icon: Building2, desc: 'Corporate Hiring Partner' },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = role === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleRoleChange(tab.id as any)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                  isSelected
                    ? 'bg-amber-400/15 border-amber-400/80 shadow-lg shadow-amber-400/10 ring-1 ring-amber-400/50'
                    : 'glass-panel hover:border-white/[0.2] hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`} />
                  {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />}
                </div>
                <div className="text-xs font-bold text-white">{tab.label}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">{tab.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Admin Policy Notice */}
        <div className="p-3.5 rounded-xl bg-amber-400/[0.06] border border-amber-400/30 flex items-start gap-2.5 text-xs text-amber-200">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            Institutional Administrator accounts cannot be self-registered and require board governance authorization.
          </span>
        </div>

        {/* Registration Card */}
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative">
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
                <label className="text-xs font-semibold text-slate-200 block">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aryan Sen"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-200 block">
                  {role === 'recruiter' ? 'Official Work Email' : 'Institutional Email'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@msgi.nexus"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>
              </div>
            </div>

            {/* Role Specific Fields */}
            {role === 'student' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-[#0B1328] border border-white/[0.1] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400/60"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d} className="bg-[#0B1328] text-white">
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Graduation Year</label>
                  <input
                    type="number"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(Number(e.target.value))}
                    min={2024}
                    max={2030}
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Student Identifier</label>
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="e.g. STU-2026-081"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>
              </div>
            )}

            {role === 'alumni' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Current Employer</label>
                  <input
                    type="text"
                    required
                    value={currentCompany}
                    onChange={(e) => setCurrentCompany(e.target.value)}
                    placeholder="e.g. Sony AI, Rakuten, Google"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Designation</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Senior AI Engineer"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Graduation Year</label>
                  <input
                    type="number"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(Number(e.target.value))}
                    min={1990}
                    max={2024}
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400/60"
                  />
                </div>
              </div>
            )}

            {role === 'faculty' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Academic Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-[#0B1328] border border-white/[0.1] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400/60"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d} className="bg-[#0B1328] text-white">
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Academic Designation</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Professor & Lab Director"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>
              </div>
            )}

            {role === 'recruiter' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Company Name</label>
                  <input
                    type="text"
                    required
                    value={currentCompany}
                    onChange={(e) => setCurrentCompany(e.target.value)}
                    placeholder="e.g. Rakuten Symphony"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Job Designation</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Global University Lead"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-200 block">Company Website</label>
                  <input
                    type="url"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    placeholder="https://company.com"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>
              </div>
            )}

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-200 block">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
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
                                ? 'bg-amber-400'
                                : 'bg-emerald-400'
                              : 'bg-white/[0.1]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {pwStrength <= 1 && 'Weak password'}
                      {pwStrength === 2 && 'Fair password'}
                      {pwStrength === 3 && 'Good password'}
                      {pwStrength === 4 && 'Strong institutional password'}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-200 block">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <span className="text-[10px] text-rose-400">Passwords do not match</span>
                )}
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300 select-none">
                <input
                  type="checkbox"
                  required
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="rounded bg-white/[0.05] border-white/[0.15] text-amber-400 focus:ring-amber-400/30 w-4 h-4 mt-0.5 cursor-pointer"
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
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:brightness-110 text-slate-950 font-bold text-xs shadow-lg shadow-amber-400/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-4"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Complete Registration & Verify Email <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-5 border-t border-white/[0.08] text-center">
            <p className="text-xs text-slate-400">
              Already have an MSGI NEXUS account?{' '}
              <Link to="/login" className="font-bold text-amber-400 hover:text-amber-300 transition-colors">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
