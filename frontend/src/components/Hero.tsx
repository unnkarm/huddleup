import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  onOpenGetStarted: () => void;
  onOpenWatchDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenGetStarted, onOpenWatchDemo }) => {
  return (
    <section className="relative min-h-[680px] overflow-hidden bg-[#11110f]">
      <div className="grid min-h-[680px] grid-cols-1 lg:grid-cols-[46%_54%]">
        <div className="relative z-10 flex items-center px-5 py-16 sm:px-8 lg:px-[clamp(2rem,6vw,7rem)]">
          <div className="max-w-[620px]">
            <h1 className="font-editorial text-[clamp(3.6rem,7.2vw,6.8rem)] leading-[0.86] tracking-[-0.05em] text-[#f7f3ea]">
              Stop losing
              <span className="block font-editorial-italic text-[#b8b1a4]">decisions after the call.</span>
            </h1>
            <p className="mt-8 max-w-[540px] text-lg leading-8 text-[#cbc5ba] sm:text-xl">
              Drop in a Zoom, Meet, or Discord recording. Get timestamped summaries, consensus decisions, and a live Kanban board—all searchable by AI.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={onOpenGetStarted}
                className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-[#f7f3ea] px-6 text-sm font-bold text-[#11110f] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                Try sample workspace free
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onOpenWatchDemo}
                className="inline-flex h-12 items-center justify-center gap-3 rounded-full border border-white/15 px-6 text-sm font-semibold text-[#f7f3ea] transition-colors hover:border-white/35 cursor-pointer"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e56f4a]">
                  <Play className="ml-0.5 h-3 w-3 fill-current" />
                </span>
                Watch demo
              </button>
            </div>
            <p className="mt-5 text-sm text-[#8f897d]">Free for clubs & indie teams · Sample meeting preloaded · 2-minute setup</p>
          </div>
        </div>

        <div className="relative min-h-[480px] lg:min-h-[680px]">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=88"
            alt="Team collaborating in a meeting"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#11110f]/45 via-transparent to-transparent lg:from-[#11110f]/70" />
          <div className="absolute bottom-6 right-6 hidden max-w-[260px] rounded-2xl border border-white/15 bg-[#11110f]/85 p-4 text-[#f7f3ea] backdrop-blur-md sm:block">
            <p className="text-xs uppercase tracking-[0.18em] text-[#aaa397]">Next step</p>
            <p className="mt-2 text-sm leading-6">Sarah to share the launch checklist by Friday.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
