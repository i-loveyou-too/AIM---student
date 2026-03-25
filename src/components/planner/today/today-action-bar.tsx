import Link from "next/link";
import { CalendarRange, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlannerAction } from "@/types/student";

type TodayActionBarProps = {
  actions: PlannerAction[];
};

function actionIcon(label: string) {
  return label.includes("\uC81C\uCD9C") ? Upload : CalendarRange;
}

export function TodayActionBar({ actions }: TodayActionBarProps) {
  return (
    <section className="grid grid-cols-2 gap-3">
      {actions.map((action) => {
        const Icon = actionIcon(action.label);

        return (
          <Link
            key={action.label}
            href={action.href}
            className={cn(
              "flex h-16 items-center justify-center gap-2 rounded-[14px] text-[15px] font-extrabold tracking-[-0.03em] shadow-[0_12px_24px_rgba(17,24,39,0.06)] transition active:scale-[0.98]",
              action.variant === "primary"
                ? "bg-[#ff4c5b] text-white"
                : "border border-[#eceff3] bg-white text-[#1f2937]",
            )}
          >
            <Icon className="h-5 w-5" />
            {action.label}
          </Link>
        );
      })}
    </section>
  );
}
