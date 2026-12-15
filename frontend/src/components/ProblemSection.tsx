import React from 'react';
import { Mic, Bot, CheckSquare, Rocket } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const steps = [
    {
      title: 'Capture',
      icon: Mic,
    },
    {
      title: 'Diarize',
      icon: Bot,
    },
    {
      title: 'Decide & Assign',
      icon: CheckSquare,
    },
    {
      title: 'Broadcast',
      icon: Rocket,
    }
  ];

  return (
    <section id="solution" className="py-16 lg:py-20 relative overflow-hidden bg-[#fbfaf7] border-t border-[#171713]/10">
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

        {/* 4-step workflow */}
        <div className="relative grid grid-cols-1 sm:grid-cols-4 gap-10 sm:gap-4">
          <div className="workflow-line absolute left-[12.5%] right-[12.5%] top-10 hidden sm:block" aria-hidden="true" />
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="group relative z-10 flex flex-col items-center text-center"
              >
                <div className="workflow-node relative flex h-20 w-20 items-center justify-center rounded-full border border-[#171713]/15 bg-[#fffaf2] shadow-[0_12px_30px_rgba(23,23,19,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon className="h-7 w-7 text-[#3d251a]" strokeWidth={1.7} />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#171713]/10 bg-[#f3f1eb] text-[10px] font-medium text-[#77766f]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg sm:text-xl font-editorial font-medium text-[#171713]">
                  {st.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
