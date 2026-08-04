import React, { useState } from 'react';
import { MOCK_MEETINGS } from '../data/mockData';
import { Meeting, TaskItem } from '../types';
import { Home, Calendar, CheckSquare, Search, Settings, FileText, Mic, MessageSquare, Sparkles, Clock, CheckCircle2, ChevronRight, Send, AlertCircle, Plus, User } from 'lucide-react';

export const DashboardPreview: React.FC = () => {
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting>(MOCK_MEETINGS[0]);
  const [activeTab, setActiveTab] = useState<'summary' | 'tasks' | 'transcript' | 'chat'>('summary');
  const [sidebarNav, setSidebarNav] = useState<'home' | 'meetings' | 'tasks' | 'search' | 'settings'>('meetings');

  // Dynamic preview tasks
  const [previewTasks, setPreviewTasks] = useState<Record<string, TaskItem[]>>(() => {
    const initial: Record<string, TaskItem[]> = {};
    MOCK_MEETINGS.forEach((m) => {
      initial[m.id] = [...m.tasks];
    });
    return initial;
  });

  const [previewQuickTitle, setPreviewQuickTitle] = useState('');
  const [previewQuickAssignee, setPreviewQuickAssignee] = useState('Sarah Chen');

  const handlePreviewQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewQuickTitle.trim()) return;

    const newTask: TaskItem = {
      id: `p-task-${Date.now()}`,
      title: previewQuickTitle.trim(),
      assignee: {
        name: previewQuickAssignee,
        role: 'Teammate',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
      },
      dueDate: 'This Week',
      completed: false,
      timestamp: 'Just now',
      priority: 'high'
    };

    setPreviewTasks(prev => ({
      ...prev,
      [selectedMeeting.id]: [...(prev[selectedMeeting.id] || []), newTask]
    }));

    setPreviewQuickTitle('');
  };

  const upcomingDeadlines = [
    { day: 'Friday', task: 'Authentication Refactor (OAuth 2.1)', owner: 'Sarah Chen', status: 'In Progress', color: 'text-amber-400' },
    { day: 'Monday', task: 'Cloud SQL Read Replicas Deployment', owner: 'David Kim', status: 'Pending', color: 'text-blue-400' },
    { day: 'Wednesday', task: 'TestFlight Mobile App Design Review', owner: 'Elena Rostova', status: 'Scheduled', color: 'text-purple-400' }
  ];

  return (
    <section id="dashboard-preview" className="py-20 lg:py-28 relative overflow-hidden bg-[#09090B] border-t border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111113] border border-[#27272A] text-[#8B5CF6] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>Linear & Notion Hybrid Workspace</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight">
            The AI Workspace for Product Teams
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            A unified execution hub connecting transcripts, task lists, and upcoming deadlines.
          </p>
        </div>

        {/* 3-Panel Workspace Container */}
        <div className="rounded-2xl bg-[#111113] border border-[#27272A] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
          
          {/* PANEL 1: LEFT SIDEBAR NAVIGATION (Col Span 3) */}
          <div className="lg:col-span-3 border-r border-[#27272A] bg-[#09090B] p-4 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Brand Header */}
              <div className="flex items-center gap-2 px-2 pt-1">
                <div className="w-6 h-6 rounded-lg bg-[#8B5CF6] flex items-center justify-center font-bold text-white text-xs">
                  M
                </div>
                <span className="font-bold text-sm text-[#FAFAFA]">MeetPilot AI</span>
              </div>

              {/* Navigation Options */}
              <nav className="space-y-1 font-medium text-xs">
                <button
                  onClick={() => setSidebarNav('home')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                    sidebarNav === 'home' ? 'bg-[#18181b] text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Home className="w-4 h-4 text-slate-400" />
                  <span>Home</span>
                </button>

                <button
                  onClick={() => setSidebarNav('meetings')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                    sidebarNav === 'meetings' ? 'bg-[#18181b] text-[#8B5CF6] font-bold border border-[#8B5CF6]/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#8B5CF6]" />
                    <span>Meetings</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#8B5CF6]/20 text-[#8B5CF6]">3</span>
                </button>

                <button
                  onClick={() => setSidebarNav('tasks')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                    sidebarNav === 'tasks' ? 'bg-[#18181b] text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <CheckSquare className="w-4 h-4 text-emerald-400" />
                  <span>Tasks</span>
                </button>

                <button
                  onClick={() => setSidebarNav('search')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                    sidebarNav === 'search' ? 'bg-[#18181b] text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Search className="w-4 h-4 text-[#3B82F6]" />
                  <span>Search</span>
                </button>

                <button
                  onClick={() => setSidebarNav('settings')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                    sidebarNav === 'settings' ? 'bg-[#18181b] text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Settings className="w-4 h-4 text-slate-500" />
                  <span>Settings</span>
                </button>
              </nav>

              {/* Meetings List */}
              <div className="pt-4 border-t border-[#27272A] space-y-2">
                <div className="text-[10px] font-mono uppercase text-slate-500 px-2">Recent Recordings</div>
                {MOCK_MEETINGS.slice(0, 3).map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMeeting(m)}
                    className={`p-2.5 rounded-xl text-xs cursor-pointer transition-all border ${
                      selectedMeeting.id === m.id
                        ? 'bg-[#18181b] border-[#8B5CF6]/50 text-white font-bold'
                        : 'bg-transparent border-transparent hover:bg-[#18181b] text-slate-400'
                    }`}
                  >
                    <div className="truncate">{m.title}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{m.duration} • {m.date}</div>
                  </div>
                ))}
              </div>

            </div>

            <div className="p-2.5 rounded-xl bg-[#18181b] border border-[#27272A] text-[11px] text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Encrypted Workspace</span>
            </div>
          </div>

          {/* PANEL 2: MIDDLE MAIN WORKSPACE (Col Span 6) */}
          <div className="lg:col-span-6 p-6 space-y-6 flex flex-col justify-between">
            
            {/* Header + Tabs */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#27272A]">
                <div>
                  <h3 className="text-lg font-bold text-[#FAFAFA]">{selectedMeeting.title}</h3>
                  <div className="text-xs text-slate-500">{selectedMeeting.date} • {selectedMeeting.duration}</div>
                </div>

                <div className="flex items-center gap-1 bg-[#18181b] p-1 rounded-xl border border-[#27272A]">
                  <button
                    onClick={() => setActiveTab('summary')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'summary' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Summary
                  </button>
                  <button
                    onClick={() => setActiveTab('tasks')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'tasks' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Tasks ({selectedMeeting.tasks.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('transcript')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'transcript' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Transcript
                  </button>
                  <button
                    onClick={() => setActiveTab('chat')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'chat' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Chat
                  </button>
                </div>
              </div>

              {/* Tab Display Content */}
              {activeTab === 'summary' && (
                <div className="space-y-4 text-xs text-slate-300">
                  <div className="p-4 rounded-xl bg-[#18181b] border border-[#27272A]">
                    <div className="font-bold text-[#FAFAFA] mb-1">Executive Overview</div>
                    <p className="leading-relaxed">{selectedMeeting.summary.overview}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-slate-500 text-[10px] uppercase">Key Decisions</div>
                    {selectedMeeting.summary.keyTakeaways.map((takeaway, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[#18181b] border border-[#27272A] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-3 text-xs">
                  <div className="space-y-2">
                    {(previewTasks[selectedMeeting.id] || selectedMeeting.tasks).map((task) => (
                      <div key={task.id} className="p-3.5 rounded-xl bg-[#18181b] border border-[#27272A] flex items-center justify-between">
                        <div>
                          <div className="font-bold text-[#FAFAFA]">{task.title}</div>
                          <div className="text-slate-500 mt-1">Assignee: {task.assignee.name} • Due: {task.dueDate}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">
                          @{task.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handlePreviewQuickAdd} className="p-3 rounded-xl bg-[#18181b] border border-[#8B5CF6]/40 flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Quick add task and assign..."
                      value={previewQuickTitle}
                      onChange={(e) => setPreviewQuickTitle(e.target.value)}
                      className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                    <select
                      value={previewQuickAssignee}
                      onChange={(e) => setPreviewQuickAssignee(e.target.value)}
                      className="bg-[#111113] border border-[#27272A] rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none"
                    >
                      <option value="Sarah Chen">Sarah Chen</option>
                      <option value="Marcus Vance">Marcus Vance</option>
                      <option value="Elena Rostova">Elena Rostova</option>
                      <option value="Alex Rivera">Alex Rivera</option>
                    </select>
                    <button
                      type="submit"
                      disabled={!previewQuickTitle.trim()}
                      className="px-3 py-1 rounded-lg bg-[#8B5CF6] hover:bg-[#7c3aed] disabled:opacity-40 text-white font-bold text-xs cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'transcript' && (
                <div className="space-y-2 text-xs">
                  {selectedMeeting.transcript.map((line) => (
                    <div key={line.id} className="p-3 rounded-xl bg-[#18181b] border border-[#27272A] space-y-1">
                      <div className="flex items-center justify-between text-[#8B5CF6] font-bold">
                        <span>{line.speaker}</span>
                        <span className="font-mono text-[10px] text-slate-500">@{line.time}</span>
                      </div>
                      <p className="text-slate-300">{line.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'chat' && (
                <div className="space-y-3 text-xs">
                  <div className="p-4 rounded-xl bg-[#18181b] border border-[#8B5CF6]/40 space-y-2">
                    <div className="font-bold text-[#8B5CF6] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> AI Assistant
                    </div>
                    <p className="text-slate-200">
                      Sarah Chen is assigned to authentication. Her deadline is Friday at 5 PM.
                    </p>
                  </div>
                </div>
              )}

            </div>

            <div className="pt-3 border-t border-[#27272A] flex items-center gap-2">
              <input
                type="text"
                placeholder="Type to filter workspace or ask AI..."
                className="w-full bg-[#18181b] border border-[#27272A] rounded-xl px-3.5 py-2 text-xs text-[#FAFAFA] focus:outline-none focus:border-[#8B5CF6]"
              />
            </div>

          </div>

          {/* PANEL 3: RIGHT PANEL WITH UPCOMING DEADLINES (Col Span 3) */}
          <div className="lg:col-span-3 border-l border-[#27272A] bg-[#09090B] p-5 space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#27272A]">
              <h4 className="text-xs font-mono uppercase font-bold text-slate-400">Upcoming Deadlines</h4>
              <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
            </div>

            <div className="space-y-3">
              {upcomingDeadlines.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#18181b] border border-[#27272A] space-y-2 hover:border-[#8B5CF6]/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold font-mono ${item.color}`}>{item.day}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400 font-mono">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-[#FAFAFA] leading-snug">
                    {item.task}
                  </p>

                  <div className="text-[11px] text-slate-500 font-medium">
                    Owner: <span className="text-slate-300">{item.owner}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/10 border border-[#8B5CF6]/30 text-xs text-slate-300 space-y-1">
              <div className="font-bold text-[#FAFAFA] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-[#8B5CF6]" /> Auto-Sync Active
              </div>
              <p className="text-[11px] text-slate-400">
                All deadlines are synced bi-directionally with Linear and Slack channels.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

