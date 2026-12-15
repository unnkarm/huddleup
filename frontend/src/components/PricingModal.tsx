import React, { useState } from 'react';
import { X, Check, Sparkles, ArrowRight } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGetStarted: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onOpenGetStarted }) => {
  const [annualBilling, setAnnualBilling] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171713]/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-5xl rounded-2xl bg-[#fbfaf7] border border-[#171713]/10 p-6 sm:p-8 shadow-2xl text-[#171713] max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#77766f] hover:text-[#171713] hover:bg-[#171713]/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f3f1eb] border border-[#171713]/10 text-[#686960] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#e56f4a]" />
            <span>Flat Workspace Pricing · Zero Per-Seat Tax</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-editorial font-medium text-[#171713]">
            Built for Small Startups & Builder Clubs
          </h3>

          <p className="text-xs sm:text-sm text-[#686960] max-w-lg mx-auto">
            Pay per workspace, not per teammate. Start on our Free Club plan with a preloaded sample meeting in seconds.
          </p>

          {/* Billing Switch */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className={`text-xs font-semibold ${!annualBilling ? 'text-[#171713]' : 'text-[#77766f]'}`}>Monthly</span>
            <button
              onClick={() => setAnnualBilling(!annualBilling)}
              className="w-12 h-6 rounded-full bg-[#d9d4c7] border border-[#171713]/10 p-1 flex items-center transition-colors cursor-pointer"
            >
              <div className={`w-4 h-4 rounded-full bg-[#e56f4a] transition-transform ${annualBilling ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${annualBilling ? 'text-[#171713]' : 'text-[#77766f]'}`}>
              Annual <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#e56f4a]/10 text-[#b84f32] border border-[#e56f4a]/20">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Free / Club Plan */}
          <div className="p-6 rounded-2xl bg-[#fffaf2] border border-[#171713]/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-sm font-bold uppercase tracking-wider text-[#77766f]">Free / Club</div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-editorial font-medium text-[#171713]">$0</span>
                <span className="text-xs text-[#77766f]">/ workspace / mo</span>
              </div>
              <p className="text-xs text-[#686960]">Perfect for student clubs, capstone teams, and indie hackers.</p>

              <ul className="space-y-2.5 text-xs text-[#686960] pt-2 border-t border-[#171713]/10">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#e56f4a] shrink-0" />
                  <span>180 meeting minutes / mo</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Up to 5 team members included</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI summaries, tasks & decisions</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>30-day searchable meeting history</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => { onClose(); onOpenGetStarted(); }}
              className="w-full py-2.5 rounded-full bg-[#171713] hover:bg-[#2a2924] border border-[#171713] font-semibold text-xs text-[#fffaf2] transition-colors cursor-pointer"
            >
              Start Free Workspace
            </button>
          </div>

          {/* Startup Plan (Highlighted) */}
          <div className="p-6 rounded-2xl bg-[#171713] border border-[#171713] shadow-xl flex flex-col justify-between space-y-6 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#e56f4a] text-white font-bold text-[10px] tracking-wider uppercase">
              Most Popular
            </div>

            <div className="space-y-4">
              <div className="text-sm font-bold uppercase tracking-wider text-[#d7d0c4]">Startup</div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-editorial font-medium text-[#fffaf2]">
                  ${annualBilling ? '19' : '24'}
                </span>
                <span className="text-xs text-[#aaa397]">/ workspace / mo</span>
              </div>
              <p className="text-xs text-[#c8c5ba]">For small product & dev teams replacing scattered notes.</p>

              <ul className="space-y-2.5 text-xs text-[#e0dccf] pt-2 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#e56f4a] shrink-0" />
                  <span>1,800 meeting minutes / mo</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Up to 15 teammates included</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Zoom cloud auto-import & Discord digests</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited history & read-only share links</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => { onClose(); onOpenGetStarted(); }}
              className="w-full py-3 rounded-full bg-[#fffaf2] hover:bg-white text-[#171713] font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Launch Startup Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Pro / Scale Plan */}
          <div className="p-6 rounded-2xl bg-[#fffaf2] border border-[#171713]/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-sm font-bold uppercase tracking-wider text-[#77766f]">Pro / Scale</div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-editorial font-medium text-[#171713]">
                  ${annualBilling ? '49' : '59'}
                </span>
                <span className="text-xs text-[#77766f]">/ workspace / mo</span>
              </div>
              <p className="text-xs text-[#686960]">Higher minute pools and priority AI queue for growing orgs.</p>

              <ul className="space-y-2.5 text-xs text-[#686960] pt-2 border-t border-[#171713]/10">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#e56f4a] shrink-0" />
                  <span>6,000 meeting minutes / mo</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Up to 50 teammates included</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Priority processing & custom retention</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Email digests & dedicated support</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => { onClose(); onOpenGetStarted(); }}
              className="w-full py-2.5 rounded-full bg-[#171713] hover:bg-[#2a2924] border border-[#171713] font-semibold text-xs text-[#fffaf2] transition-colors cursor-pointer"
            >
              Start Pro Workspace
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
