export interface TaskItem {
  id: string;
  title: string;
  assignee: {
    name: string;
    avatar: string;
    role: string;
  };
  dueDate: string;
  completed: boolean;
  timestamp: string;
  priority: 'low' | 'medium' | 'high';
}

export interface DecisionItem {
  id: string;
  topic: string;
  outcome: string;
  timestamp: string;
}

export interface TranscriptLine {
  id: string;
  speaker: string;
  avatar: string;
  time: string;
  text: string;
  highlight?: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  duration: string;
  participants: { name: string; avatar: string; role: string }[];
  summary: {
    overview: string;
    keyTakeaways: string[];
    nextSteps: string[];
  };
  tasks: TaskItem[];
  decisions: DecisionItem[];
  transcript: TranscriptLine[];
  sampleQuestions: { question: string; answer: string; timestamp?: string }[];
}

export interface TechStackItem {
  name: string;
  role: string;
  iconName: string;
  color: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
  colSpan?: string;
}
