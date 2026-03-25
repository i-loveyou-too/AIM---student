import type { AssignmentFeedback } from "@/types/assignments";

export const mockAssignmentFeedback: AssignmentFeedback = {
  assignmentId: "hw-2025-math-042",
  assignmentTitle: "수학 교과서 p.82~88 연습문제",
  submittedAt: "2026. 3. 25  오후 3:42",
  gradingStatus: "완료",
  score: 75,
  totalScore: 100,
  accuracy: 75,
  totalQuestions: 12,
  correctCount: 9,
  incorrectCount: 3,

  weakTopics: [
    {
      subject: "수학",
      unit: "조건부확률",
      level: "high",
      description: "P(A|B)와 P(B|A) 개념 혼동 — 3문항 연속 오답 패턴 발생",
    },
    {
      subject: "수학",
      unit: "확률의 곱셈 정리",
      level: "medium",
      description: "개념은 이해하고 있지만 적용 단계에서 계산 실수 발생",
    },
  ],

  questionResults: [
    { number: 1,  type: "objective", isCorrect: true,  topic: "조건부확률 기초" },
    { number: 2,  type: "objective", isCorrect: true,  topic: "표본공간 정의" },
    {
      number: 3,
      type: "objective",
      isCorrect: false,
      selectedAnswer: "③",
      correctAnswer: "⑤",
      hint: "P(A∩B)를 P(A)×P(B|A)로 분해하면 풀려요. 조건의 방향을 다시 확인해보세요.",
      topic: "조건부확률 응용",
    },
    { number: 4,  type: "objective", isCorrect: true,  topic: "여사건 확률" },
    { number: 5,  type: "objective", isCorrect: true,  topic: "경우의 수" },
    {
      number: 6,
      type: "objective",
      isCorrect: false,
      selectedAnswer: "②",
      correctAnswer: "④",
      hint: "'B가 일어났을 때 A의 확률'이라는 조건 방향에 집중해보세요.",
      topic: "조건부확률 응용",
    },
    { number: 7,  type: "objective", isCorrect: true,  topic: "독립사건 판단" },
    { number: 8,  type: "objective", isCorrect: true,  topic: "확률의 덧셈" },
    { number: 9,  type: "objective", isCorrect: true,  topic: "통계적 확률" },
    { number: 10, type: "objective", isCorrect: true,  topic: "수학적 확률" },
    {
      number: 11,
      type: "subjective",
      isCorrect: false,
      hint: "베이즈 정리의 분모 계산을 다시 확인해보세요. 전체 확률 공식을 먼저 정리하면 도움이 돼요.",
      topic: "베이즈 정리 활용",
    },
    { number: 12, type: "subjective", isCorrect: true, topic: "복합 사건 확률" },
  ],

  aiFeedback: {
    overall:
      "계산 속도는 빠르지만 조건 해석 단계에서 실수가 반복되고 있어요. 특히 'B가 주어졌을 때 A의 확률'이라는 조건문을 수식으로 옮기는 과정에서 흔들려요.",
    mistakePattern:
      "3번, 6번, 11번에서 공통적으로 조건부 기호(|)의 방향을 잘못 설정하는 패턴이 보여요. P(A|B)를 P(B|A)로 계산하는 실수가 반복되고 있어요.",
    likelyCause:
      "개념 자체는 이해하고 있지만 문제 문장에서 '조건'을 빠르게 식별하는 훈련이 아직 부족해요. 시간 압박이 있을 때 더 자주 발생할 수 있어요.",
    focusRecommendation:
      "문제를 풀기 전, 조건 문장에 먼저 밑줄을 긋는 습관을 만들어보세요. 이번 주는 정확도 위주로 천천히 3~5문제씩 집중해서 풀어보는 것을 추천해요.",
  },

  nextActions: {
    retryQuestions: [3, 6, 11],
    reviewUnits: [
      "조건부확률 기본 개념 카드 정리",
      "베이즈 정리 예제 2~3개 풀기",
    ],
    estimatedTime: "약 30분",
    todayAction: "틀린 3문제 오답 노트 정리 (풀이 과정 포함)",
    tomorrowAction: "조건부확률 개념 카드 복습 + 유사 문제 2문항",
  },
};
