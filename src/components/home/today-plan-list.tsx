import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import type { DashboardPlanItem } from "@/types/student";

type TodayPlanListProps = {
  plans: DashboardPlanItem[];
};

export function TodayPlanList({ plans }: TodayPlanListProps) {
  return (
    <section>
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[18px] font-extrabold tracking-[-0.04em] text-[#171717]">
          {"\uC624\uB298 \uC219\uC81C"}
        </h2>
        <Link href="/assignments" className="text-[14px] font-bold text-[#ff4c5b]">
          {"\uC804\uCCB4\uBCF4\uAE30"}
        </Link>
      </div>

      <div className="mt-4 space-y-4">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className="rounded-[28px] bg-white px-4 py-5 shadow-[0_12px_30px_rgba(17,24,39,0.05)]"
          >
            <div className="flex items-start gap-4">
              <div
                className={
                  plan.completed
                    ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ffd1d7] bg-[#fff5f7] text-[#ff5c6c]"
                    : "h-10 w-10 shrink-0 rounded-full border-2 border-[#ff4c5b] bg-white"
                }
              >
                {plan.completed ? <Check className="h-4 w-4" /> : null}
              </div>

              <div className="min-w-0 flex-1">
                <Link href={plan.href} className="block transition active:scale-[0.99]">
                  <p className="text-[17px] font-bold tracking-[-0.03em] text-[#171717]">
                    {plan.title}
                  </p>
                  <p className="mt-1 text-[12px] font-semibold tracking-[-0.01em] text-[#94a3b8]">
                    {plan.meta}
                  </p>
                </Link>

                <div className="mt-4 flex justify-end">
                  <Link
                    href={plan.actionHref}
                    className={`flex h-10 items-center justify-center gap-1.5 rounded-2xl px-4 text-[13px] font-bold transition active:scale-[0.98] ${
                      plan.completed
                        ? "bg-[#1f1f1f] text-white"
                        : "bg-[#ff4c5b] text-white"
                    }`}
                  >
                    {plan.actionLabel}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
