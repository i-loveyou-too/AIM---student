import Link from "next/link";
import { Settings } from "lucide-react";

export function CoachHeader() {
  return (
    <header className="flex items-center justify-between px-1">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#fff0f2] text-[13px] font-bold text-[#ff4c5b]">
          AI
        </div>
        <h1 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#171717]">
          AI 학습코치
        </h1>
      </div>
      <Link
        href="/settings"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#94a3b8] shadow-[0_2px_8px_rgba(17,24,39,0.07)] transition hover:text-[#ff4c5b] active:scale-95"
      >
        <Settings className="h-4 w-4" />
      </Link>
    </header>
  );
}
