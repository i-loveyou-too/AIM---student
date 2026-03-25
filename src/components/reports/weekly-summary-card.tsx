import type { WeeklySummary } from "@/lib/mock-data/reports";
import { Flame } from "lucide-react";

interface Props {
  summary: WeeklySummary;
}

export function WeeklySummaryCard({ summary }: Props) {
  const { achievementPercent, completedAssignments, totalAssignments, totalStudyTime, streakDays } = summary;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#e5e7eb] bg-white shadow-[0_4px_24px_rgba(17,24,39,0.08)]">
      {/* 상단 요약 */}
      <div className="px-5 pb-4 pt-5">
        <p className="mb-1 text-[10px] font-bold tracking-widest text-[#ff4c5b]">WEEKLY SUMMARY</p>
        <div className="flex items-baseline gap-2">
          <h2 className="text-[26px] font-extrabold tracking-[-0.04em] text-[#171717]">
            종합 성취도
          </h2>
          <span className="text-[26px] font-extrabold tracking-[-0.04em] text-[#ff4c5b]">
            {achievementPercent}%
          </span>
        </div>

        {/* 통계 2개 */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[#f8f9fb] px-4 py-3.5">
            <p className="text-[11px] font-semibold text-[#94a3b8]">완료 과제</p>
            <div className="mt-1 flex items-baseline gap-0.5">
              <span className="text-[24px] font-extrabold leading-none text-[#171717]">
                {completedAssignments}
              </span>
              <span className="text-[13px] font-semibold text-[#94a3b8]">/{totalAssignments}</span>
            </div>
          </div>
          <div className="rounded-2xl bg-[#f8f9fb] px-4 py-3.5">
            <p className="text-[11px] font-semibold text-[#94a3b8]">총 학습 시간</p>
            <p className="mt-1 text-[22px] font-extrabold leading-none tracking-tight text-[#171717]">
              {totalStudyTime}
            </p>
          </div>
        </div>
      </div>

      {/* 연속 학습 streak 배너 */}
      <div className="flex items-center justify-between bg-[#ff4c5b] px-5 py-3.5">
        <div>
          <p className="text-[10px] font-bold text-white/60">연속 학습 일수</p>
          <p className="mt-0.5 text-[18px] font-extrabold text-white">
            {streakDays}일 돌파!
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
          <Flame className="h-6 w-6 text-[#ffe15b]" />
        </div>
      </div>
    </div>
  );
}
