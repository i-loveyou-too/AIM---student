// Types for assignment submission and feedback flows

export type SubmissionMethod = "ocr" | "direct";
export type AnswerStatus = "풀었어요" | "헷갈렸어요" | "못 풀었어요";
export type ConfidenceLevel = "자신 있어요" | "반반이에요" | "어려웠어요";

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  unit: string;
  teacher: string;
  teacherMessage?: string;
  dueDate: string;
  dDay: number; // positive = days left, 0 = today, negative = overdue
  totalQuestions: number;
  submitted: boolean;
}

export interface OCRImage {
  id: string;
  name: string;
  size: string;
  status: "uploading" | "processing" | "done" | "error";
}

export interface ObjectiveQuestion {
  id: string;
  number: number;
  type: "objective";
  selectedAnswer?: number; // 1–5
}

export interface SubjectiveQuestion {
  id: string;
  number: number;
  type: "subjective";
  status?: AnswerStatus;
  memo?: string;
}

export type Question = ObjectiveQuestion | SubjectiveQuestion;

// Feedback types
export interface WeakTopic {
  subject: string;
  unit: string;
  level: "low" | "medium" | "high";
  description: string;
}

export interface QuestionResult {
  number: number;
  type: "objective" | "subjective";
  isCorrect: boolean | "unclear";
  selectedAnswer?: string;
  correctAnswer?: string;
  hint?: string;
  topic: string;
}

export interface AIFeedback {
  overall: string;
  mistakePattern: string;
  likelyCause: string;
  focusRecommendation: string;
}

export interface NextActions {
  retryQuestions: number[];
  reviewUnits: string[];
  estimatedTime: string;
  todayAction: string;
  tomorrowAction: string;
}

export interface AssignmentFeedback {
  assignmentId: string;
  assignmentTitle: string;
  submittedAt: string;
  gradingStatus: "완료" | "처리중";
  score: number;
  totalScore: number;
  accuracy: number; // 0–100
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  weakTopics: WeakTopic[];
  questionResults: QuestionResult[];
  aiFeedback: AIFeedback;
  nextActions: NextActions;
}
