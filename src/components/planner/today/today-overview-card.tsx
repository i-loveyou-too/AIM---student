import { CalendarClock } from "lucide-react";
import type { TodayPlannerMetric } from "@/types/student";

type TodayOverviewCardProps = {
  eyebrow: string;
  title: string;
  examLabel: string;
  examDday: string;
  metrics: TodayPlannerMetric[];
};

export function TodayOverviewCard({
  eyebrow,
  title,
  examLabel,
  examDday,
  metrics,
}: TodayOverviewCardProps) {
  return (
    <section className="overflow-hidden rounded-[32px] bg-white shadow-[0_20px_40px_rgba(17,24,39,0.06)]">
      <div className="px-6 pb-6 pt-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold tracking-[0.2em] text-[#8da0ba]">{eyebrow}</p>
            <h3 className="mt-2 text-[22px] font-extrabold tracking-[-0.05em] text-[#141414]">
              {title}
            </h3>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ffe15b] px-3 py-2 text-[13px] font-bold tracking-[-0.02em] text-[#5c4a00]">
            <CalendarClock className="h-4 w-4" />
            {examLabel} {examDday}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 px-6 pb-6">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[18px] bg-[#f3f4f6] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
          >
            <p className="text-[13px] font-semibold tracking-[-0.02em] text-[#7c8da5]">{metric.label}</p>
            <p
              className={`mt-3 text-[19px] font-extrabold tracking-[-0.04em] ${
                metric.emphasis ? "text-[#ff4c5b]" : "text-[#171717]"
              }`}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
