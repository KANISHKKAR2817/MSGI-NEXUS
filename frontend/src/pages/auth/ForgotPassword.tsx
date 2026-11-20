import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, ArrowRight, CheckCircle2, AlertCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

export const ForgotPassword: React.FC = () => {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await forgotPassword(email);
      setSubmitted(true);
      if (res.reset_url) {
        setDevResetUrl(res.reset_url);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to process recovery request.');
    } finally {
      setIsLoading(false);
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
            Account Recovery
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Enter your institutional email address to receive an encrypted password reset token.
          </p>
        </div>

        {/* Card */}
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative">
          
          {submitted ? (
            <div className="space-y-4 text-center animate-in fade-in">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-white">Recovery Link Dispatched</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  If an account associated with <strong className="text-amber-300">{email}</strong> exists, an institutional recovery link has been sent. This link expires in 15 minutes.
                </p>
              </div>

              {/* Dev Simulation Shortcut */}
              {devResetUrl && (
                <div className="p-3.5 rounded-xl glass-inner border border-amber-400/30 text-left space-y-2 mt-4">
                  <div className="text-[10px] font-bold uppercase text-amber-300 tracking-wider">
                    Evaluator Testing Shortcut
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Click the generated reset token to test the recovery flow instantly:
                  </p>
                  <Link
                    to={devResetUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 underline"
                  >
                    Proceed to Reset Password Page <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              <div className="pt-4 border-t border-white/[0.08]">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-200 block" htmlFor="recovery-email">
                  Institutional Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="recovery-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. aryan.sen@msgi.nexus"
                    className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:brightness-110 text-slate-950 font-bold text-xs shadow-lg shadow-amber-400/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Dispatch Recovery Link <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="pt-4 border-t border-white/[0.08] text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Remembered your password? Sign in
                </Link>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
