import React from 'react';
import { Mic, Bot, CheckSquare, Rocket } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const steps = [
    {
      title: 'Capture',
      subtitle: 'Drop a call or auto-import.',
      description: 'Upload Zoom, Google Meet, or Discord recordings—or connect Zoom OAuth for automatic cloud import.',
      icon: Mic,
      glow: 'hover:border-[#8B5CF6]/50 hover:shadow-[#8B5CF6]/10'
    },
    {
      title: 'Diarize',
      subtitle: 'Every speaker & timestamp.',
      description: 'Gemini audio transcription labels speakers cleanly and indexes every moment for instant semantic search.',
      icon: Bot,
      glow: 'hover:border-[#3B82F6]/50 hover:shadow-[#3B82F6]/10'
    },
    {
      title: 'Decide & Assign',
      subtitle: 'Tasks & decisions appear.',
      description: 'Extracts consensus decisions and explicit action items straight into your workspace Kanban board.',
      icon: CheckSquare,
      glow: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10'
    },
    {
      title: 'Broadcast',
      subtitle: 'Everyone stays in sync.',
      description: 'Pushes crisp meeting digests to your Discord channel and lets teammates share read-only summary links.',
      icon: Rocket,
      glow: 'hover:border-purple-500/50 hover:shadow-purple-500/10'
    }
  ];

  return (
    <section id="solution" className="py-16 lg:py-20 relative overflow-hidden bg-[#fbfaf7] border-t border-[#171713]/10">
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#8B5CF6]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Big Statement Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-editorial font-medium text-[#171713] tracking-tight leading-[1.02]">
            Meetings shouldn&apos;t disappear after they end.
          </h2>

          <p className="text-[#686960] text-base sm:text-lg max-w-2xl mx-auto">
            Turn transient verbal chatter into permanent team memory and structured execution in four simple steps.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className={`group p-6 sm:p-7 rounded-2xl bg-[#fffaf2] border border-[#171713]/10 ${st.glow} transition-all duration-300 hover:-translate-y-1 hover:shadow-lg relative flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Icon className="w-9 h-9 text-[#3d251a]" strokeWidth={1.75} />
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-[1.7rem] font-semibold text-[#171713] leading-tight mb-1.5">
                    {st.title}
                  </h3>

                  <p className="text-sm font-semibold text-[#8B5CF6] mb-3">
                    {st.subtitle}
                  </p>

                  <p className="text-sm text-[#686960] leading-relaxed">
                    {st.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#171713]/10 flex items-center justify-between text-[11px] text-[#77766f]">
                  <span>Automated Workflow</span>
                  <Icon className="w-4 h-4 text-[#3d251a] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
