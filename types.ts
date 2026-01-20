
export interface PestelSection {
  title: string;
  category: 'Political' | 'Economic' | 'Social' | 'Technological' | 'Environmental' | 'Legal';
  content: string;
  impactScore: number; // 1-10
  keyTrends: string[];
}

export interface AnalysisResult {
  segment: string;
  summary: string;
  sections: PestelSection[];
  sources: Array<{ title: string; uri: string }>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
