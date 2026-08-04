import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Kanban,
  Search,
  BarChart3,
  Users,
  Plug,
  Bell,
  Settings,
  Plus,
  Upload,
  Bot,
  Sparkles,
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Send,
  User,
  Shield,
  Key,
  CreditCard,
  ExternalLink,
  Check,
  ChevronRight,
  Filter,
  Sliders,
  Maximize2,
  Lock,
  Volume2,
  Trash2,
  Tag,
  Share2,
  Download
} from 'lucide-react';
import { MOCK_MEETINGS } from '../data/mockData';
import { Meeting, TaskItem } from '../types';

interface AppWorkspaceProps {
  onBackToLanding: () => void;
}

export const AppWorkspace: React.FC<AppWorkspaceProps> = ({ onBackToLanding }) => {
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'meeting'
    | 'kanban'
    | 'search'
    | 'analytics'
    | 'team'
    | 'integrations'
    | 'notifications'
    | 'settings'
  >('dashboard');
  const [selectedMeetingId, setSelectedMeetingId] = useState<string>(MOCK_MEETINGS[0]?.id ?? '');
  const [meetingSubTab, setMeetingSubTab] = useState<'summary' | 'transcript' | 'tasks' | 'chat'>('summary');

  // Teammates for assignment
  const TEAM_MEMBERS = [
    { name: 'Sarah Chen', role: 'Lead Architect', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
    { name: 'Marcus Vance', role: 'DevOps Lead', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
    { name: 'Elena Rostova', role: 'Frontend Eng', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
    { name: 'Alex Rivera', role: 'Product Manager', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { name: 'David Kim', role: 'Backend Lead', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' },
    { name: 'Jessica Taylor', role: 'Head of Design', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' }
  ];

  // Dynamic meeting-level tasks map
  const [meetingTasksMap, setMeetingTasksMap] = useState<Record<string, TaskItem[]>>(() => {
    const initial: Record<string, TaskItem[]> = {};
    MOCK_MEETINGS.forEach((m) => {
      initial[m.id] = [...m.tasks];
    });
    return initial;
  });

  // Quick Add Task Form State
  const [quickTaskTitle, setQuickTaskTitle] = useState('');
  const [quickTaskAssignee, setQuickTaskAssignee] = useState('Sarah Chen');
  const [quickTaskPriority, setQuickTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [quickTaskDueDate, setQuickTaskDueDate] = useState('This Week');
  const [taskAddedToast, setTaskAddedToast] = useState<string | null>(null);

  const handleQuickAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTaskTitle.trim()) return;

    const assignedMember = TEAM_MEMBERS.find(m => m.name === quickTaskAssignee) || TEAM_MEMBERS[0];

    const newTask: TaskItem = {
      id: `quick-${Date.now()}`,
      title: quickTaskTitle.trim(),
      assignee: assignedMember,
      dueDate: quickTaskDueDate || 'This Week',
      completed: false,
      timestamp: 'Just now',
      priority: quickTaskPriority
    };

    // Append task to current meeting tasks
    setMeetingTasksMap(prev => ({
      ...prev,
      [selectedMeetingId]: [...(prev[selectedMeetingId] || []), newTask]
    }));

    // Sync task to Kanban Board
    setTasksList(prev => [
      ...prev,
      {
        ...newTask,
        status: 'todo'
      }
    ]);

    setQuickTaskTitle('');
    setTaskAddedToast(`Task assigned to ${assignedMember.name} and synced to Kanban board.`);
    setTimeout(() => setTaskAddedToast(null), 3500);
  };
  
  // Tasks state for interactive Kanban
  const [tasksList, setTasksList] = useState<
    (TaskItem & { status: 'todo' | 'doing' | 'done' })[]
  >([
    {
      id: 't-1',
      title: 'Complete OAuth 2.1 authentication flow implementation',
      assignee: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', role: 'Lead Architect' },
      dueDate: 'This Friday',
      completed: false,
      timestamp: '18:24',
      priority: 'high',
      status: 'doing'
    },
    {
      id: 't-2',
      title: 'Configure Redis cluster rate-limiting for transcript search API',
      assignee: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', role: 'DevOps Lead' },
      dueDate: 'Next Monday',
      completed: true,
      timestamp: '24:10',
      priority: 'medium',
      status: 'done'
    },
    {
      id: 't-3',
      title: 'Design high-density responsive transcript viewer components',
      assignee: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', role: 'Frontend Eng' },
      dueDate: 'Thursday',
      completed: false,
      timestamp: '31:05',
      priority: 'medium',
      status: 'todo'
    },
    {
      id: 't-4',
      title: 'Update customer migration documentation & API fallback guide',
      assignee: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', role: 'Product Manager' },
      dueDate: 'Next Wednesday',
      completed: false,
      timestamp: '40:15',
      priority: 'low',
      status: 'todo'
    },
    {
      id: 't-5',
      title: 'Export design system tokens for dark luxury theme',
      assignee: { name: 'Jessica Taylor', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', role: 'Head of Design' },
      dueDate: 'Friday',
      completed: true,
      timestamp: '14:20',
      priority: 'high',
      status: 'done'
    }
  ]);

  // Global Search State
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  
  // Quick Upload Modal State inside App
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  // AI Chat State inside Meeting Details
  const [chatMessages, setChatMessages] = useState<
    { sender: 'user' | 'ai'; text: string; time?: string; timestamp?: string }[]
  >([
    {
      sender: 'ai',
      text: 'Hello Alex! Ask me anything about this meeting, key decisions, or assigned tasks.',
      time: '10:45 AM'
    }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Notifications bell popover
  const [showNotificationsPopover, setShowNotificationsPopover] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'New Meeting Processed', desc: 'Weekly Sprint Planning audio transcribed successfully.', time: '10m ago', unread: true },
    { id: '2', title: 'Task Assigned', desc: 'Sarah Chen assigned you "Update customer migration docs".', time: '1h ago', unread: true },
    { id: '3', title: 'Linear Sync Complete', desc: '4 action items synced to Linear Sprint 42.', time: '3h ago', unread: false }
  ]);

  // Settings State
  const [settingsTab, setSettingsTab] = useState<'profile' | 'workspace' | 'apikey' | 'theme' | 'billing'>('profile');
  const [userProfile, setUserProfile] = useState({
    name: 'Alex Rivera',
    email: 'alex@acme.dev',
    role: 'Lead Product Manager',
    workspace: 'Acme Product & Engineering'
  });
  const [apiKey, setApiKey] = useState('mp_live_8f93k2d8194a021948194a');
  const [keyVisible, setKeyVisible] = useState(false);

  const activeMeeting = MOCK_MEETINGS.find((m) => m.id === selectedMeetingId) || MOCK_MEETINGS[0];

  const handleTaskStatusChange = (taskId: string, newStatus: 'todo' | 'doing' | 'done') => {
    setTasksList(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus, completed: newStatus === 'done' } : t));
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText, time: 'Just now' }]);
    setChatInput('');

    setTimeout(() => {
      let reply = `Based on the transcript, Sarah Chen confirmed ownership of the auth refactor with a deadline of Friday at 5 PM.`;
      let citation = '18:24';

      if (userText.toLowerCase().includes('decision')) {
        reply = `The key decision was shifting from legacy JWT refresh tokens to OAuth 2.1 PKCE with Redis token blacklisting.`;
        citation = '18:10';
      } else if (userText.toLowerCase().includes('task') || userText.toLowerCase().includes('action')) {
        reply = `There are 4 extracted action items: Sarah (Auth flow), Marcus (Redis rate limiting), Elena (Transcript viewer UI), and Alex (Migration docs).`;
        citation = '31:05';
      }

      setChatMessages(prev => [
        ...prev,
        { sender: 'ai', text: reply, time: 'Just now', timestamp: citation }
      ]);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-slate-100 flex flex-col font-sans selection:bg-[#8B5CF6]/30 selection:text-white">
      
      {/* App Top Header Bar */}
      <header className="h-16 border-b border-[#27272A] bg-[#111113] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
        
        {/* Left Brand & Mode Switcher */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-[#18181b] transition-colors cursor-pointer"
            title="Return to Public Landing Page"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Landing Page</span>
          </button>

          <div className="h-4 w-px bg-[#27272A] hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#8B5CF6] p-[1px]">
              <div className="w-full h-full bg-[#111113] rounded-[11px] flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#8B5CF6]" />
              </div>
            </div>
            <span className="font-extrabold text-base text-white tracking-tight">MeetPilot</span>
            <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/30 font-bold uppercase">
              APP WORKSPACE
            </span>
          </div>
        </div>

        {/* Global Search Bar Trigger */}
        <div className="hidden md:flex items-center relative w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search meetings, tasks, spoken words..."
            value={globalSearchQuery}
            onChange={(e) => {
              setGlobalSearchQuery(e.target.value);
              if (activeTab !== 'search') setActiveTab('search');
            }}
            className="w-full bg-[#18181b] border border-[#27272A] rounded-xl pl-9 pr-8 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B5CF6]"
          />
          <span className="absolute right-2.5 top-2 text-[10px] font-mono text-slate-500 bg-[#27272A] px-1.5 rounded">⌘K</span>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-3">
          
          {/* Quick Upload Button */}
          <button
            onClick={() => setUploadModalOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7c3aed] text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-[#8B5CF6]/20"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Upload Meeting</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotificationsPopover(!showNotificationsPopover)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#18181b] transition-colors relative cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {notifications.some(n => n.unread) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
              )}
            </button>

            {/* Notifications Popover */}
            {showNotificationsPopover && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#111113] border border-[#27272A] p-4 shadow-2xl z-50 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Activity Feed</span>
                  <button
                    onClick={() => setNotifications(prev => prev.map(n => ({ ...n, unread: false })))}
                    className="text-[10px] text-[#8B5CF6] hover:underline"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="space-y-2">
                  {notifications.map(n => (
                    <div key={n.id} className={`p-2.5 rounded-xl border text-xs ${n.unread ? 'bg-[#18181b] border-[#8B5CF6]/30' : 'bg-[#111113] border-[#27272A]'}`}>
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>{n.title}</span>
                        <span className="text-[10px] font-mono text-slate-500">{n.time}</span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-0.5">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <button
            onClick={() => { setActiveTab('settings'); setSettingsTab('profile'); }}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-[#18181b] transition-colors cursor-pointer border border-[#27272A]"
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
              alt="User"
              className="w-7 h-7 rounded-lg object-cover"
            />
            <span className="text-xs font-bold text-white hidden md:inline">{userProfile.name}</span>
          </button>

        </div>

      </header>

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar Navigation */}
        <aside className="w-16 sm:w-60 border-r border-[#27272A] bg-[#111113] p-3 flex flex-col justify-between shrink-0">
          
          <nav className="space-y-1">
            <div className="text-[10px] font-mono uppercase text-slate-500 px-3 py-2 hidden sm:block">Main Navigation</div>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'dashboard' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('meeting')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'meeting' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Meeting Details</span>
            </button>

            <button
              onClick={() => setActiveTab('kanban')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'kanban' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <Kanban className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Task Board</span>
              <span className="ml-auto text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 hidden sm:inline">
                {tasksList.filter(t => t.status !== 'done').length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('search')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'search' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Global Search</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'analytics' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Analytics</span>
            </button>

            <div className="pt-4 pb-1 text-[10px] font-mono uppercase text-slate-500 px-3 hidden sm:block">Team & Tools</div>

            <button
              onClick={() => setActiveTab('team')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'team' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Team Workspace</span>
            </button>

            <button
              onClick={() => setActiveTab('integrations')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'integrations' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <Plug className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Integrations</span>
            </button>

            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'notifications' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <Bell className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Notifications</span>
            </button>
          </nav>

          {/* Bottom Settings Link */}
          <div className="pt-4 border-t border-[#27272A]">
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'settings' ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20' : 'text-slate-400 hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>

        </aside>

        {/* Central Workspace Canvas View */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 bg-[#09090B]">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Dashboard Banner */}
              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-white">Welcome back, {userProfile.name} 👋</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Your workspace processed 3 meetings this week. You have 3 pending action items.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setUploadModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7c3aed] text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-[#8B5CF6]/20"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Quick Upload</span>
                  </button>
                </div>
              </div>

              {/* Stats Overview Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-[#111113] border border-[#27272A] space-y-1">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Total Meetings</div>
                  <div className="text-2xl font-extrabold text-white">142</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">+12% vs last month</div>
                </div>

                <div className="p-4 rounded-xl bg-[#111113] border border-[#27272A] space-y-1">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Pending Tasks</div>
                  <div className="text-2xl font-extrabold text-white">
                    {tasksList.filter(t => t.status !== 'done').length}
                  </div>
                  <div className="text-[10px] text-[#8B5CF6] font-semibold">2 high priority</div>
                </div>

                <div className="p-4 rounded-xl bg-[#111113] border border-[#27272A] space-y-1">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Speaking Time</div>
                  <div className="text-2xl font-extrabold text-white">18.4 hrs</div>
                  <div className="text-[10px] text-slate-400 font-semibold">Across 4 team members</div>
                </div>

                <div className="p-4 rounded-xl bg-[#111113] border border-[#27272A] space-y-1">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Decisions Logged</div>
                  <div className="text-2xl font-extrabold text-white">28</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">100% indexed in memory</div>
                </div>
              </div>

              {/* Recent Meetings & Pending Tasks Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Recent Meetings (7 cols) */}
                <div className="lg:col-span-7 p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Meetings</h3>
                    <span className="text-xs text-slate-500 font-mono">3 Processed</span>
                  </div>

                  <div className="space-y-3">
                    {MOCK_MEETINGS.map(m => (
                      <div
                        key={m.id}
                        onClick={() => { setSelectedMeetingId(m.id); setActiveTab('meeting'); }}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          selectedMeetingId === m.id ? 'bg-[#18181b] border-[#8B5CF6]' : 'bg-[#18181b] border-[#27272A] hover:border-[#8B5CF6]/50'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="text-sm font-bold text-white flex items-center gap-2">
                            <span>{m.title}</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#8B5CF6]">
                              {m.duration}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 flex items-center gap-3">
                            <span>{m.date}</span>
                            <span>•</span>
                            <span>{m.participants.length} participants</span>
                          </div>
                        </div>

                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pending Tasks & Upcoming Deadlines (5 cols) */}
                <div className="lg:col-span-5 p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Pending Action Items</h3>
                    <button onClick={() => setActiveTab('kanban')} className="text-xs text-[#8B5CF6] hover:underline">
                      View Board
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {tasksList.filter(t => t.status !== 'done').slice(0, 4).map(t => (
                      <div key={t.id} className="p-3 rounded-xl bg-[#18181b] border border-[#27272A] space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-white leading-snug">{t.title}</span>
                          <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${t.priority === 'high' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'}`}>
                            {t.priority}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>Assignee: {t.assignee.name}</span>
                          <span className="font-mono text-slate-500">Due: {t.dueDate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: MEETING DETAILS */}
          {activeTab === 'meeting' && (
            <div className="space-y-6">
              
              {/* Meeting Selector Header */}
              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#27272A] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-extrabold text-white">{activeMeeting.title}</h2>
                      <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">
                        Processed
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" /> {activeMeeting.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#8B5CF6]" /> {activeMeeting.duration}</span>
                    </div>
                  </div>

                  {/* Switch between mock meetings */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-mono">Select:</span>
                    <select
                      value={selectedMeetingId}
                      onChange={(e) => setSelectedMeetingId(e.target.value)}
                      className="bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                    >
                      {MOCK_MEETINGS.map(m => (
                        <option key={m.id} value={m.id}>{m.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Sub-tab Navigation */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setMeetingSubTab('summary')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      meetingSubTab === 'summary' ? 'bg-[#8B5CF6] text-white' : 'bg-[#18181b] text-slate-400 hover:text-white'
                    }`}
                  >
                    Summary & Decisions
                  </button>

                  <button
                    onClick={() => setMeetingSubTab('transcript')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      meetingSubTab === 'transcript' ? 'bg-[#8B5CF6] text-white' : 'bg-[#18181b] text-slate-400 hover:text-white'
                    }`}
                  >
                    Full Transcript ({activeMeeting.transcript.length})
                  </button>

                  <button
                    onClick={() => setMeetingSubTab('tasks')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      meetingSubTab === 'tasks' ? 'bg-[#8B5CF6] text-white' : 'bg-[#18181b] text-slate-400 hover:text-white'
                    }`}
                  >
                    Action Items ({activeMeeting.tasks.length})
                  </button>

                  <button
                    onClick={() => setMeetingSubTab('chat')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                      meetingSubTab === 'chat' ? 'bg-[#8B5CF6] text-white' : 'bg-[#18181b] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                    <span>AI Assistant Chat</span>
                  </button>
                </div>
              </div>

              {/* Sub-tab 1: SUMMARY */}
              {meetingSubTab === 'summary' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Executive Overview (7 cols) */}
                  <div className="lg:col-span-7 p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Executive Summary</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#18181b] p-4 rounded-xl border border-[#27272A]">
                      {activeMeeting.summary.overview}
                    </p>

                    <div className="space-y-2 pt-2">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Takeaways</h4>
                      <ul className="space-y-2">
                        {activeMeeting.summary.keyTakeaways.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-[#18181b] p-3 rounded-xl border border-[#27272A]">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Logged Decisions (5 cols) */}
                  <div className="lg:col-span-5 p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Consensus Decisions</h3>
                    <div className="space-y-3">
                      {activeMeeting.decisions.map(d => (
                        <div key={d.id} className="p-4 rounded-xl bg-[#18181b] border border-[#27272A] space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#8B5CF6]">{d.topic}</span>
                            <span className="text-[10px] font-mono text-slate-500">@{d.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed">{d.outcome}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* Sub-tab 2: TRANSCRIPT */}
              {meetingSubTab === 'transcript' && (
                <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#27272A]">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Audio Diarized Transcript</h3>
                    <span className="text-xs text-slate-500 font-mono">Sub-10ms speaker indexing</span>
                  </div>

                  <div className="space-y-3">
                    {activeMeeting.transcript.map(tr => (
                      <div key={tr.id} className={`p-4 rounded-xl border space-y-2 ${tr.highlight ? 'bg-[#8B5CF6]/10 border-[#8B5CF6]' : 'bg-[#18181b] border-[#27272A]'}`}>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <img src={tr.avatar} alt={tr.speaker} className="w-6 h-6 rounded-full object-cover" />
                            <span className="font-bold text-white">{tr.speaker}</span>
                          </div>
                          <span className="text-[10px] font-mono text-[#8B5CF6]">@{tr.time}</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{tr.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-tab 3: TASKS */}
              {meetingSubTab === 'tasks' && (
                <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#27272A]">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Extracted Action Items</h3>
                    <button onClick={() => setActiveTab('kanban')} className="text-xs text-[#8B5CF6] hover:underline">
                      Open Kanban Board
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(meetingTasksMap[selectedMeetingId] || activeMeeting.tasks).map(t => (
                      <div key={t.id} className="p-4 rounded-xl bg-[#18181b] border border-[#27272A] space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-bold text-white">{t.title}</span>
                          <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded ${t.priority === 'high' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'}`}>
                            {t.priority}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-[#27272A] text-xs text-slate-400">
                          <div className="flex items-center gap-2">
                            <img src={t.assignee.avatar} alt={t.assignee.name} className="w-5 h-5 rounded-full object-cover" />
                            <span>{t.assignee.name}</span>
                          </div>
                          <span className="font-mono text-slate-500">Due: {t.dueDate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-tab 4: AI CHAT */}
              {meetingSubTab === 'chat' && (
                <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4 flex flex-col h-[500px]">
                  <div className="flex items-center justify-between pb-3 border-b border-[#27272A]">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">AI Assistant for {activeMeeting.title}</h3>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400">Grounded in audio transcript</span>
                  </div>

                  {/* Messages list */}
                  <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`p-3.5 rounded-2xl max-w-md text-xs leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-[#8B5CF6] text-white rounded-br-none'
                              : 'bg-[#18181b] border border-[#27272A] text-slate-200 rounded-bl-none space-y-1'
                          }`}
                        >
                          <p>{msg.text}</p>
                          {msg.timestamp && (
                            <div className="text-[10px] text-[#8B5CF6] font-mono pt-1">
                              Citation timestamp: @{msg.timestamp}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input Form */}
                  <form onSubmit={handleSendChat} className="flex items-center gap-2 pt-2 border-t border-[#27272A]">
                    <input
                      type="text"
                      placeholder="Ask who agreed to what, deadlines, or decisions..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 bg-[#18181b] border border-[#27272A] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B5CF6]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7c3aed] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-lg shadow-[#8B5CF6]/20"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send</span>
                    </button>
                  </form>
                </div>
              )}

              {/* Quick Add Task Field at the bottom of Meeting Details view */}
              <div className="p-5 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                    <Plus className="w-4 h-4 text-[#8B5CF6]" />
                    <span>Quick Add Action Item</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Manual assignment • Instant Kanban sync
                  </span>
                </div>

                <form onSubmit={handleQuickAddTask} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {/* Task input title */}
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Type task description... (e.g. Implement JWT refresh token revocation in Redis)"
                      value={quickTaskTitle}
                      onChange={(e) => setQuickTaskTitle(e.target.value)}
                      className="w-full bg-[#18181b] border border-[#27272A] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B5CF6]"
                    />
                  </div>

                  {/* Teammate dropdown selector */}
                  <div className="flex items-center gap-2 bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-1.5 shrink-0">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[11px] text-slate-400 font-medium hidden md:inline">Assignee:</span>
                    <select
                      value={quickTaskAssignee}
                      onChange={(e) => setQuickTaskAssignee(e.target.value)}
                      className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
                    >
                      {TEAM_MEMBERS.map((m) => (
                        <option key={m.name} value={m.name} className="bg-[#18181b] text-white">
                          {m.name} ({m.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Priority selector */}
                  <select
                    value={quickTaskPriority}
                    onChange={(e) => setQuickTaskPriority(e.target.value as 'low' | 'medium' | 'high')}
                    className="bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6] cursor-pointer shrink-0"
                  >
                    <option value="high" className="bg-[#18181b]">High Priority</option>
                    <option value="medium" className="bg-[#18181b]">Medium Priority</option>
                    <option value="low" className="bg-[#18181b]">Low Priority</option>
                  </select>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={!quickTaskTitle.trim()}
                    className="px-5 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7c3aed] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-lg shadow-[#8B5CF6]/20"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Quick Add</span>
                  </button>
                </form>

                {/* Toast feedback */}
                {taskAddedToast && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-xl">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{taskAddedToast}</span>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 3: TASK BOARD (KANBAN) */}
          {activeTab === 'kanban' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-white">Action Items Kanban Board</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Drag or move tasks between execution stages.</p>
                </div>
              </div>

              {/* 3 Kanban Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Column 1: TODO */}
                <div className="p-4 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" /> Todo
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {tasksList.filter(t => t.status === 'todo').length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {tasksList.filter(t => t.status === 'todo').map(t => (
                      <div key={t.id} className="p-4 rounded-xl bg-[#18181b] border border-[#27272A] space-y-3 shadow-lg">
                        <div className="text-xs font-bold text-white">{t.title}</div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-[#27272A]">
                          <span>{t.assignee.name}</span>
                          <button
                            onClick={() => handleTaskStatusChange(t.id, 'doing')}
                            className="text-[10px] text-[#8B5CF6] hover:underline font-mono"
                          >
                            Move to Doing →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: DOING */}
                <div className="p-4 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                    <span className="text-xs font-bold text-[#8B5CF6] uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" /> Doing
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {tasksList.filter(t => t.status === 'doing').length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {tasksList.filter(t => t.status === 'doing').map(t => (
                      <div key={t.id} className="p-4 rounded-xl bg-[#18181b] border border-[#8B5CF6]/50 space-y-3 shadow-lg">
                        <div className="text-xs font-bold text-white">{t.title}</div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-[#27272A]">
                          <span>{t.assignee.name}</span>
                          <button
                            onClick={() => handleTaskStatusChange(t.id, 'done')}
                            className="text-[10px] text-emerald-400 hover:underline font-mono"
                          >
                            Mark Done ✓
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 3: DONE */}
                <div className="p-4 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" /> Done
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {tasksList.filter(t => t.status === 'done').length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {tasksList.filter(t => t.status === 'done').map(t => (
                      <div key={t.id} className="p-4 rounded-xl bg-[#18181b]/50 border border-[#27272A] space-y-2 opacity-80">
                        <div className="text-xs font-bold text-slate-300 line-through">{t.title}</div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-[#27272A]">
                          <span>{t.assignee.name}</span>
                          <span className="text-emerald-400 font-mono text-[10px]">Completed</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 4: SEARCH PAGE */}
          {activeTab === 'search' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                <h2 className="text-2xl font-extrabold text-white">Global Semantic Search</h2>
                <p className="text-xs text-slate-400">Search across every transcript line, task, and recorded decision.</p>

                <div className="relative">
                  <Search className="w-5 h-5 text-slate-500 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    placeholder="Try searching 'OAuth authentication' or 'Redis rate limiting'..."
                    value={globalSearchQuery}
                    onChange={(e) => setGlobalSearchQuery(e.target.value)}
                    className="w-full bg-[#18181b] border border-[#27272A] rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              {/* Search Results list */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase text-slate-500">
                  Matches found across workspace (sub-10ms)
                </div>

                {MOCK_MEETINGS.flatMap(m =>
                  m.transcript.filter(t => !globalSearchQuery || t.text.toLowerCase().includes(globalSearchQuery.toLowerCase()))
                ).slice(0, 6).map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#111113] border border-[#27272A] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#8B5CF6]">{item.speaker}</span>
                      <span className="text-[10px] font-mono text-slate-500">@{item.time}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      "{item.text}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Workspace Analytics</h2>
                <p className="text-xs text-slate-400 mt-0.5">Real-time metrics on team meeting velocity, speaking time, and completion rates.</p>
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Chart 1: Speaking Time Distribution */}
                <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Speaking Time Distribution</h3>
                  
                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-semibold">Sarah Chen</span>
                        <span className="text-[#8B5CF6] font-mono font-bold">42% (7.7 hrs)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#18181b] overflow-hidden">
                        <div className="h-full bg-[#8B5CF6] w-[42%]" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-semibold">Alex Rivera</span>
                        <span className="text-sky-400 font-mono font-bold">28% (5.1 hrs)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#18181b] overflow-hidden">
                        <div className="h-full bg-sky-400 w-[28%]" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-semibold">Elena Rostova</span>
                        <span className="text-emerald-400 font-mono font-bold">18% (3.3 hrs)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#18181b] overflow-hidden">
                        <div className="h-full bg-emerald-400 w-[18%]" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-300 font-semibold">Marcus Vance</span>
                        <span className="text-amber-400 font-mono font-bold">12% (2.2 hrs)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#18181b] overflow-hidden">
                        <div className="h-full bg-amber-400 w-[12%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chart 2: Weekly Action Item Velocity */}
                <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Weekly Tasks Completed</h3>
                  
                  <div className="h-40 flex items-end justify-between gap-3 pt-6">
                    {[
                      { day: 'Mon', val: 60 },
                      { day: 'Tue', val: 85 },
                      { day: 'Wed', val: 40 },
                      { day: 'Thu', val: 95 },
                      { day: 'Fri', val: 70 },
                      { day: 'Sat', val: 20 },
                      { day: 'Sun', val: 10 }
                    ].map((item, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div className="w-full bg-[#8B5CF6]/20 rounded-t-lg transition-all" style={{ height: `${item.val}%` }}>
                          <div className="w-full bg-[#8B5CF6] rounded-t-lg" style={{ height: `${item.val}%` }} />
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">{item.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 6: TEAM WORKSPACE */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-white">Acme Team Workspace</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage team members, roles, and shared meeting archives.</p>
                </div>
                <button
                  onClick={() => alert('Invite link copied to clipboard!')}
                  className="px-4 py-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7c3aed] text-white text-xs font-bold cursor-pointer shadow-lg shadow-[#8B5CF6]/20"
                >
                  + Invite Teammate
                </button>
              </div>

              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Workspace Members (4)</h3>

                <div className="space-y-3">
                  {[
                    { name: 'Sarah Chen', role: 'Lead Architect', email: 'sarah@acme.dev', access: 'Workspace Admin', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
                    { name: 'Alex Rivera', role: 'Product Manager', email: 'alex@acme.dev', access: 'Workspace Admin', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
                    { name: 'Elena Rostova', role: 'Frontend Eng', email: 'elena@acme.dev', access: 'Editor', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
                    { name: 'Marcus Vance', role: 'DevOps Lead', email: 'marcus@acme.dev', access: 'Editor', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' }
                  ].map((m, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#18181b] border border-[#27272A] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={m.avatar} alt={m.name} className="w-9 h-9 rounded-full object-cover" />
                        <div>
                          <div className="text-xs font-bold text-white">{m.name}</div>
                          <div className="text-[11px] text-slate-400">{m.role} • {m.email}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#8B5CF6]/20 text-[#8B5CF6] font-bold">
                        {m.access}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: INTEGRATIONS */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Workspace Integrations</h2>
                <p className="text-xs text-slate-400 mt-0.5">Connect MeetPilot AI to your calendar, communication, and issue trackers.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Google Calendar', desc: 'Auto-join video meetings and record speech streams automatically.', connected: true },
                  { name: 'Zoom & Google Meet', desc: 'Live WebRTC audio capture directly from active calls.', connected: true },
                  { name: 'Linear', desc: 'Sync extracted action items directly to sprint task boards.', connected: true },
                  { name: 'Jira Software', desc: 'Automated ticket creation with assigned deadlines.', connected: false },
                  { name: 'Slack & Discord', desc: 'Post 30-second meeting digests to team channels.', connected: true }
                ].map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#111113] border border-[#27272A] flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-white">{item.name}</div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>

                    <button
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        item.connected ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-[#18181b] text-slate-300 hover:bg-[#27272A]'
                      }`}
                    >
                      {item.connected ? 'Connected ✓' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Notifications & Activity Feed</h2>
                <p className="text-xs text-slate-400 mt-0.5">Review recent meeting processing events and action item assignments.</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-3">
                {notifications.map(n => (
                  <div key={n.id} className="p-4 rounded-xl bg-[#18181b] border border-[#27272A] flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">{n.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{n.desc}</div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Workspace & User Settings</h2>
                <p className="text-xs text-slate-400 mt-0.5">Manage your profile, API keys, workspace preferences, and billing.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Settings Sub-nav (4 cols) */}
                <div className="lg:col-span-4 p-4 rounded-2xl bg-[#111113] border border-[#27272A] space-y-1">
                  <button
                    onClick={() => setSettingsTab('profile')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      settingsTab === 'profile' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    User Profile
                  </button>

                  <button
                    onClick={() => setSettingsTab('workspace')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      settingsTab === 'workspace' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Workspace Details
                  </button>

                  <button
                    onClick={() => setSettingsTab('apikey')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      settingsTab === 'apikey' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    API Keys & SDK Secrets
                  </button>

                  <button
                    onClick={() => setSettingsTab('theme')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      settingsTab === 'theme' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Appearance & Theme
                  </button>

                  <button
                    onClick={() => setSettingsTab('billing')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      settingsTab === 'billing' ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Billing & Invoices
                  </button>
                </div>

                {/* Settings Details Box (8 cols) */}
                <div className="lg:col-span-8 p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-6">
                  
                  {settingsTab === 'profile' && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">Profile Information</h3>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-slate-400">Full Name</label>
                          <input
                            type="text"
                            value={userProfile.name}
                            onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                            className="w-full bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-slate-400">Work Email</label>
                          <input
                            type="email"
                            value={userProfile.email}
                            onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                            className="w-full bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {settingsTab === 'apikey' && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">API Access Key</h3>
                      <p className="text-xs text-slate-400">Use this secret key to authenticate your Node.js SDK and webhook handlers.</p>
                      
                      <div className="p-3 rounded-xl bg-[#18181b] border border-[#27272A] flex items-center justify-between font-mono text-xs">
                        <span>{keyVisible ? apiKey : 'mp_live_••••••••••••••••••••'}</span>
                        <button
                          onClick={() => setKeyVisible(!keyVisible)}
                          className="text-[#8B5CF6] hover:underline text-xs"
                        >
                          {keyVisible ? 'Hide' : 'Reveal'}
                        </button>
                      </div>
                    </div>
                  )}

                  {settingsTab === 'workspace' && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">Workspace Profile</h3>
                      <div className="space-y-1">
                        <label className="text-[11px] font-mono text-slate-400">Organization Name</label>
                        <input
                          type="text"
                          value={userProfile.workspace}
                          onChange={(e) => setUserProfile({ ...userProfile, workspace: e.target.value })}
                          className="w-full bg-[#18181b] border border-[#27272A] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </div>
                    </div>
                  )}

                  {settingsTab === 'theme' && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">Theme Preferences</h3>
                      <p className="text-xs text-slate-400">Dark Luxury (High contrast #09090B zinc neutral with #8B5CF6 violet accent) is enabled by default.</p>
                      <div className="flex gap-3">
                        <div className="p-4 rounded-xl bg-[#09090B] border border-[#8B5CF6] text-xs font-bold text-white">
                          Dark Luxury (Active)
                        </div>
                      </div>
                    </div>
                  )}

                  {settingsTab === 'billing' && (
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">Subscription Plan</h3>
                      <div className="p-4 rounded-xl bg-[#18181b] border border-[#8B5CF6] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm">Pro Team Plan (14-Day Free Trial)</span>
                          <span className="text-xs text-emerald-400 font-mono font-bold">Active</span>
                        </div>
                        <p className="text-xs text-slate-400">Unlimited audio transcription minutes, vector indexing, and auto task extraction.</p>
                      </div>
                    </div>
                  )}

                </div>

              </div>

            </div>
          )}

        </main>
      </div>

      {/* Quick Upload Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-2xl bg-[#111113] border border-[#27272A] p-6 text-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-white">Upload Meeting Audio</h3>
            <p className="text-xs text-slate-400">Drag and drop MP3 or WAV audio file for immediate processing.</p>

            <div
              onClick={() => {
                setUploading(true);
                setTimeout(() => {
                  setUploading(false);
                  setUploadModalOpen(false);
                  alert('Meeting uploaded and processed successfully!');
                }, 1200);
              }}
              className="p-8 rounded-xl border-2 border-dashed border-[#27272A] hover:border-[#8B5CF6] bg-[#18181b] text-center cursor-pointer transition-colors space-y-2"
            >
              <Upload className="w-8 h-8 text-[#8B5CF6] mx-auto" />
              <div className="text-xs font-bold text-white">
                {uploading ? 'Processing audio with Whisper HD...' : 'Click to select audio file'}
              </div>
            </div>

            <button
              onClick={() => setUploadModalOpen(false)}
              className="w-full py-2 rounded-xl bg-[#18181b] hover:bg-[#27272A] text-xs font-bold text-slate-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
