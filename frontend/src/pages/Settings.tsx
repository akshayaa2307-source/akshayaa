import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { ArrowLeft, User, CreditCard, Sparkles, Check, HelpCircle, ShieldCheck } from 'lucide-react';

export default function Settings() {
  const { user } = useAuthStore();
  const [selectedPlan, setSelectedPlan] = useState('free');
  const [stripeLoading, setStripeLoading] = useState(false);
  const [stripeSuccess, setStripeSuccess] = useState(false);

  const triggerStripeCheckout = () => {
    setStripeLoading(true);
    // Simulate premium Stripe API transaction
    setTimeout(() => {
      setStripeLoading(false);
      setStripeSuccess(true);
      setSelectedPlan('premium');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#080b11] text-slate-100 p-8 flex flex-col justify-between">
      
      <div className="max-w-4xl w-full mx-auto space-y-8">
        
        {/* Header bar */}
        <header className="flex items-center gap-3 border-b border-white/5 pb-6">
          <Link to="/dashboard" className="p-2 rounded-lg glass-panel hover:bg-white/5 text-slate-400 hover:text-white border-white/5">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">System Settings</h1>
            <p className="text-xs text-slate-500 font-medium">Manage user credentials, select persona defaults, and monitor subscription billing</p>
          </div>
        </header>

        {/* SETTINGS CARD LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Profile options card */}
          <div className="md:col-span-1 space-y-6">
            <div className="glass-panel p-6 rounded-3xl border-white/5 space-y-4">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <User className="w-8 h-8 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{user?.name}</h3>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">{user?.email}</p>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 space-y-2">
                <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400">
                  <span>Role Permission</span>
                  <span className="text-indigo-400 uppercase tracking-widest">{user?.role}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400">
                  <span>Account Status</span>
                  <span className="text-emerald-400">Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment gateway stripe billing mock */}
          <div className="md:col-span-2 space-y-6">
            
            <div className="glass-panel p-8 rounded-3xl border-white/5 space-y-6">
              <div className="flex items-center gap-2.5">
                <CreditCard className="w-5 h-5 text-indigo-400" />
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-200">Stripe Billing Portal</h3>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Unlock high-performance GPT-4o systems, increased API rate limits, custom system-personas presets, and priority pipeline streaming.
              </p>

              {stripeSuccess && (
                <div className="flex items-center gap-2.5 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs text-emerald-400">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Stripe checkout successful! Lifetime Premium plan active.</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className={`p-5 rounded-2xl border text-left space-y-2.5 transition-all ${selectedPlan === 'free' ? 'bg-indigo-500/5 border-indigo-500/30' : 'bg-transparent border-white/5'}`}>
                  <h4 className="text-xs font-bold text-slate-300">Basic Tier</h4>
                  <div className="text-xl font-extrabold text-white">$0 <span className="text-xs text-slate-500 font-medium">/ month</span></div>
                  <ul className="space-y-1 text-[10px] text-slate-400 font-medium">
                    <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-400" /> Free LLM model fallback</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-400" /> 100 requests / day</li>
                  </ul>
                </div>

                <div className={`p-5 rounded-2xl border text-left space-y-2.5 transition-all ${selectedPlan === 'premium' ? 'bg-indigo-500/5 border-indigo-500/30' : 'bg-transparent border-white/5'}`}>
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-indigo-400">Premium Pro</h4>
                    <span className="text-[8px] font-extrabold bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full uppercase tracking-wider">Popular</span>
                  </div>
                  <div className="text-xl font-extrabold text-white">$20 <span className="text-xs text-slate-500 font-medium">/ month</span></div>
                  <ul className="space-y-1 text-[10px] text-slate-400 font-medium">
                    <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-400" /> GPT-4o system streaming</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-400" /> Unlimited usage billing</li>
                  </ul>
                </div>
              </div>

              {selectedPlan === 'free' && (
                <button
                  onClick={triggerStripeCheckout}
                  disabled={stripeLoading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-semibold text-xs shadow-md shadow-indigo-500/10 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{stripeLoading ? 'Redirecting to Stripe...' : 'Upgrade to Premium Pro'}</span>
                </button>
              )}
            </div>

          </div>

        </div>

      </div>

      <footer className="w-full max-w-4xl mx-auto text-center text-[10px] text-slate-600 pt-12">
        Antigravity platform settings. Mock operations built with security guidelines.
      </footer>
    </div>
  );
}
