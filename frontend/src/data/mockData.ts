import { Meeting, TechStackItem, FeatureCard } from '../types';

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'sprint-planning',
    title: 'Weekly Sprint Planning',
    date: 'Today, 10:00 AM',
    duration: '45 mins',
    participants: [
      { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', role: 'Lead Architect' },
      { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', role: 'Product Manager' },
      { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', role: 'Frontend Eng' },
      { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', role: 'DevOps Lead' },
    ],
    summary: {
      overview: 'The team aligned on the Q3 Auth Refactor sprint goals, API rate-limiting updates, and micro-frontend transition timeline. Sarah will lead OAuth token security, while Alex finalizes customer migration specs.',
      keyTakeaways: [
        'Auth service migration shifted to modern OAuth 2.1 PKCE standards to mitigate legacy session vulnerabilities.',
        'Redis caching cluster will be upgraded to support sub-5ms transcript index lookups.',
        'Weekly release candidate scheduled for Thursday evening with fallback rollback automation.'
      ],
      nextSteps: [
        'Sarah to complete OAuth 2.1 migration blueprint by Friday 5 PM.',
        'Elena to implement responsive Meeting Memory canvas components.',
        'Marcus to provision isolated staging Redis instance on GCP.'
      ]
    },
    tasks: [
      {
        id: 't-1',
        title: 'Complete OAuth 2.1 authentication flow implementation',
        assignee: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', role: 'Lead Architect' },
        dueDate: 'This Friday',
        completed: false,
        timestamp: '18:24',
        priority: 'high'
      },
      {
        id: 't-2',
        title: 'Configure Redis cluster rate-limiting for transcript search API',
        assignee: { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', role: 'DevOps Lead' },
        dueDate: 'Next Monday',
        completed: true,
        timestamp: '24:10',
        priority: 'medium'
      },
      {
        id: 't-3',
        title: 'Design high-density responsive transcript viewer components',
        assignee: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', role: 'Frontend Eng' },
        dueDate: 'Thursday',
        completed: false,
        timestamp: '31:05',
        priority: 'medium'
      },
      {
        id: 't-4',
        title: 'Update customer migration documentation & API fallback guide',
        assignee: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', role: 'Product Manager' },
        dueDate: 'Next Wednesday',
        completed: false,
        timestamp: '40:15',
        priority: 'low'
      }
    ],
    decisions: [
      {
        id: 'd-1',
        topic: 'Authentication Standard',
        outcome: 'Migrate legacy JWT refresh flow to OAuth 2.1 PKCE with secure HttpOnly cookies.',
        timestamp: '18:10'
      },
      {
        id: 'd-2',
        topic: 'Transcript Search Database',
        outcome: 'Use PostgreSQL pgvector with hybrid BM25 full-text indexing for instant semantic querying.',
        timestamp: '28:45'
      },
      {
        id: 'd-3',
        topic: 'Deployment Cadence',
        outcome: 'Adopt bi-weekly zero-downtime blue-green deployments via Docker containers.',
        timestamp: '39:00'
      }
    ],
    transcript: [
      { id: 'tr-1', speaker: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', time: '00:15', text: 'Good morning everyone! Let’s jump straight into the sprint scope for authentication and transcript index performance.' },
      { id: 'tr-2', speaker: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', time: '03:40', text: 'I completed the audit of our auth service. We should deprecate the custom JWT refresh tokens in favor of OAuth 2.1 standard PKCE.' },
      { id: 'tr-3', speaker: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', time: '12:05', text: 'That sounds solid. On the database side, Redis will handle our token blacklist and rate-limiting seamlessly.' },
      { id: 'tr-4', speaker: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', time: '18:24', text: 'Great. Sarah, can you own the entire authentication refactor and deliver the specification by Friday?', highlight: true },
      { id: 'tr-5', speaker: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', time: '18:40', text: 'Yes, I will take responsibility for authentication. Target completion date is Friday at 5 PM.', highlight: true },
      { id: 'tr-6', speaker: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', time: '31:00', text: 'I am building the interactive transcript view with instant speaker search and animated action item pills.' }
    ],
    sampleQuestions: [
      {
        question: 'Who is responsible for authentication?',
        answer: 'Sarah Chen is responsible for the authentication refactor. The deadline is this Friday at 5:00 PM.',
        timestamp: '18:24'
      },
      {
        question: 'What database decision was made for transcript search?',
        answer: 'The team decided to use PostgreSQL pgvector combined with hybrid BM25 search for sub-10ms semantic queries.',
        timestamp: '28:45'
      },
      {
        question: 'What are the key action items for Alex?',
        answer: 'Alex Rivera will update the customer migration documentation and API fallback guide by next Wednesday.',
        timestamp: '40:15'
      }
    ]
  },
  {
    id: 'product-review',
    title: 'Product Strategy & Roadmap Review',
    date: 'Yesterday, 2:30 PM',
    duration: '30 mins',
    participants: [
      { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', role: 'Product Manager' },
      { name: 'Jessica Taylor', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', role: 'Head of Design' },
      { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', role: 'VP Engineering' },
    ],
    summary: {
      overview: 'Reviewed enterprise customer feedback for MeetPilot AI dashboard. Consensus reached to streamline meeting card metrics, add instant PDF export, and introduce dark/light mode workspace toggles.',
      keyTakeaways: [
        '92% of users requested one-click action item export to Linear and Jira.',
        'Design team finalized the dark glassmorphic UI system inspired by Linear and Vercel.',
        'Enterprise tier launch set for Q4 with dedicated SOC2 compliance.'
      ],
      nextSteps: [
        'Jessica to deliver dark UI component library by Friday.',
        'David to validate Jira & Linear OAuth webhook endpoints.'
      ]
    },
    tasks: [
      {
        id: 't-5',
        title: 'Export design system tokens for dark luxury theme',
        assignee: { name: 'Jessica Taylor', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', role: 'Head of Design' },
        dueDate: 'Friday',
        completed: true,
        timestamp: '14:20',
        priority: 'high'
      },
      {
        id: 't-6',
        title: 'Build Linear and Jira issue creation integration webhooks',
        assignee: { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', role: 'VP Engineering' },
        dueDate: 'Next Tuesday',
        completed: false,
        timestamp: '22:10',
        priority: 'high'
      }
    ],
    decisions: [
      {
        id: 'd-4',
        topic: 'Integrations Focus',
        outcome: 'Prioritize Linear and Notion exports before Slack digest integrations.',
        timestamp: '11:15'
      }
    ],
    transcript: [
      { id: 'tr-7', speaker: 'Jessica Taylor', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', time: '02:10', text: 'Our core design philosophy is total clarity: minimal noise, high visual contrast, and lightning fast navigation.' },
      { id: 'tr-8', speaker: 'David Kim', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', time: '14:00', text: 'We will support seamless background transcription so users never wait for processing.' }
    ],
    sampleQuestions: [
      {
        question: 'Which integrations will be prioritized first?',
        answer: 'Linear and Notion exports will be prioritized first based on 92% enterprise user demand.',
        timestamp: '11:15'
      }
    ]
  },
  {
    id: 'hiring-sync',
    title: 'Hiring & Engineering Sync',
    date: 'Jul 24, 11:00 AM',
    duration: '25 mins',
    participants: [
      { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', role: 'Lead Architect' },
      { name: 'Michael Chang', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150', role: 'Talent Partner' },
    ],
    summary: {
      overview: 'Evaluated candidate pipeline for Senior AI Audio Engineer and Full-Stack Frontend Architect. Approved offer package for Senior Audio Engineer candidate.',
      keyTakeaways: [
        'Selected candidate brings 5 years experience in WebRTC audio processing & Whisper AI quantization.',
        'Target start date is September 1st.'
      ],
      nextSteps: [
        'Michael to extend offer letter by end of day.'
      ]
    },
    tasks: [
      {
        id: 't-7',
        title: 'Draft and send official offer letter to Senior Audio Engineer',
        assignee: { name: 'Michael Chang', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150', role: 'Talent Partner' },
        dueDate: 'Today, 5 PM',
        completed: true,
        timestamp: '18:00',
        priority: 'high'
      }
    ],
    decisions: [
      {
        id: 'd-5',
        topic: 'Audio Engineering Hire',
        outcome: 'Offer approved for candidate with WebRTC and Whisper streaming expertise.',
        timestamp: '15:30'
      }
    ],
    transcript: [
      { id: 'tr-9', speaker: 'Michael Chang', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150', time: '05:20', text: 'The candidate’s technical trial on real-time streaming audio diarization scored 98%.' }
    ],
    sampleQuestions: [
      {
        question: 'What is the target start date for the new engineer?',
        answer: 'Target start date is September 1st.',
        timestamp: '20:10'
      }
    ]
  }
];

export const TECH_STACK: TechStackItem[] = [
  { name: 'OpenAI', role: 'Whisper & GPT-4o Intelligence', iconName: 'Sparkles', color: 'text-emerald-400' },
  { name: 'FastAPI', role: 'Async Audio Streaming Backend', iconName: 'Zap', color: 'text-teal-400' },
  { name: 'Next.js', role: 'App Router & Edge Rendering', iconName: 'Globe', color: 'text-white' },
  { name: 'PostgreSQL', role: 'pgvector Semantic Indexing', iconName: 'Database', color: 'text-sky-400' },
  { name: 'Redis', role: 'Sub-5ms Cache & WebSockets', iconName: 'Cpu', color: 'text-red-400' },
  { name: 'Docker', role: 'Isolated Container Workspaces', iconName: 'Box', color: 'text-blue-400' }
];

export const BENTO_FEATURES: FeatureCard[] = [
  {
    id: 'speaker-rec',
    title: 'Speaker Recognition',
    description: 'Multi-speaker audio diarization tags every voice accurately with custom avatar badges and speech timestamps.',
    icon: 'Users',
    badge: 'Precision Diarization',
    colSpan: 'col-span-1 md:col-span-2'
  },
  {
    id: 'semantic-search',
    title: 'Semantic Search',
    description: 'Find exact moments, key decisions, or technical discussions across thousands of hours of historical recordings in under 100ms.',
    icon: 'Search',
    badge: 'Vector Search',
    colSpan: 'col-span-1'
  },
  {
    id: 'timeline',
    title: 'Meeting Timeline',
    description: 'Auto-generated visual chapter markers let you jump straight to high-value discussion topics without rewatching.',
    icon: 'Clock',
    colSpan: 'col-span-1'
  },
  {
    id: 'task-detect',
    title: 'Task Detection',
    description: 'Extracts action items, automatically parses assignees, sets realistic deadlines, and syncs directly to Linear and Jira.',
    icon: 'CheckSquare',
    badge: 'Auto Sync',
    colSpan: 'col-span-1 md:col-span-2'
  },
  {
    id: 'decision-track',
    title: 'Decision Tracking',
    description: 'Never re-argue past choices. Every core consensus is indexed with timestamped context and attendee agreement.',
    icon: 'GitCommit',
    colSpan: 'col-span-1'
  },
  {
    id: 'export-pdf',
    title: 'Export PDF & Markdown',
    description: 'Generate polished executive summaries and clean Markdown docs for Notion, Confluence, or email with one click.',
    icon: 'FileText',
    colSpan: 'col-span-1'
  },
  {
    id: 'workspace',
    title: 'Multi-Team Workspaces',
    description: 'Granular permissions, project-based tag folders, and encrypted enterprise access control built for security.',
    icon: 'ShieldCheck',
    colSpan: 'col-span-1'
  }
];
