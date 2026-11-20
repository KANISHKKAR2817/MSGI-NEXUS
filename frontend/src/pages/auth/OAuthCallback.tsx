import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Clock, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export const OAuthCallback: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  const code = searchParams.get('code');
  const error = searchParams.get('error');

  const [status, setStatus] = useState<'processing' | 'error'>('processing');
  const [message, setMessage] = useState('Exchanging authorization token with institutional identity provider...');

  useEffect(() => {
    if (error) {
      setStatus('error');
      setMessage(`Identity provider returned error: ${error}`);
      return;
    }

    if (!code) {
      // Simulate OAuth exchange or redirect to login with note
      const timer = setTimeout(() => {
        setStatus('error');
        setMessage('No external OAuth authorization code was provided. Live Google / Microsoft federation requires production credentials.');
      }, 1500);
      return () => clearTimeout(timer);
    }

    // In a live integration, exchange code for JWT token here
    const timer = setTimeout(() => {
      navigate('/dashboard');
    }, 1200);
    return () => clearTimeout(timer);
  }, [code, error, navigate]);

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col justify-center relative py-12 px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-blue-600/[0.14] blur-[130px]" />
        <div className="absolute -top-20 -right-20 w-[550px] h-[550px] rounded-full bg-amber-400/[0.10] blur-[130px]" />
      </div>

      <div className="max-w-md w-full mx-auto relative z-10 space-y-6">
        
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
            SSO Authentication
          </h1>
        </div>

        <div className="glass-card-elevated rounded-3xl p-6 sm:p-8 border border-white/[0.14] shadow-2xl relative text-center space-y-5">
          {status === 'processing' ? (
            <div className="space-y-4 py-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center mx-auto text-amber-300">
                <Clock className="w-6 h-6 animate-spin" />
              </div>
              <h3 className="text-base font-bold text-white">Authenticating via Identity Provider</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{message}</p>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Federation Notice</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{message}</p>
              <div className="pt-2">
                <Link
                  to="/login"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-400/20"
                >
                  Return to Sign In <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
