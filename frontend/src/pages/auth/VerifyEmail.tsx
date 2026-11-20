import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

export const VerifyEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { verifyEmail } = useAuth();

  const token = searchParams.get('token') || '';
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [message, setMessage] = useState<string>('Validating institutional verification signature...');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Missing verification token. Please verify via the link provided in your institutional email.');
      return;
    }

    verifyEmail(token)
      .then((res: any) => {
        setStatus('success');
        setMessage(res.message || 'Email verified successfully! Your account is now fully authorized.');
      })
      .catch((err: any) => {
        setStatus('error');
        setMessage(err.message || 'Verification token has expired or is invalid. Please request a new verification link.');
      });
  }, [token]);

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
            Institutional Verification
          </h1>
        </div>

        {/* Card */}
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative text-center">
          
          {status === 'verifying' && (
            <div className="space-y-4 py-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center mx-auto text-amber-300">
                <Clock className="w-6 h-6 animate-spin" />
              </div>
              <h3 className="text-base font-bold text-white">Verifying Credentials</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{message}</p>
            </div>
          )}

          {status === 'success' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400 shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-white">Verification Complete</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{message}</p>
              </div>

              <div className="p-3.5 rounded-xl glass-inner text-xs text-amber-300 border border-amber-400/30 flex items-center gap-2 text-left">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Full institutional clearance granted across networking, jobs, and AI services.</span>
              </div>

              <button
                onClick={() => navigate('/dashboard')}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center justify-center gap-2 mt-4"
              >
                Enter MSGI NEXUS <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {status === 'error' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Verification Failed</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{message}</p>

              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  to="/pending-verification"
                  className="w-full py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-xs font-semibold text-white border border-white/[0.1] transition-all"
                >
                  Request New Verification Link
                </Link>
                <Link
                  to="/login"
                  className="text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Return to Sign In
                </Link>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
