
export enum Phase {
  Connect = 'Connect',
  Empower = 'Empower',
  Impact = 'Impact',
}

export interface QuizQuestion {
  text: string;
  phase: Phase;
}

export interface PhaseDataItem {
    title: string;
    items: string[];
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface PhaseData {
  description: string;
  duration: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color: string;
  accentColor: string;
  details: {
    challenges: PhaseDataItem;
    focusAreas: PhaseDataItem;
    keyActions: PhaseDataItem;
    strategicInsights: PhaseDataItem;
    goals: PhaseDataItem;
    deliverables: PhaseDataItem;
    outcomes: PhaseDataItem;
  };
}

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}
