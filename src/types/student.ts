export type QuickStat = {
  label: string;
  value: string;
  helper: string;
};

export type TaskItem = {
  title: string;
  meta: string;
  status: string;
};

export type StudentPageContent = {
  title: string;
  eyebrow: string;
  description: string;
  stats: QuickStat[];
  focusItems: TaskItem[];
};

export type DashboardSegment = {
  text: string;
  highlight?: boolean;
};

export type DashboardFocusCard = {
  eyebrow: string;
  title: string;
  topic: string;
  href: string;
};

export type DashboardExamCountdown = {
  label: string;
  dDay: string;
  badge: string;
  progressLabel: string;
  progressValue: number;
  href: string;
};

export type DashboardGuide = {
  title: string;
  segments: DashboardSegment[];
  href: string;
};

export type DashboardPlanItem = {
  id: string;
  title: string;
  meta: string;
  completed: boolean;
  href: string;
  actionLabel: string;
  actionHref: string;
};

export type DashboardWeeklyStat = {
  label: string;
  value: string;
  helper: string;
  href: string;
};

export type DashboardActivity = {
  id: string;
  timeLabel: string;
  title: string;
  detail: string;
  active?: boolean;
  href: string;
};

export type DashboardQuickLink = {
  label: string;
  helper: string;
  href: string;
};

export type HomeDashboardContent = {
  serviceName: string;
  studentName: string;
  greetingTitle: string;
  greetingAccent: string;
  todayFocus: DashboardFocusCard;
  examCountdown: DashboardExamCountdown;
  aiGuide: DashboardGuide;
  todayPlans: DashboardPlanItem[];
  weeklyStats: DashboardWeeklyStat[];
  weakTopics: string[];
  recentActivities: DashboardActivity[];
  quickLinks: DashboardQuickLink[];
};

export type TodayPlannerMetric = {
  label: string;
  value: string;
  emphasis?: boolean;
};

export type PriorityTask = {
  id: string;
  subject: string;
  title: string;
  note: string;
  statusLabel: string;
  href: string;
};

export type TodayTaskStatus = "not_started" | "in_progress" | "completed";

export type TodayTaskKind = "review" | "new_concept" | "carryover";

export type TodayTask = {
  id: string;
  subject: string;
  estimatedMinutes: number;
  title: string;
  status: TodayTaskStatus;
  kind: TodayTaskKind;
  progressPercent: number;
  href: string;
  ctaLabel?: string;
};

export type CarryoverAlert = {
  count: number;
  message: string;
  ctaLabel: string;
  href: string;
};

export type PlannerAction = {
  label: string;
  href: string;
  variant: "secondary" | "primary";
};

export type TodayPlannerContent = {
  title: string;
  dateLabel: string;
  summary: string;
  aiBriefingEyebrow: string;
  aiBriefing: string;
  focusEyebrow: string;
  focusTitle: string;
  examLabel: string;
  examDday: string;
  overviewMetrics: TodayPlannerMetric[];
  priorityTasks: PriorityTask[];
  tasks: TodayTask[];
  carryoverAlert?: CarryoverAlert;
  actions: PlannerAction[];
};

export type SettingsToggleItem = {
  id: string;
  label: string;
  description?: string;
  enabled: boolean;
  iconName?: string;
  iconBg?: string;
};

export type SettingsLinkItem = {
  id: string;
  label: string;
  description?: string;
  value?: string;
  href: string;
  destructive?: boolean;
  iconName?: string;
  iconBg?: string;
};

export type SettingsSectionData = {
  title: string;
  items: SettingsLinkItem[];
};

export type SettingsAccountSummary = {
  name: string;
  school: string;
  grade: string;
  accountEmail: string;
};

export type SettingsPageContent = {
  title: string;
  accountSummary: SettingsAccountSummary;
  accountSection: SettingsSectionData;
  notificationItems: SettingsToggleItem[];
  learningSection: SettingsSectionData;
  supportSection: SettingsSectionData;
  securitySection: SettingsSectionData;
};
