
import { Phase, QuizQuestion, PhaseData } from './types';
import { SproutIcon, BoltIcon, GlobeIcon, TargetIcon, LightbulbIcon, CheckCircleIcon, TrendingUpIcon, DocumentTextIcon, PresentationChartLineIcon, UsersIcon } from './components/icons/Icons';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    text: "Do your ideal customers immediately understand what you do and why it matters?",
    phase: Phase.Connect,
  },
  {
    text: "Is your brand messaging inconsistent across your website, socials, and outreach?",
    phase: Phase.Connect,
  },
  {
    text: "Are you struggling to attract the right audience — people who resonate with your mission?",
    phase: Phase.Connect,
  },
  {
    text: "Can your team confidently express your brand voice without your direct involvement?",
    phase: Phase.Empower,
  },
  {
    text: "Do you lack documented workflows for content, campaigns, and reporting?",
    phase: Phase.Empower,
  },
  {
    text: "Are your campaigns often launching late or misaligned with your core messages?",
    phase: Phase.Empower,
  },
  {
    text: "Are you consistently showing up as a thought leader in your space?",
    phase: Phase.Impact,
  },
  {
    text: "Is your story being told beyond your channels through press, partners, or community?",
    phase: Phase.Impact,
  },
  {
    text: "Are you attracting collaboration, speaking invites, or media mentions?",
    phase: Phase.Impact,
  },
];


export const PHASE_DATA: Record<Phase, PhaseData> = {
  [Phase.Connect]: {
    description: "Align your brand's message and mission with the people who genuinely care.",
    duration: "2-3 weeks",
    icon: SproutIcon,
    color: "text-emerald-600",
    accentColor: "bg-emerald-100",
    details: {
      challenges: {
          title: "Challenges",
          icon: TargetIcon,
          items: ["Low website traffic", "Confused positioning", "Vague brand voice"]
      },
      focusAreas: {
          title: "Focus Areas",
          icon: LightbulbIcon,
          items: ["Audience research", "Messaging clarity", "Purpose alignment"]
      },
      keyActions: {
          title: "Key Actions",
          icon: CheckCircleIcon,
          items: ["Persona development", "Audit existing touchpoints", "SEO research", "Communication guidelines"]
      },
      strategicInsights: {
          title: "Strategic Insights",
          icon: PresentationChartLineIcon,
          items: ["Mission-aligned SEO", "Reframe Founder story", "Refine existing touchpoints"]
      },
      outcomes: {
          title: "Outcomes & Performance",
          icon: TrendingUpIcon,
          items: ["Clear value proposition", "Improved visibility", "Clarified brand identity", "Website Engagement"]
      },
      goals: {
          title: "Goals",
          icon: UsersIcon,
          items: ["E-E-A-T credibility", "Visibility on organic search", "Aligned audience"]
      },
      deliverables: {
          title: "Deliverables",
          icon: DocumentTextIcon,
          items: ["Ideal customer personas", "Brand story structure", "Audience segmentation", "Audit analysis"]
      }
    },
  },
  [Phase.Empower]: {
    description: "Strengthen the brand's message and build trust by creating community.",
    duration: "4-6 weeks",
    icon: BoltIcon,
    color: "text-amber-600",
    accentColor: "bg-amber-100",
    details: {
      challenges: {
          title: "Challenges",
          icon: TargetIcon,
          items: ["Founders creating all content", "Reactive marketing execution", "No internal system"]
      },
      focusAreas: {
          title: "Focus Areas",
          icon: LightbulbIcon,
          items: ["Strategic storytelling", "Thought leadership", "Systematic Infrastructure"]
      },
      keyActions: {
          title: "Key Actions",
          icon: CheckCircleIcon,
          items: ["Authority-building content", "CRM setup", "Email nurture journeys", "Editorial calendar"]
      },
      strategicInsights: {
          title: "Strategic Insights",
          icon: PresentationChartLineIcon,
          items: ["Creation of a brand architecture", "Build a workflow for analytics and reporting"]
      },
      outcomes: {
          title: "Outcomes & Performance",
          icon: TrendingUpIcon,
          items: ["Strong brand presence", "Established audience connection", "Scalable communication", "Content Engagement"]
      },
      goals: {
          title: "Goals",
          icon: UsersIcon,
          items: ["Convert visitors", "Build a warm audience", "Nurture relationships"]
      },
      deliverables: {
          title: "Deliverables",
          icon: DocumentTextIcon,
          items: ["Content strategy guide", "Streamlined content production workflow", "Playbooks, email series"]
      }
    },
  },
  [Phase.Impact]: {
    description: "Scale the brand's presence sustainably and expand the reach to create a deeper impact.",
    duration: "6-10 weeks",
    icon: GlobeIcon,
    color: "text-sky-600",
    accentColor: "bg-sky-100",
    details: {
      challenges: {
          title: "Challenges",
          icon: TargetIcon,
          items: ["Misaligned partnerships", "Scaling too fast without feedback", "Plateau engagement"]
      },
      focusAreas: {
          title: "Focus Areas",
          icon: LightbulbIcon,
          items: ["Partnership", "Team training", "Funnel optimization"]
      },
      keyActions: {
          title: "Key Actions",
          icon: CheckCircleIcon,
          items: ["Measurement dashboards", "Impact storytelling", "Feedback systems", "Launch playbooks"]
      },
      strategicInsights: {
          title: "Strategic Insights",
          icon: PresentationChartLineIcon,
          items: ["Analyze community engagement and impact", "Founder-led content", "Expand media partnerships"]
      },
      outcomes: {
          title: "Outcomes & Performance",
          icon: TrendingUpIcon,
          items: ["Clear measurable growth", "Brand visibility", "Brand advocates", "Revenue uplift"]
      },
      goals: {
          title: "Goals",
          icon: UsersIcon,
          items: ["Retain momentum", "Expand market reach", "Strengthen brand equity"]
      },
      deliverables: {
          title: "Deliverables",
          icon: DocumentTextIcon,
          items: ["Analytical dashboard", "Brand operations guide", "Partnership playbooks", "Founder-Led strategy"]
      }
    },
  },
};
