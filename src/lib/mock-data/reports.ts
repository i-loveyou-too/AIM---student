export interface WeeklySummary {
  achievementPercent: number;
  completedAssignments: number;
  totalAssignments: number;
  totalStudyTime: string;
  streakDays: number;
}

export interface TrendWeek {
  label: string;
  value: number;
}

export interface SubjectAnalysis {
  subject: string;
  icon: string;
  achievementPercent: number;
  trend: "rising" | "stable" | "falling";
}

export interface WeakTopic {
  title: string;
  tag: string;
  description: string;
}

export interface WeakHighlight {
  concept: string;
  description: string;
  secondaryTopics: WeakTopic[];
}

export interface AIPattern {
  text: string;
  emphasis?: string;
}

export interface NextStep {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ReportData {
  weekly: WeeklySummary;
  trend: TrendWeek[];
  subjects: SubjectAnalysis[];
  weakHighlight: WeakHighlight;
  aiPatterns: AIPattern[];
  nextStep: NextStep;
}

export const reportData: ReportData = {
  weekly: {
    achievementPercent: 85,
    completedAssignments: 12,
    totalAssignments: 15,
    totalStudyTime: "24h 30m",
    streakDays: 7,
  },

  trend: [
    { label: "4주전", value: 58 },
    { label: "3주전", value: 65 },
    { label: "2주전", value: 70 },
    { label: "지난주", value: 78 },
    { label: "이번주", value: 85 },
  ],

  subjects: [
    { subject: "수학", icon: "Σ", achievementPercent: 92, trend: "rising" },
    { subject: "영어", icon: "文", achievementPercent: 88, trend: "stable" },
    { subject: "국어", icon: "글", achievementPercent: 75, trend: "rising" },
    { subject: "과학", icon: "⚗", achievementPercent: 61, trend: "falling" },
  ],

  weakHighlight: {
    concept: "함수의 극한",
    description:
      "연속성 개념과의 연결이 부족합니다. 그래프의 좌우 극한을 시각적으로 이해하는 훈련이 필요해요.",
    secondaryTopics: [
      {
        title: "조건부확률",
        tag: "AI 추천",
        description:
          "문제 해결 시간이 평균보다 40% 길어요. 기본 공식 복습이 필요합니다.",
      },
      {
        title: "비문학 논리",
        tag: "AI 추천",
        description:
          "빈칸관계 파악에 집중이 필요합니다. 핵심 문장 찾기에 집중하세요.",
      },
    ],
  },

  aiPatterns: [
    { text: "저녁 8시-10시 사이에 학습 집중도가 가장 높습니다." },
    {
      text: "수학 오답 정리 시간이 평균보다 부족합니다. 복습 시간을 늘려보세요.",
      emphasis: "warning",
    },
  ],

  nextStep: {
    eyebrow: "NEXT STEP",
    title: "수학 취약 단원 복습하기",
    description:
      "오늘 분석된 '함수의 극한'을 포함한 3개 단원의 맞춤형 보충 학습이 준비되었습니다.",
    ctaLabel: "오늘의 플랜 업데이트 →",
    ctaHref: "/planner",
  },
};
