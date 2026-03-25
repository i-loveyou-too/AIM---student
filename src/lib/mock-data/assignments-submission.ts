import type { Assignment, OCRImage, Question } from "@/types/assignments";

export const mockAssignment: Assignment = {
  id: "hw-2025-math-042",
  title: "수학 교과서 p.82~88 연습문제",
  subject: "수학",
  unit: "조건부확률",
  teacher: "김교사",
  teacherMessage:
    "조건부확률 공식을 먼저 정리하고 풀어보세요. 풀이 과정도 같이 적어주면 확인하기 좋아요.",
  dueDate: "2026-03-28",
  dDay: 3,
  totalQuestions: 12,
  submitted: false,
};

export const mockOCRImages: OCRImage[] = [
  { id: "img-1", name: "수학_p82_83.jpg", size: "1.2 MB", status: "done" },
  { id: "img-2", name: "수학_p84_85.jpg", size: "0.9 MB", status: "done" },
];

export const mockDirectCheckQuestions: Question[] = [
  { id: "q1", number: 1, type: "objective" },
  { id: "q2", number: 2, type: "objective" },
  { id: "q3", number: 3, type: "objective" },
  { id: "q4", number: 4, type: "objective" },
  { id: "q5", number: 5, type: "objective" },
  { id: "q6", number: 6, type: "objective" },
  { id: "q7", number: 7, type: "objective" },
  { id: "q8", number: 8, type: "objective" },
  { id: "q9", number: 9, type: "objective" },
  { id: "q10", number: 10, type: "objective" },
  { id: "q11", number: 11, type: "subjective" },
  { id: "q12", number: 12, type: "subjective" },
];
