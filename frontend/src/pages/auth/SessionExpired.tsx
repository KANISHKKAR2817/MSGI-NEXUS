import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, ShieldCheck } from 'lucide-react';

export const SessionExpired: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const from = (location.state as any)?.from || '/dashboard';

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
            Session Expired
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your cryptographic authentication token has reached its security expiration window.
          </p>
        </div>

        {/* Card */}
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative text-center space-y-5">
          
          <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center mx-auto text-amber-300 shadow-md shadow-amber-400/10">
            <Clock className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white">Re-Authentication Required</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              To protect student profiles and institutional research documents, inactive sessions are automatically locked after token expiration.
            </p>
          </div>

          <button
            onClick={() => navigate('/login', { state: { from: { pathname: from } } })}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:brightness-110 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center justify-center gap-2"
          >
            Sign In to Re-Authenticate <ArrowRight className="w-4 h-4" />
          </button>

        </div>

      </div>
    </div>
  );
};
