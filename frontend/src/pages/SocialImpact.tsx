import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CampaignItem } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Lock,
  Gift
} from 'lucide-react';

export const SocialImpact: React.FC = () => {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignItem | null>(null);
  const [amount, setAmount] = useState<number>(25000);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [receipt, setReceipt] = useState<any | null>(null);

  const fetchCampaigns = () => {
    setIsLoading(true);
    api.getCampaigns().then(res => {
      setCampaigns(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleDonate = async () => {
    if (!selectedCampaign || amount <= 0) return;
    try {
      const res = await api.donate(selectedCampaign.id, amount, isAnonymous);
      setReceipt(res);
      fetchCampaigns();
      setTimeout(() => {
        setReceipt(null);
        setSelectedCampaign(null);
      }, 3500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 11
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Social Impact, Philanthropy & Student Scholarships
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Alumni-supported international scholarships, emergency student hardship funds, and state-of-the-art campus research labs.
        </p>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading campaigns...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaigns.map((camp) => (
            <div key={camp.id} className="glass-panel rounded-2xl overflow-hidden hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <img
                  src={camp.banner_url || 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=600'}
                  alt={camp.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase text-amber-300">
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20">{camp.category}</span>
                    <span className="text-emerald-400 font-semibold">{camp.donors_count} Alumni Backers</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">{camp.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{camp.description}</p>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-4">
                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-white font-bold font-mono">¥{camp.raised_amount.toLocaleString()}</span>
                    <span className="text-slate-400">Goal: ¥{camp.target_amount.toLocaleString()} ({camp.progress_percent}%)</span>
                  </div>
                  <div className="w-full bg-white/[0.08] rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 h-full rounded-full transition-all duration-500 shadow-sm shadow-amber-400/30"
                      style={{ width: `${Math.min(100, camp.progress_percent)}%` }}
                    ></div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCampaign(camp)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <HeartHandshake className="w-4 h-4 text-slate-950" /> Make Secure Contribution
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Donation Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card-elevated rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-white/[0.14] animate-in fade-in">
            <h3 className="text-sm font-bold text-white">Support: <span className="text-amber-300">{selectedCampaign.title}</span></h3>

            {receipt ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-emerald-300">{receipt.message}</div>
                <div className="text-xs text-slate-400 font-mono">Ref: {receipt.transaction_reference}</div>
                <div className="text-[10px] text-emerald-400 font-semibold">Tax-deductible institutional receipt issued.</div>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-300 block mb-1.5">Select Donation Amount (JPY)</label>
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {[10000, 25000, 50000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`py-2 rounded-xl text-xs font-bold transition-all ${
                          amount === val
                            ? 'bg-amber-400/20 text-amber-300 border border-amber-400/60 shadow-sm ring-1 ring-amber-400/30'
                            : 'glass-inner text-slate-300 hover:text-white border border-white/[0.08]'
                        }`}
                      >
                        ¥{val.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-300">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded bg-white/[0.05] border-white/[0.1] text-amber-400 focus:ring-amber-400/30"
                  />
                  List my contribution as Anonymous
                </label>

                <div className="p-3 glass-inner rounded-xl text-[11px] text-slate-400 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Server-side verified token abstraction. Payment details are never stored on MSGI servers.</span>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    onClick={() => setSelectedCampaign(null)}
                    className="px-4 py-2 rounded-xl font-semibold text-slate-400 hover:text-white glass-inner"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDonate}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20"
                  >
                    Confirm & Pledge ¥{amount.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
