export interface Idea {
  id: string;
  problem: string;
  solution: string;
  priority: 'High' | 'Medium' | 'Low';
  estimatedImpact: number;
  rootCauses: string[];
  isAnalyzed?: boolean;
  analysis?: DeepAnalysis;
}

export interface DeepAnalysis {
  audit: {
    problems: { title: string; description: string; rootCause: string }[];
    solutions: { title: string; description: string }[];
  };
  modules: { name: string; hours: number; cost: number; priority: string }[];
  roadmap: { phase: string; tasks: string[]; duration: string }[];
  investor: { value: string; roi: string; marketSize: string };
  marketData: { name: string; value: number }[]; // For charts
}

export interface OnboardingData {
  apiKey: string;
  role: string;
  context: string;
  industries: string[];
}

export type TabType = 'audit' | 'modules' | 'roadmap' | 'investor';