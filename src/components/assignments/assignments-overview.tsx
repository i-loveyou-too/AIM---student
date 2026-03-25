import Link from "next/link";
import { ChevronRight, ClipboardList } from "lucide-react";

type AssignmentStatus = "pending" | "graded";

interface AssignmentItem {
  id: string;
  title: string;
  subject: string;
  unit: string;
  teacher: string;
  dueLabel: string;
  dDay: number;
  status: AssignmentStatus;
}

const mockList: AssignmentItem[] = [
  {
    id: "hw-2025-math-042",
    title: "수학 교과서 p.82~88 연습문제",
    subject: "수학",
    unit: "조건부확률",
    teacher: "김교사",
    dueLabel: "3월 28일까지",
    dDay: 3,
    status: "pending",
  },
  {
    id: "hw-2025-eng-038",
    title: "영어 비문학 독해 p.44~50",
    subject: "영어",
    unit: "비문학 정보 연결",
    teacher: "박교사",
    dueLabel: "3월 26일까지",
    dDay: 1,
    status: "pending",
  },
  {
    id: "hw-2025-sci-021",
    title: "과학 개념 정리 노트",
    subject: "과학",
    unit: "화학 반응과 에너지",
    teacher: "이교사",
    dueLabel: "3월 24일 제출",
    dDay: -1,
    status: "graded",
  },
  {
    id: "hw-2025-math-039",
    title: "방정식 단원 오답 정리",
    subject: "수학",
    unit: "방정식의 핵심 정리",
    teacher: "최교사",
    dueLabel: "3월 22일 제출",
    dDay: -3,
    status: "graded",
  },
];

const STATUS_CONFIG: Record<AssignmentStatus, { label: string; bgClass: string; textClass: string }> = {
  pending: {
    label: "제출 필요",
    bgClass: "bg-[#fff0f2]",
    textClass: "text-[#ff4c5b]",
  },
  graded: {
    label: "채점 완료",
    bgClass: "bg-[#f0fdf4]",
    textClass: "text-emerald-600",
  },
};

function DDayBadge({ dDay }: { dDay: number }) {
  const label = dDay < 0 ? `D+${Math.abs(dDay)}` : dDay === 0 ? "오늘" : `D-${dDay}`;
  const colorClass = dDay <= 1 ? "text-[#ff4c5b]" : "text-[#94a3b8]";
  return <span className={`text-[12px] font-bold ${colorClass}`}>{label}</span>;
}

export function AssignmentsOverview() {
  const pending = mockList.filter((assignment) => assignment.status === "pending");
  const graded = mockList.filter((assignment) => assignment.status === "graded");

  return (
    <div className="mx-auto w-full max-w-[430px] space-y-5 px-4 pb-28 pt-4">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fff0f2]">
          <ClipboardList className="h-4 w-4 text-[#ff4c5b]" />
        </div>
        <h1 className="text-[18px] font-bold text-[#171717]">과제</h1>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "제출 필요", value: pending.length, colorClass: "text-[#ff4c5b]" },
          { label: "채점 완료", value: graded.length, colorClass: "text-emerald-600" },
          { label: "복습 확인", value: graded.length, colorClass: "text-[#B85C6D]" },
        ].map(({ label, value, colorClass }) => (
          <div key={label} className="rounded-2xl border border-[#e5e7eb] bg-white py-3 text-center">
            <p className={`text-[20px] font-bold ${colorClass}`}>{value}</p>
            <p className="mt-0.5 text-[11px] text-[#94a3b8]">{label}</p>
          </div>
        ))}
      </div>

      {pending.length > 0 ? (
        <section>
          <p className="mb-2.5 text-[13px] font-bold text-[#171717]">
            제출 필요
            <span className="ml-1.5 rounded-full bg-[#fff0f2] px-2 py-0.5 text-[11px] font-bold text-[#ff4c5b]">
              {pending.length}
            </span>
          </p>
          <div className="space-y-2.5">
            {pending.map((item) => (
              <AssignmentCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {graded.length > 0 ? (
        <section>
          <p className="mb-2.5 text-[13px] font-bold text-[#171717]">채점 완료 과제</p>
          <div className="space-y-2.5">
            {graded.map((item) => (
              <AssignmentCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function AssignmentCard({ item }: { item: AssignmentItem }) {
  const config = STATUS_CONFIG[item.status];
  const href = item.status === "graded" ? `/assignments/${item.id}/feedback` : `/assignments/${item.id}/submit`;
  const label = item.status === "graded" ? "채점 확인하기" : "제출하기";

  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_2px_8px_rgba(17,24,39,0.04)]">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-[#f3f4f6] px-2.5 py-0.5 text-[11px] font-semibold text-[#94a3b8]">
            {item.subject}
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${config.bgClass} ${config.textClass}`}>
            {config.label}
          </span>
        </div>
        <DDayBadge dDay={item.dDay} />
      </div>

      <p className="text-[14px] font-bold leading-snug text-[#171717]">{item.title}</p>
      <p className="mt-1 text-[12px] text-[#94a3b8]">
        {item.unit} · {item.teacher} · {item.dueLabel}
      </p>

      <div className="mt-3">
        <Link
          href={href}
          className={`flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-[13px] font-bold text-white transition active:scale-[0.98] ${
            item.status === "graded" ? "bg-[#1f1f1f] hover:bg-[#151515]" : "bg-[#ff4c5b] hover:bg-[#e83d4e]"
          }`}
        >
          {label}
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
