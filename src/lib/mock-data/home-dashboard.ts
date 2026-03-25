import type { HomeDashboardContent } from "@/types/student";

export const homeDashboardData: HomeDashboardContent = {
  serviceName: "Aim ON",
  studentName: "김학생",
  greetingTitle: "안녕, 김학생!",
  greetingAccent: "오늘도 함께 목표를\n향해 달려볼까요?",
  todayFocus: {
    eyebrow: "TODAY FOCUS",
    title: "오늘의 학습 집중 포인트",
    topic: "이차함수의 그래프와 계수 결정",
    href: "/planner/today",
  },
  examCountdown: {
    label: "2학기 기말고사",
    dDay: "D-14",
    badge: "긴급",
    progressLabel: "PROGRESS",
    progressValue: 65,
    href: "/exams",
  },
  aiGuide: {
    title: "AI 학습 가이드",
    segments: [
      { text: "김학생, 지난 테스트에서 오답률이 높았던 " },
      { text: "삼각함수 파트", highlight: true },
      { text: "를 15분만 더 복습해볼까요?" },
    ],
    href: "/reports",
  },
  todayPlans: [
    {
      id: "plan-1",
      title: "수학 교과서 p.82~88 문제 풀기",
      meta: "수학 · 문제풀기 · 12문항",
      completed: false,
      href: "/assignments",
      actionLabel: "제출하기",
      actionHref: "/assignments/hw-2025-math-042/submit",
    },
    {
      id: "plan-2",
      title: "영어 비문학 독해 복습하기",
      meta: "영어 · 복습하기 · p.44~50",
      completed: false,
      href: "/assignments",
      actionLabel: "제출하기",
      actionHref: "/assignments/hw-2025-eng-038/submit",
    },
    {
      id: "plan-3",
      title: "방정식 단원 오답 정리 다시보기",
      meta: "수학 · 복습하기 · AI 채점 완료",
      completed: true,
      href: "/assignments",
      actionLabel: "채점 확인",
      actionHref: "/assignments/hw-2025-math-039/feedback",
    },
  ],
  weeklyStats: [
    {
      label: "이번 주 성취도",
      value: "85%",
      helper: "안정적으로 목표를 따라가고 있어요",
      href: "/reports",
    },
    {
      label: "완료 과제",
      value: "12/15",
      helper: "+3개 어제보다 더 끝냈어요",
      href: "/assignments",
    },
  ],
  weakTopics: ["삼각함수의 미분", "로그방정식", "수열의 합"],
  recentActivities: [
    {
      id: "activity-1",
      timeLabel: "오전 10:30",
      title: "수학 II: 적분법 기초 강의 완료",
      detail: "오늘의 핵심 강의를 끝내고 개념 노트를 저장했어요",
      active: true,
      href: "/reports",
    },
    {
      id: "activity-2",
      timeLabel: "어제",
      title: "심화 물리 주간 테스트 응시",
      detail: "틀린 문제 3개가 자동으로 오답 노트에 담겼어요",
      href: "/reports",
    },
  ],
  quickLinks: [
    { label: "오늘 할 일", helper: "실행 플랜 보기", href: "/planner/today" },
    { label: "과제", helper: "제출과 피드백", href: "/assignments" },
    { label: "시험", helper: "D-day 와 복습", href: "/exams" },
    { label: "설정", helper: "앱 환경 조정", href: "/settings" },
  ],
};
