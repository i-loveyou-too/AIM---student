import Link from "next/link";
import type { DashboardWeeklyStat } from "@/types/student";

type WeeklyStatsCardsProps = {
  stats: DashboardWeeklyStat[];
};

function ProgressGlyph() {
  return (
    <div className="mt-4 flex items-end gap-1">
      <span className="h-7 w-1.5 rounded-full bg-[#ff4c5b]" />
      <span className="h-10 w-1.5 rounded-full bg-[#ff7a88]" />
      <span className="h-6 w-1.5 rounded-full bg-[#ff9aa5]" />
      <span className="h-9 w-1.5 rounded-full bg-[#ffd2d7]" />
    </div>
  );
}

export function WeeklyStatsCards({ stats }: WeeklyStatsCardsProps) {
  return (
    <section className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => (
        <Link
          key={stat.label}
          href={stat.href}
          className="rounded-[30px] bg-[#f7f7f7] px-5 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
        >
          <p className="text-[13px] font-semibold tracking-[-0.02em] text-[#72839b]">{stat.label}</p>
          <p className="mt-3 text-[23px] font-extrabold tracking-[-0.04em] text-[#111827]">
            {stat.value}
          </p>
          {index === 0 ? (
            <ProgressGlyph />
          ) : (
            <p className="mt-4 text-[14px] font-semibold tracking-[-0.02em] text-[#ff5b63]">
              {stat.helper}
            </p>
          )}
        </Link>
      ))}
    </section>
  );
}
