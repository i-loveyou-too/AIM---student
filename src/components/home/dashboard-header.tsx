import Link from "next/link";
import { Settings } from "lucide-react";

type DashboardHeaderProps = {
  serviceName: string;
  studentName: string;
};

export function DashboardHeader({ serviceName, studentName }: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between px-1">
      <p className="text-[28px] font-extrabold tracking-[-0.04em] text-[#111827]">
        {serviceName}
      </p>

      <Link
        href="/settings"
        aria-label="설정"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#94a3b8] shadow-[0_2px_8px_rgba(17,24,39,0.07)] transition hover:text-[#ff4c5b] active:scale-95"
      >
        <Settings className="h-4 w-4" />
      </Link>
    </header>
  );
}
