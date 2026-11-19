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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 11
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Social Impact, Philanthropy & Student Scholarships
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Alumni-supported international scholarships, emergency student hardship funds, and state-of-the-art campus research labs.
        </p>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading campaigns...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaigns.map((camp) => (
            <div key={camp.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all flex flex-col justify-between">
              <div>
                <img
                  src={camp.banner_url || 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=600'}
                  alt={camp.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase text-gold-700">
                    <span>{camp.category}</span>
                    <span className="text-emerald-700">{camp.donors_count} Alumni Backers</span>
                  </div>
                  <h3 className="text-base font-bold text-navy-950">{camp.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{camp.description}</p>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-4">
                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-navy-950 font-bold">¥{camp.raised_amount.toLocaleString()}</span>
                    <span className="text-slate-500">Goal: ¥{camp.target_amount.toLocaleString()} ({camp.progress_percent}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-gold-500 to-navy-800 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, camp.progress_percent)}%` }}
                    ></div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCampaign(camp)}
                  className="w-full py-2.5 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <HeartHandshake className="w-4 h-4 text-gold-400" /> Make Secure Contribution
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Donation Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200">
            <h3 className="text-sm font-bold text-navy-950">Support: {selectedCampaign.title}</h3>

            {receipt ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <div className="text-sm font-bold text-emerald-950">{receipt.message}</div>
                <div className="text-xs text-slate-600 font-mono">Ref: {receipt.transaction_reference}</div>
                <div className="text-[10px] text-emerald-700 font-semibold">Tax-deductible institutional receipt issued.</div>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Select Donation Amount (JPY)</label>
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {[10000, 25000, 50000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                          amount === val
                            ? 'bg-navy-950 text-gold-300 border border-gold-500'
                            : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300'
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
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-navy-700"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded text-navy-900 focus:ring-navy-800"
                  />
                  List my contribution as Anonymous
                </label>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Server-side verified token abstraction. Payment details are never stored on MSGI servers.</span>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedCampaign(null)}
                    className="px-4 py-2 rounded-xl font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDonate}
                    className="px-5 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 shadow-md"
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
