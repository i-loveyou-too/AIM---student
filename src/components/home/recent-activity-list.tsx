import Link from "next/link";
import type { DashboardActivity } from "@/types/student";

type RecentActivityListProps = {
  activities: DashboardActivity[];
};

export function RecentActivityList({ activities }: RecentActivityListProps) {
  return (
    <section>
      <h2 className="px-1 text-[18px] font-extrabold tracking-[-0.04em] text-[#171717]">
        {"\uCD5C\uADFC \uD559\uC2B5 \uD65C\uB3D9"}
      </h2>

      <div className="mt-4 space-y-5">
        {activities.map((activity, index) => (
          <Link
            key={activity.id}
            href={activity.href}
            className="relative block pl-6 transition active:scale-[0.99]"
          >
            <span
              className={`absolute left-0 top-1.5 h-4 w-4 rounded-full ${
                activity.active ? "bg-[#ff4c5b]" : "bg-[#d8dde6]"
              } shadow-[0_2px_0_rgba(255,255,255,0.5)]`}
            />
            {index < activities.length - 1 ? (
              <span className="absolute left-[7px] top-5 h-[calc(100%+16px)] w-px bg-[#e3e7ee]" />
            ) : null}
            <p className="text-[13px] font-semibold tracking-[-0.02em] text-[#94a3b8]">
              {activity.timeLabel}
            </p>
            <p className="mt-1 text-[15px] font-bold tracking-[-0.03em] text-[#171717]">
              {activity.title}
            </p>
            <p className="mt-1 text-[13px] leading-6 tracking-[-0.01em] text-[#7b8495]">
              {activity.detail}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
