import React from 'react';
import { LIVE_INTEGRATIONS, USE_CASES } from '../data/landingData';
import { ArrowUpRight, Calendar, MessageSquare, Video } from 'lucide-react';

export const TrustedBy: React.FC = () => {
  const getIntegrationIcon = (index: number) => {
    if (index === 0) return <Video className="w-4 h-4 text-sky-400" />;
    if (index === 1) return <MessageSquare className="w-4 h-4 text-indigo-400" />;
    return <Calendar className="w-4 h-4 text-emerald-400" />;
  };

  return (
    <section className="py-16 border-y border-[#27272A] bg-[#09090B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-slate-700" />
            <p className="text-xs font-semibold uppercase tracking-widest text-[#e56f4a]">
              Built for Startups, Student Clubs & Builder Teams
            </p>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-slate-700" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FAFAFA] tracking-tight">
            Where MeetPilot fits into your week
          </h2>
        </div>

        {/* Use-Case Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {USE_CASES.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] hover:border-[#8B5CF6]/50 transition-all duration-300 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20 font-bold">
                  {item.tag}
                </span>
                <h3 className="text-lg font-bold text-[#FAFAFA]">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
              <div className="pt-4 border-t border-[#27272A] flex items-center justify-between text-[11px] font-mono text-emerald-400">
                <span>{item.outcome}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Live Integrations Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {LIVE_INTEGRATIONS.map((integ, idx) => (
            <div
              key={integ.name}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-white/[0.05] shrink-0">{getIntegrationIcon(idx)}</div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-white">{integ.name}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    {integ.badge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{integ.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
