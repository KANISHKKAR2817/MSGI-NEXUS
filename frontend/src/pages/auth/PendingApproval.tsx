import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ShieldCheck, ArrowRight, Building, CheckCircle2 } from 'lucide-react';

export const PendingApproval: React.FC = () => {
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
            Credential Review in Progress
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your corporate or departmental credentials are undergoing institutional verification.
          </p>
        </div>

        {/* Card */}
        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative space-y-5">
          
          <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center mx-auto text-amber-300 shadow-md shadow-amber-400/10">
            <Building className="w-7 h-7" />
          </div>

          <div className="text-center space-y-2">
            <h3 className="text-base font-bold text-white">Institutional Clearance Workflow</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              To protect student data privacy and ensure vetted opportunities, all corporate recruiter and faculty accounts are manually reviewed by the MSGI Institutional Governance Council.
            </p>
          </div>

          {/* Stepper Timeline */}
          <div className="space-y-3 glass-inner rounded-2xl p-4 border border-white/[0.06] text-xs">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="text-slate-200">
                <span className="font-bold text-white">Application Received:</span> Institutional registration logged
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
              <div className="text-slate-200">
                <span className="font-bold text-amber-300">Governance Review:</span> Domain & partner credential check (1-2 business days)
              </div>
            </div>
            <div className="flex items-center gap-3 opacity-60">
              <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0" />
              <div className="text-slate-400">
                <span className="font-bold">Access Provisioned:</span> Direct placement requisition access unlocked
              </div>
            </div>
          </div>

          <div className="pt-2 text-center space-y-3">
            <p className="text-[11px] text-slate-400">
              Need immediate clearance for active recruiting? Contact{' '}
              <a href="mailto:partnerships@msgi.nexus" className="text-amber-400 underline">
                partnerships@msgi.nexus
              </a>
            </p>

            <Link
              to="/login"
              className="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white border border-white/[0.1] transition-all gap-1.5"
            >
              Return to Sign In <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};
