import Link from "next/link";
import { ChevronRight, GraduationCap, Target } from "lucide-react";
import type { SettingsAccountSummary } from "@/types/student";

type AccountSummaryCardProps = {
  summary: SettingsAccountSummary;
};

export function AccountSummaryCard({ summary }: AccountSummaryCardProps) {
  return (
    <div className="overflow-hidden rounded-[28px] shadow-[0_8px_32px_rgba(17,24,39,0.10)]">
      {/* 프로필 상단 */}
      <div className="bg-[#1a1a1a] px-5 pb-5 pt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* 아바타 */}
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(160deg,#ff6b7d_0%,#ff8b5d_100%)] p-[2px] shadow-[0_6px_20px_rgba(255,107,125,0.35)]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#132238] text-base font-bold text-white">
                {summary.name}
              </div>
            </div>
            {/* 이름 + 학교 */}
            <div>
              <p className="text-[18px] font-extrabold tracking-[-0.03em] text-white">
                {summary.name}
              </p>
              <p className="mt-0.5 text-[13px] text-white/50">
                {summary.school} · {summary.grade}
              </p>
              <p className="mt-0.5 text-[11px] text-white/30">{summary.accountEmail}</p>
            </div>
          </div>
        </div>

        {/* 목표 요약 배지 행 */}
        <div className="mt-4 flex gap-2">
          <div className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5">
            <Target className="h-3.5 w-3.5 text-[#ffe15b]" />
            <span className="text-[11px] font-semibold text-white/80">2학기 기말고사 D-14</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-[#ffe15b]" />
            <span className="text-[11px] font-semibold text-white/80">목표 95점</span>
          </div>
        </div>
      </div>

      {/* 프로필 편집 CTA */}
      <Link
        href="/profile"
        className="flex items-center justify-between bg-white px-5 py-3.5 transition active:bg-[#fafbfd]"
      >
        <span className="text-[14px] font-semibold text-[#171717]">내 프로필 편집</span>
        <ChevronRight className="h-4 w-4 text-[#C2CCD9]" />
      </Link>
    </div>
  );
}
