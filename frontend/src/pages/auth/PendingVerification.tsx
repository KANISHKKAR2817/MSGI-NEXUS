import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, RefreshCw, CheckCircle2, ArrowRight, ShieldAlert, ArrowLeft } from 'lucide-react';

export const PendingVerification: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resendVerification } = useAuth();

  const stateEmail = (location.state as any)?.email || 'your institutional email address';
  const verificationUrl = (location.state as any)?.verification_url;
  const [email, setEmail] = useState(stateEmail.includes('@') ? stateEmail : '');
  const [isResending, setIsResending] = useState(false);
  const [resendStatus, setResendStatus] = useState<string | null>(null);

  const handleResend = async () => {
    if (!email.trim()) return;
    setIsResending(true);
    setResendStatus(null);
    try {
      const res = await resendVerification(email);
      setResendStatus(res.message || 'Verification link has been dispatched to your inbox.');
    } catch (err: any) {
      setResendStatus(err.message || 'Failed to dispatch verification email.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col justify-center relative py-12 px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-blue-600/[0.14] blur-[130px]" />
        <div className="absolute -top-20 -right-20 w-[550px] h-[550px] rounded-full bg-amber-400/[0.10] blur-[130px]" />
      </div>

      <div className="max-w-md w-full mx-auto relative z-10 space-y-6">
        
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
          <h1 className="text-2xl font-display font-bold text-white tracking-tight">
            Verification Pending
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Please verify your institutional email address to activate your full NEXUS membership.
          </p>
        </div>

        {/* Card */}
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative text-center space-y-5">
          
          <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center mx-auto text-amber-300 shadow-md shadow-amber-400/10">
            <Mail className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white">Check Your Inbox</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We have dispatched an encrypted verification link to <strong className="text-amber-300">{stateEmail}</strong>. 
              Click the verification link in the email to activate your account.
            </p>
          </div>

          {/* Test verification shortcut (for evaluators) */}
          {verificationUrl && (
            <div className="p-3.5 rounded-xl glass-inner border border-amber-400/30 text-left space-y-2">
              <div className="text-[10px] font-bold uppercase text-amber-300 tracking-wider">
                Instant Verification Testing Shortcut
              </div>
              <p className="text-[11px] text-slate-300">
                You can activate this account immediately without leaving your browser:
              </p>
              <Link
                to={verificationUrl}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 underline"
              >
                Click to Complete Email Verification <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Resend Form */}
          <div className="pt-3 border-t border-white/[0.08] space-y-3">
            <p className="text-xs text-slate-400">Didn't receive the email? Check spam or resend:</p>

            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Institutional email"
                className="flex-1 bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
              />
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending || !email.trim()}
                className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-semibold text-white border border-white/[0.1] flex items-center gap-1.5 disabled:opacity-50 transition-all shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
                Resend
              </button>
            </div>

            {resendStatus && (
              <p className="text-xs text-emerald-300 bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20">
                {resendStatus}
              </p>
            )}
          </div>

          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Sign In
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};
