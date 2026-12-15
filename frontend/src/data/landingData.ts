import { TechStackItem } from '../types';

export interface UseCaseCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  outcome: string;
}

export interface IntegrationHighlight {
  name: string;
  role: string;
  badge: string;
}

export const USE_CASES: UseCaseCard[] = [
  {
    id: 'standups',
    tag: 'Small Startups',
    title: 'Weekly Standups & Sprint Syncs',
    description:
      'Turn 30-minute sprint calls into assigned Kanban tasks, logged architecture decisions, and an async recap for remote teammates.',
    outcome: 'Auto-populates Todo / Doing / Done',
  },
  {
    id: 'interviews',
    tag: 'Founders & PMs',
    title: 'Founder User Interviews',
    description:
      'Ask AI "Why did users churn on onboarding?" across past calls and jump straight to the exact timestamped quote.',
    outcome: 'Timestamp-cited RAG answers',
  },
  {
    id: 'clubs',
    tag: 'Clubs & Capstone Teams',
    title: 'Club & Capstone Project Syncs',
    description:
      'Stop answering "what did we decide last Sunday?" Share one read-only summary link or push digests straight into your Discord server.',
    outcome: '1-click invite links + Discord digests',
  },
];

export const LIVE_INTEGRATIONS: IntegrationHighlight[] = [
  {
    name: 'Zoom Cloud Auto-Import',
    role: 'Connect OAuth once and import recordings automatically via webhook or picker.',
    badge: 'Live Webhook',
  },
  {
    name: 'Discord #standup Digest Bot',
    role: 'Posts overview, consensus decisions, and top action items right when processing finishes.',
    badge: 'Zero Friction',
  },
  {
    name: 'Google Calendar Sync',
    role: 'Keep workspace meeting context aligned with your team schedule.',
    badge: 'OAuth 2.0',
  },
];

// Kept for backwards compatibility if referenced by auxiliary components
export const TECH_STACK: TechStackItem[] = [
  { name: 'Weekly Standups', role: 'Auto-extracted Kanban tasks', iconName: 'Zap', color: 'text-emerald-400' },
  { name: 'User Interviews', role: 'Timestamp-cited AI answers', iconName: 'Sparkles', color: 'text-teal-400' },
  { name: 'Club Syncs', role: 'Shareable decision logs', iconName: 'Globe', color: 'text-white' },
  { name: 'Zoom Import', role: 'Cloud recording sync', iconName: 'Database', color: 'text-sky-400' },
  { name: 'Discord Bot', role: 'Instant #standup digests', iconName: 'Cpu', color: 'text-indigo-400' },
  { name: 'Google Calendar', role: 'Workspace schedule sync', iconName: 'Box', color: 'text-blue-400' },
];
