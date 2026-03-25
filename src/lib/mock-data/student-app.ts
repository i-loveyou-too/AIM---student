import type { StudentPageContent } from "@/types/student";

export const studentProfile = {
  name: "김학생",
  grade: "고2",
  academy: "ㅇㅇ학원",
  goal: "오늘 해야 할 핵심 과제를 먼저 끝내고, 오답 복습까지 차분하게 이어가요.",
};

export const homePageData: StudentPageContent = {
  title: "Today at a glance",
  eyebrow: "Warm, focused student dashboard",
  description:
    "A lightweight home view for today's plan, pending work, and teacher-guided priorities.",
  stats: [
    { label: "Today plan", value: "4 blocks", helper: "2 complete, 2 left" },
    { label: "Assignments", value: "3 open", helper: "1 due soon" },
    { label: "Exam prep", value: "78%", helper: "Vocabulary is strongest" },
  ],
  focusItems: [
    { title: "Math error note review", meta: "30 min reflective block", status: "Priority" },
    { title: "English reading assignment", meta: "Due tomorrow", status: "Due soon" },
    { title: "Science quiz warm-up", meta: "Teacher recommended", status: "Recommended" },
  ],
};

export const plannerPageData: StudentPageContent = {
  title: "Study planner",
  eyebrow: "Mock-data based weekly flow",
  description:
    "The planner page will host weekly blocks, daily routines, and adaptive mock recommendations.",
  stats: [
    { label: "Weekly target", value: "18 hrs", helper: "12 hrs already planned" },
    { label: "Focus streak", value: "6 days", helper: "Best streak this month" },
    { label: "Revision ratio", value: "35%", helper: "Balanced with new learning" },
  ],
  focusItems: [
    { title: "Monday review block", meta: "Errors and corrections", status: "Locked" },
    { title: "Mid-week deep work", meta: "Math + English", status: "Draft" },
    { title: "Weekend reset", meta: "Report reflection", status: "Planned" },
  ],
};

export const assignmentsPageData: StudentPageContent = {
  title: "Assignments",
  eyebrow: "Task tracking MVP",
  description:
    "This screen will evolve into the student's assignment board with status, due dates, and reflection.",
  stats: [
    { label: "Pending", value: "3", helper: "1 needs a teacher check" },
    { label: "Completed", value: "12", helper: "This month" },
    { label: "Accuracy", value: "84%", helper: "Across recent homework" },
  ],
  focusItems: [
    { title: "Reading log upload", meta: "English", status: "Pending" },
    { title: "Workbook p.42-44", meta: "Math", status: "In progress" },
    { title: "Mistake recap card", meta: "Science", status: "Suggested" },
  ],
};

export const examsPageData: StudentPageContent = {
  title: "Exam prep",
  eyebrow: "Readiness and timeline",
  description:
    "The exam page will combine exam countdowns, subject confidence, and short-term prep actions.",
  stats: [
    { label: "D-day", value: "19 days", helper: "Midterm countdown" },
    { label: "Ready subjects", value: "2 / 4", helper: "Math and English are on track" },
    { label: "Risk area", value: "Science", helper: "Concept recall needs support" },
  ],
  focusItems: [
    { title: "Past mistake sorting", meta: "Math unit 3", status: "High impact" },
    { title: "Vocabulary sprint", meta: "English 25 words", status: "Daily" },
    { title: "Concept recap", meta: "Science chapter 2", status: "Needs review" },
  ],
};

export const reportsPageData: StudentPageContent = {
  title: "Reports",
  eyebrow: "Progress, reflection, and coach feedback",
  description:
    "Reports will summarize trend lines, strengths, teacher comments, and next-direction notes.",
  stats: [
    { label: "Monthly score", value: "+6 pts", helper: "Compared with last month" },
    { label: "Completion", value: "91%", helper: "Strong consistency" },
    { label: "Focus note", value: "Reduce careless errors", helper: "Main coaching theme" },
  ],
  focusItems: [
    { title: "Teacher feedback summary", meta: "March report", status: "New" },
    { title: "Progress trend chart", meta: "Mock placeholder", status: "Ready" },
    { title: "Next action checklist", meta: "Weekly follow-up", status: "Active" },
  ],
};

export const profilePageData: StudentPageContent = {
  title: "My profile",
  eyebrow: "Student identity and habits",
  description:
    "This page keeps student info, study preferences, and motivational context in one calm place.",
  stats: [
    { label: "Preferred block", value: "45 min", helper: "Best focus length" },
    { label: "Strongest subject", value: "English", helper: "Stable confidence" },
    { label: "Growth area", value: "Science", helper: "Needs repetition" },
  ],
  focusItems: [
    { title: "Update study goal", meta: "Next month target", status: "Editable" },
    { title: "Habit snapshot", meta: "Sleep and review rhythm", status: "Coming soon" },
    { title: "Teacher memo", meta: "Encouragement and tips", status: "Visible" },
  ],
};

export const settingsPageData: StudentPageContent = {
  title: "Settings",
  eyebrow: "MVP preferences",
  description:
    "Settings will stay simple at first: alerts, interface preferences, and future account options.",
  stats: [
    { label: "Notifications", value: "2 enabled", helper: "Due soon and report ready" },
    { label: "Theme", value: "Light warm", helper: "Brand-default student theme" },
    { label: "Data mode", value: "Mock", helper: "Prepared for API swap later" },
  ],
  focusItems: [
    { title: "Reminder timing", meta: "Assignment alerts", status: "Configurable" },
    { title: "Bottom nav labels", meta: "Mobile readability", status: "Default" },
    { title: "API switch notes", meta: "Developer handoff", status: "Documented" },
  ],
};
