import Link from "next/link";
import { Target } from "lucide-react";
import type { DashboardFocusCard } from "@/types/student";

type TodayFocusCardProps = {
  focus: DashboardFocusCard;
};

export function TodayFocusCard({ focus }: TodayFocusCardProps) {
  return (
    <Link
      href={focus.href}
      className="relative block overflow-hidden rounded-[30px] bg-white px-6 py-7 shadow-[0_18px_40px_rgba(17,24,39,0.06)] transition active:scale-[0.99]"
    >
      <div className="absolute right-[-18px] top-[-14px] h-28 w-28 rounded-full bg-[#fff1f1]" />
      <div className="relative">
        <div className="flex items-center gap-2 text-[12px] font-bold tracking-[0.22em] text-[#8ba0c0]">
          <Target className="h-3.5 w-3.5 text-[#ff5865]" />
          <span>{focus.eyebrow}</span>
        </div>
        <h2 className="mt-4 text-[18px] font-extrabold tracking-[-0.04em] text-[#121212]">
          {focus.title}
        </h2>
        <p className="mt-2 text-[16px] font-medium tracking-[-0.03em] text-[#ff4c5b]">
          {focus.topic}
        </p>

        <div className="mt-10 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ffd84d] text-[13px]">
            {"\u26A1"}
          </span>
          <span className="h-5 w-5 rounded-full bg-[#e5e7eb]" />
        </div>
      </div>
    </Link>
  );
}
