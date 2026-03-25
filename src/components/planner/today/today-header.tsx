import { Bell, CalendarDays } from "lucide-react";

type TodayHeaderProps = {
  title: string;
};

export function TodayHeader({ title }: TodayHeaderProps) {
  return (
    <header className="flex items-center justify-between px-1">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#ff4b5d] shadow-[0_10px_24px_rgba(17,24,39,0.05)]">
          <CalendarDays className="h-5 w-5" />
        </span>
        <h1 className="text-[18px] font-extrabold tracking-[-0.04em] text-[#141414]">
          {title}
        </h1>
      </div>

      <button
        type="button"
        aria-label="\uC54C\uB9BC \uBCF4\uAE30"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#94a3b8] shadow-[0_10px_24px_rgba(17,24,39,0.05)]"
      >
        <Bell className="h-5 w-5" />
      </button>
    </header>
  );
}
