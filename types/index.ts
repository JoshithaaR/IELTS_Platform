export type BandScore = '1.0' | '1.5' | '2.0' | '2.5' | '3.0' | '3.5' | '4.0' | '4.5' | '5.0' | '5.5' | '6.0' | '6.5' | '7.0' | '7.5' | '8.0' | '8.5' | '9.0';

export interface ExaminerData {
  bandScore: string;
  fluency: string; // Or Task Achievement for writing
  grammar: string;
  vocabulary: string;
  followUpQuestion?: string; // Speaking only
  coherence?: string; // Writing only
}

export interface FeedbackData {
  mistakes: string[];
  weaknesses: string[];
  improvedAnswer: string;
  bandBlockers: string;
}

export interface PlannerData {
  priorityWeaknesses: string[];
  sevenDayPlan: string[];
  practiceTasks: string[];
}

export interface EvaluationResult {
  examiner: ExaminerData;
  feedback: FeedbackData;
  planner: PlannerData;
}

export interface ObjectiveEvaluation {
  score: string;
  totalCorrect: number;
  totalQuestions: number;
  tutorAnalysis: {
    mistakeAnalysis: { questionId: string; explanation: string }[];
    studyAdvice: string[];
  };
}

export interface HistoryItem {
  id: string;
  type: 'speaking' | 'writing' | 'reading' | 'listening';
  date: string;
  input: string;
  score: string;
  evaluation?: EvaluationResult; 
  objectiveEvaluation?: ObjectiveEvaluation;
}

export interface DashboardStats {
  targetBand: string;
  estimatedBand: string;
  weakestSkill: string;
  history: HistoryItem[];
}
