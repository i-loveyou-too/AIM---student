import Link from "next/link";
import { ChevronLeft, CircleHelp } from "lucide-react";

type SettingsHeaderProps = {
  title: string;
};

export function SettingsHeader({ title }: SettingsHeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <Link
          href="/home"
          className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#E9EDF3] bg-white text-[#8EA0B9] shadow-[0_10px_20px_rgba(17,24,39,0.05)]"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-[20px] font-extrabold tracking-[-0.04em] text-[#171717]">{title}</h1>
      </div>

      <button
        type="button"
        aria-label="도움말"
        className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#E9EDF3] bg-white text-[#8EA0B9] shadow-[0_10px_20px_rgba(17,24,39,0.05)]"
      >
        <CircleHelp className="h-5 w-5" />
      </button>
    </header>
  );
}
