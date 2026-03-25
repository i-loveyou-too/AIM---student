export interface CurriculumExam {
  name: string;
  dDay: number;
  targetScore: number;
  progressPercent: number;
  isUrgent: boolean;
}

export interface SubjectProgress {
  subject: string;
  academy: string;
  currentUnit: string;
  currentRange?: string;
  percent: number;
}

export interface RoadmapTask {
  id: string;
  title: string;
  detail?: string;
}

export type RoadmapStageStatus = "current" | "upcoming" | "final";

export interface RoadmapStage {
  id: string;
  status: RoadmapStageStatus;
  weekLabel: string;
  weekGoal: string;
  todayLabel?: string;
  tasks?: RoadmapTask[];
}

export interface CurriculumData {
  exam: CurriculumExam;
  aiBriefing: string;
  carryoverMessage: string;
  subjectProgress: SubjectProgress[];
  roadmapStages: RoadmapStage[];
}

export const curriculumData: CurriculumData = {
  exam: {
    name: "2학기 기말고사",
    dDay: 14,
    targetScore: 95,
    progressPercent: 65,
    isUrgent: true,
  },
  aiBriefing:
    "시험까지 2주 남아 복습 비중을 조금 더 높였어요. 어제 미완료 과제는 이번 주 목요일 계획으로 옮겨두었습니다.",
  carryoverMessage: "어제 끝내지 못한 2개 과제를 금요일 계획으로 자동 이동했어요.",
  subjectProgress: [
    { subject: "수학", academy: "ㅇㅇ학원", currentUnit: "조건부확률", currentRange: "교과서 p.82~102", percent: 45 },
    { subject: "영어", academy: "△△학원", currentUnit: "비문학 독해", currentRange: "수능완성 p.44~60", percent: 38 },
    { subject: "국어", academy: "□□학원", currentUnit: "현대소설 독해", currentRange: "문학 개념편 3단원", percent: 52 },
    { subject: "과학", academy: "ㅇㅇ학원", currentUnit: "화학 반응과 에너지", currentRange: "개념편 4단원", percent: 61 },
    { subject: "한국사", academy: "△△학원", currentUnit: "근현대사", currentRange: "개항기~일제강점기", percent: 30 },
  ],
  roadmapStages: [
    {
      id: "week-1",
      status: "current",
      weekLabel: "이번 주 (1주차)",
      weekGoal: "개념 회복 및 유형 정리",
      todayLabel: "오늘 (3/25)",
      tasks: [
        { id: "t1", title: "미적분 함수 극한 복습", detail: "p.142~168" },
        { id: "t2", title: "영단어 100개 암기", detail: "Day 24~25" },
      ],
    },
    {
      id: "week-2",
      status: "upcoming",
      weekLabel: "다음 주 (2주차)",
      weekGoal: "고난도 기출 및 오답 집중",
    },
    {
      id: "week-3",
      status: "final",
      weekLabel: "시험 직전 (3주차)",
      weekGoal: "실전 모의고사 및 최종 점검",
    },
  ],
};
