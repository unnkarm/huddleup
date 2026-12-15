import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Check } from 'lucide-react';

interface CTASectionProps {
  onOpenGetStarted: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenGetStarted }) => {
  return (
    <section className="py-16 lg:py-20 relative overflow-hidden bg-[#171713] border-t border-[#171713]">

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111113] border border-[#27272A] text-[#8B5CF6] text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span>Transform Your Team's Productivity</span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-editorial font-medium text-[#fffaf2] tracking-tight leading-[1.02]">
          Ready to stop losing decisions?
        </h2>

        <p className="text-base sm:text-lg text-[#c8c5ba] max-w-2xl mx-auto leading-relaxed">
          Built for small startups, student clubs, and fast-moving teams turning every call into searchable memory, clear decisions, and shipped tasks.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenGetStarted}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold text-[#171713] bg-[#fffaf2] hover:bg-white transition-all duration-200 flex items-center justify-center gap-2.5 group cursor-pointer"
          >
            <span>Start Free Workspace</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-400" /> Free Club tier (180 mins/mo)
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-400" /> Sample meeting preloaded
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" /> Encrypted tokens & isolated workspaces
          </span>
        </div>

      </div>
    </section>
  );
};

