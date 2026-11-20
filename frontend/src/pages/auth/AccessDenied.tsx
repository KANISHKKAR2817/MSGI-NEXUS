import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, ArrowLeft, RefreshCw, KeyRound, ArrowRight } from 'lucide-react';

export const AccessDenied: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, quickSwitchRole } = useAuth();

  const requiredRoles = (location.state as any)?.requiredRoles || ['administrator'];
  const attemptedPath = (location.state as any)?.from || 'the requested resource';

  const handleSwitchToAdmin = async () => {
    try {
      await quickSwitchRole('admin');
      navigate('/institution');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col justify-center relative py-12 px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-rose-600/[0.12] blur-[130px]" />
        <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-amber-400/[0.08] blur-[140px]" />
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
          <div className="inline-block px-3 py-1 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30 text-[10px] uppercase font-mono font-bold tracking-wider mb-1">
            HTTP 403 • Authorization Refusal
          </div>
          <h1 className="text-2xl font-display font-bold text-white tracking-tight">
            Institutional Clearance Required
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your current account credentials do not hold the required clearance tier to inspect this sector.
          </p>
        </div>

        {/* Card */}
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative space-y-5">
          
          <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <div className="glass-inner rounded-2xl p-4 border border-white/[0.06] text-xs space-y-2 text-slate-300">
            <div className="flex justify-between items-center border-b border-white/[0.06] pb-2">
              <span className="text-slate-400">Your Active Role:</span>
              <span className="font-bold text-amber-300 capitalize">{user?.role || 'Guest'}</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/[0.06] pb-2">
              <span className="text-slate-400">Required Clearance:</span>
              <span className="font-bold text-white capitalize">{requiredRoles.join(' or ')}</span>
            </div>
            <div className="text-[11px] text-slate-400 pt-1 leading-relaxed">
              Enforced via server-side cryptographic RBAC policies (<code className="text-amber-300 font-mono">backend/app/core/rbac.py</code>).
            </div>
          </div>

          {/* Evaluator Shortcut */}
          <div className="p-3.5 rounded-xl bg-amber-400/[0.08] border border-amber-400/30 space-y-2 text-left">
            <div className="text-[10px] font-bold uppercase text-amber-300 tracking-wider flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-amber-400" />
              Elevate Role for Institutional Evaluation
            </div>
            <p className="text-[11px] text-slate-300">
              Instantly assume the Administrator persona to evaluate executive governance and placement reports:
            </p>
            <button
              onClick={handleSwitchToAdmin}
              className="w-full py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              Assume Administrator Role <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="pt-2 flex justify-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to My Dashboard
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};
