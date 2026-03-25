export interface ReminderItem {
  id: string;
  type: "urgent" | "info";
  message: string;
  detail: string;
  href: string;
}

export interface AIMessageSegment {
  type: "text" | "highlight" | "bullets";
  text?: string;
  items?: string[];
}

export interface QuickAction {
  id: string;
  emoji: string;
  label: string;
}

export interface CoachData {
  studentName: string;
  introMessage: string;
  todayGuide: {
    eyebrow: string;
    message: string;
    highlight: string;
    contextNote: string;
  };
  reminders: ReminderItem[];
  aiMessage: {
    segments: AIMessageSegment[];
    timestamp: string;
  };
  studentReply: {
    text: string;
    timestamp: string;
  };
  quickActions: QuickAction[];
}

export const coachData: CoachData = {
  studentName: "김학생",
  introMessage: "김학생, 오늘 학습 흐름을\nAI 코치가 먼저 정리해드릴게요.",
  todayGuide: {
    eyebrow: "TODAY'S GUIDE",
    message: "지금은 수학 오답 정리를 먼저 하고, 그다음 영어 숙제를 마무리하는 흐름이 좋아요.",
    highlight: "수학 오답 정리",
    contextNote: "최근 오답 패턴과 제출 마감 일정을 함께 반영했어요.",
  },
  reminders: [
    {
      id: "r1",
      type: "urgent",
      message: "영어 숙제가 아직 제출되지 않았어요",
      detail: "마감까지 3시간 남았어요",
      href: "/assignments/hw-2025-eng-038/submit",
    },
    {
      id: "r2",
      type: "info",
      message: "어제 미완료 과제 2개가 남아 있어요",
      detail: "오늘 계획에 자연스럽게 이어서 넣어둘게요",
      href: "/assignments",
    },
  ],
  aiMessage: {
    segments: [
      { type: "text", text: "김학생이 최근 자주 틀린 문항을 다시 살펴봤어요." },
      { type: "highlight", text: "계산 실수와 개념 혼동이 같이 나타나고 있어요." },
      { type: "text", text: "오늘은 아래 순서로 풀면 훨씬 안정적으로 따라갈 수 있어요." },
      {
        type: "bullets",
        items: [
          "수학 오답노트 15분 빠르게 복습하기",
          "유형이 비슷한 문제 5개만 다시 풀기",
          "영어 숙제 제출 전에 핵심 표현만 체크하기",
        ],
      },
      { type: "text", text: "원하면 바로 오늘 할 일 순서도 다시 짜드릴게요." },
    ],
    timestamp: "AI 코치 · 방금 전",
  },
  studentReply: {
    text: "좋아요. 수학부터 바로 시작할게요.",
    timestamp: "나 · 1분 전",
  },
  quickActions: [
    { id: "q1", emoji: "오늘", label: "오늘 뭐부터 해?" },
    { id: "q2", emoji: "정리", label: "계획 다시 정리해줘" },
    { id: "q3", emoji: "오답", label: "오답 위주로 묶어줘" },
    { id: "q4", emoji: "리포트", label: "약한 단원 다시 보여줘" },
    { id: "q5", emoji: "시간", label: "공부 시간 다시 배분해줘" },
  ],
};
