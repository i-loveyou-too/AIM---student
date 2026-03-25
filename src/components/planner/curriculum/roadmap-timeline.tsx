import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { RoadmapStage } from "@/lib/mock-data/planner-curriculum";

interface Props {
  stages: RoadmapStage[];
}

const STAGE_LABEL: Record<string, string> = {
  current: "CURRENT STAGE",
  upcoming: "NEXT WEEK",
  final: "FINAL WEEK",
};

export function RoadmapTimeline({ stages }: Props) {
  return (
    <section>
      <h2 className="mb-4 px-1 text-[16px] font-bold text-[#171717]">주간 로드맵</h2>

      <div className="relative space-y-3 pl-5">
        <span className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-[#e5e7eb]" />

        {stages.map((stage) => {
          const isCurrent = stage.status === "current";

          return (
            <div key={stage.id} className="relative">
              <span
                className={`absolute -left-5 top-3.5 h-3.5 w-3.5 rounded-full border-2 ${
                  isCurrent
                    ? "border-[#ff4c5b] bg-[#ff4c5b] shadow-[0_0_0_3px_rgba(255,76,91,0.15)]"
                    : "border-[#e5e7eb] bg-white"
                }`}
              />

              {isCurrent ? (
                <div className="rounded-3xl border border-[#e5e7eb] bg-white shadow-[0_2px_12px_rgba(17,24,39,0.05)]">
                  <div className="px-4 pt-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#ff4c5b] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                        {STAGE_LABEL[stage.status]}
                      </span>
                    </div>
                    <p className="mt-2 text-[15px] font-bold text-[#171717]">
                      {stage.weekLabel}: {stage.weekGoal}
                    </p>
                  </div>

                  {stage.todayLabel && (
                    <div className="mx-4 my-3 rounded-2xl bg-[#f7f8fa] px-3.5 py-3">
                      <div className="mb-2.5 flex items-center justify-between">
                        <p className="text-[12px] font-bold text-[#171717]">{stage.todayLabel}</p>
                        <span className="text-[#94a3b8]">···</span>
                      </div>
                      <ul className="space-y-2">
                        {stage.tasks?.map((task) => (
                          <li key={task.id} className="flex items-start gap-2">
                            <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 border-[#e5e7eb] bg-white" />
                            <div>
                              <span className="text-[13px] text-[#171717]">{task.title}</span>
                              {task.detail && (
                                <span className="ml-1.5 text-[12px] text-[#94a3b8]">
                                  {task.detail}
                                </span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link
                    href="/planner/today"
                    className="flex h-11 w-full items-center justify-center gap-1.5 rounded-b-3xl bg-[#fff0f2] text-[13px] font-bold text-[#ff4c5b] transition active:bg-[#ffe0e4]"
                  >
                    오늘 할 일 바로가기
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#e5e7eb] bg-white/60 px-4 py-3.5">
                  <p className="text-[10px] font-bold tracking-[0.06em] text-[#94a3b8]">
                    {STAGE_LABEL[stage.status]}
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-[#7c8da5]">
                    {stage.weekLabel}: {stage.weekGoal}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
