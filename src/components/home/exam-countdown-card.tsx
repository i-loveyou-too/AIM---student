import Link from "next/link";
import type { DashboardExamCountdown } from "@/types/student";

type ExamCountdownCardProps = {
  exam: DashboardExamCountdown;
};

export function ExamCountdownCard({ exam }: ExamCountdownCardProps) {
  return (
    <Link
      href={exam.href}
      className="block rounded-[32px] bg-[#1d1d1d] px-6 py-6 text-white shadow-[0_20px_36px_rgba(0,0,0,0.18)] transition active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[15px] font-semibold tracking-[-0.02em] text-white/80">{exam.label}</p>
          <p className="mt-2 text-[54px] font-extrabold leading-none tracking-[-0.05em]">
            {exam.dDay}
          </p>
        </div>
        <span className="rounded-full bg-[#ff4f62] px-4 py-2 text-[12px] font-extrabold tracking-[-0.01em] text-white">
          {exam.badge}
        </span>
      </div>

      <div className="mt-8">
        <div className="h-2 rounded-full bg-white/12">
          <div
            className="h-full rounded-full bg-[#ff4f62]"
            style={{ width: `${exam.progressValue}%` }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-[12px] font-semibold tracking-[0.08em]">
          <span className="text-white/40">{exam.progressLabel}</span>
          <span className="text-[#ff4f62]">{exam.progressValue}%</span>
        </div>
      </div>
    </Link>
  );
}
