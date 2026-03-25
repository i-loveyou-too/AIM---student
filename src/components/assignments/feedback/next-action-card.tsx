import type { NextActions } from "@/types/assignments";
import { RotateCcw, BookOpen, Clock, Zap, CalendarDays } from "lucide-react";

interface Props {
  nextActions: NextActions;
}

export function NextActionCard({ nextActions }: Props) {
  return (
    <div className="rounded-3xl border border-[#e5e7eb] bg-white p-5 shadow-[0_2px_12px_rgba(17,24,39,0.05)]">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fff0f2]">
          <Zap className="h-4 w-4 text-[#ff4c5b]" />
        </div>
        <p className="text-[14px] font-bold text-[#171717]">다음 학습 제안</p>
      </div>

      <div className="space-y-3">
        {nextActions.retryQuestions.length > 0 && (
          <div className="flex items-start gap-3 rounded-2xl bg-[#fff0f2] p-4">
            <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4c5b]" />
            <div>
              <p className="text-[12px] font-bold text-[#ff4c5b]">다시 풀어보기</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {nextActions.retryQuestions.map((n) => (
                  <span key={n} className="rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-[#ff4c5b] shadow-sm">
                    {n}번
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-start gap-3 rounded-2xl bg-[#f3f4f6] p-4">
          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#94a3b8]" />
          <div>
            <p className="text-[12px] font-bold text-[#7c8da5]">복습 추천 단원</p>
            <ul className="mt-2 space-y-1.5">
              {nextActions.reviewUnits.map((unit) => (
                <li key={unit} className="flex items-start gap-1.5 text-[12px] text-[#171717]">
                  <span className="mt-0.5 text-[#94a3b8]">·</span>
                  {unit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-[#e5e7eb] px-4 py-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#94a3b8]" />
            <span className="text-[12px] text-[#94a3b8]">예상 소요 시간</span>
          </div>
          <span className="text-[14px] font-bold text-[#171717]">{nextActions.estimatedTime}</span>
        </div>

        <div className="rounded-2xl bg-[#ffe15b]/30 px-4 py-3.5">
          <p className="mb-1 text-[11px] font-bold text-[#7c8da5]">오늘 할 일</p>
          <p className="text-[13px] font-medium text-[#171717]">{nextActions.todayAction}</p>
        </div>

        <div className="rounded-2xl border border-[#e5e7eb] px-4 py-3.5">
          <p className="mb-1 text-[11px] font-bold text-[#94a3b8]">내일 할 일</p>
          <p className="text-[13px] font-medium text-[#171717]">{nextActions.tomorrowAction}</p>
        </div>
      </div>

      <button className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#ff4c5b] text-[14px] font-bold text-white shadow-[0_4px_12px_rgba(255,76,91,0.3)] transition hover:bg-[#e83d4e] active:scale-[0.98]">
        <CalendarDays className="h-4 w-4" />
        플래너에 반영하기
      </button>
    </div>
  );
}
