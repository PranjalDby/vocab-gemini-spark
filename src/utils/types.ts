
export interface Word {
  word: string;
  definition: string;
  example: string;
  synonyms: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface WritingAssessment {
  score: number;
  feedback: string;
  strengths: string[];
  areasToImprove: string[];
  suggestions: string[];
}

export interface GeminiServiceConfig {
  apiKey: string;
}
