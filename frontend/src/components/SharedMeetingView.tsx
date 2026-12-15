import React, { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, CheckCircle2, Clock, FileText, Loader2, ShieldCheck, Users } from 'lucide-react';
import { fetchSharedMeetingApi, SharedMeetingPayload } from '../services/api';

interface SharedMeetingViewProps {
  shareToken: string;
  onBackHome: () => void;
}

export const SharedMeetingView: React.FC<SharedMeetingViewProps> = ({ shareToken, onBackHome }) => {
  const [data, setData] = useState<SharedMeetingPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchSharedMeetingApi(shareToken)
      .then((res) => {
        if (active) {
          setData(res);
          setError(null);
        }
      })
      .catch((err: any) => {
        if (active) setError(err?.message || 'Shared meeting link not found or revoked.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [shareToken]);

  const formatDuration = (seconds?: number | null) => {
    if (!seconds || seconds <= 0) return '< 1 min';
    return `${Math.max(1, Math.round(seconds / 60))} mins`;
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-slate-200 px-4 py-10 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to MeetPilot</span>
          </button>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#8B5CF6] text-[11px] font-mono font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Read-Only Shared Summary
          </span>
        </div>

        {loading && (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin text-[#8B5CF6]" />
            <span className="text-xs font-mono">Loading shared meeting notes...</span>
          </div>
        )}

        {error && !loading && (
          <div className="p-8 rounded-2xl bg-[#111113] border border-rose-500/30 text-center space-y-3">
            <h2 className="text-lg font-bold text-white">Link unavailable</h2>
            <p className="text-xs text-slate-400">{error}</p>
            <button
              onClick={onBackHome}
              className="px-4 py-2 rounded-xl bg-[#8B5CF6] text-white text-xs font-bold cursor-pointer"
            >
              Open MeetPilot
            </button>
          </div>
        )}

        {data && !loading && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{data.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                {data.created_at && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    {new Date(data.created_at).toLocaleDateString()}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  {formatDuration(data.duration_seconds)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  {data.participants.length} participant(s)
                </span>
              </div>
            </div>

            {data.summary && (
              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                  <FileText className="w-4 h-4 text-[#8B5CF6]" />
                  <span>Overview & Key Takeaways</span>
                </div>
                {data.summary.overview && (
                  <p className="text-sm text-slate-300 leading-relaxed">{data.summary.overview}</p>
                )}
                {data.summary.key_takeaways.length > 0 && (
                  <ul className="space-y-2 pt-2 border-t border-[#27272A]">
                    {data.summary.key_takeaways.map((item, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-[#8B5CF6] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">Consensus Decisions</h2>
                {data.decisions.length > 0 ? (
                  <div className="space-y-3">
                    {data.decisions.map((d) => (
                      <div key={d.id} className="p-3.5 rounded-xl bg-[#18181b] border border-[#27272A] space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white">{d.topic}</span>
                          {d.transcript_timestamp && (
                            <span className="text-[10px] font-mono text-[#8B5CF6]">{d.transcript_timestamp}</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">{d.outcome}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No consensus decisions recorded.</p>
                )}
              </div>

              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">Extracted Action Items</h2>
                {data.tasks.length > 0 ? (
                  <div className="space-y-3">
                    {data.tasks.map((t) => (
                      <div key={t.id} className="p-3.5 rounded-xl bg-[#18181b] border border-[#27272A] space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-bold text-white flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            {t.title}
                          </span>
                          <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/5 text-slate-300">
                            {t.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {t.assignee_name || 'Unassigned'} {t.due_date ? `· Due ${t.due_date}` : ''}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No action items extracted.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
