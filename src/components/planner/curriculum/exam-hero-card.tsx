import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { CurriculumExam } from "@/lib/mock-data/planner-curriculum";

interface Props {
  exam: CurriculumExam;
}

export function ExamHeroCard({ exam }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl shadow-[0_8px_32px_rgba(17,24,39,0.18)]">
      <div className="relative bg-[#161514] px-5 pb-5 pt-5">
        <div className="flex items-start justify-between">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.1em] text-white/50">
            TERM EXAM
          </span>
          {exam.isUrgent && (
            <span className="rounded-full bg-[#ff4c5b] px-3 py-1 text-[11px] font-bold text-white">
              긴급
            </span>
          )}
        </div>

        <p className="mt-3 text-[14px] font-semibold text-white/50">{exam.name}</p>

        <p className="mt-1 text-[56px] font-extrabold leading-none tracking-tight text-[#ffe15b]">
          D-{exam.dDay}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <p className="text-[12px] text-white/40">목표 점수: {exam.targetScore}점</p>
          <p className="text-[20px] font-extrabold leading-none text-white">
            {exam.progressPercent}
            <span className="text-[13px] font-semibold text-white/40">%</span>
          </p>
        </div>

        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#ff4c5b] transition-all"
            style={{ width: `${exam.progressPercent}%` }}
          />
        </div>
        <p className="mt-1.5 text-[10px] font-semibold tracking-[0.08em] text-white/25">
          PROGRESS
        </p>
      </div>

      <Link
        href="/planner/today"
        className="flex items-center justify-between bg-white px-5 py-3.5 transition active:bg-[#f7f8fa]"
      >
        <span className="text-[13px] font-semibold text-[#171717]">오늘 할 일 보기</span>
        <ChevronRight className="h-4 w-4 text-[#94a3b8]" />
      </Link>
    </div>
  );
}
