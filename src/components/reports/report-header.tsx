import Link from "next/link";
import { Settings } from "lucide-react";

export function ReportHeader() {
  return (
    <header className="flex items-center justify-between px-1">
      <h1 className="text-[22px] font-extrabold tracking-[-0.04em] text-[#111827]">
        학습 리포트
      </h1>

      <div className="flex items-center gap-2">
        <Link
          href="/settings"
          aria-label="설정"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#94a3b8] shadow-[0_2px_8px_rgba(17,24,39,0.07)] transition hover:text-[#ff4c5b] active:scale-95"
        >
          <Settings className="h-4 w-4" />
        </Link>
        <Link
          href="/profile"
          aria-label="프로필 보기"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(160deg,#ff6b7d_0%,#ff8b5d_100%)] p-[2px] shadow-[0_8px_20px_rgba(255,107,125,0.28)]"
        >
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#132238] text-xs font-bold text-white">
            김학
          </div>
        </Link>
      </div>
    </header>
  );
}
