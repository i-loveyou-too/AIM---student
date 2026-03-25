import Link from "next/link";
import { Check, ChevronRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TodayTask } from "@/types/student";

type TodayTaskListProps = {
  tasks: TodayTask[];
};

function ProgressIndicator({ task }: { task: TodayTask }) {
  if (task.status === "completed") {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f98f98] text-white">
        <Check className="h-6 w-6" />
      </span>
    );
  }

  const progress = Math.max(0, Math.min(100, task.progressPercent));
  const style = {
    background: `conic-gradient(#ff4c5b 0 ${progress}%, #e5e7eb ${progress}% 100%)`,
  };

  return (
    <span className="relative flex h-12 w-12 items-center justify-center rounded-full" style={style}>
      <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[12px] font-bold text-[#111827]">
        {progress}%
      </span>
    </span>
  );
}

function kindLabel(task: TodayTask) {
  if (task.kind === "carryover") return "\uC774\uC6D4 \uACFC\uC81C";
  if (task.kind === "new_concept") return "\uC0C8 \uC9C4\uB3C4";
  return "\uBCF5\uC2B5";
}

export function TodayTaskList({ tasks }: TodayTaskListProps) {
  return (
    <section>
      <div className="mb-4 px-1">
        <h2 className="text-[18px] font-extrabold tracking-[-0.04em] text-[#161616]">
          {"\uC804\uCCB4 \uD560 \uC77C"}
        </h2>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <article
            key={task.id}
            className="rounded-[24px] bg-white px-5 py-5 shadow-[0_16px_30px_rgba(17,24,39,0.05)]"
          >
            <div className="flex items-center gap-4">
              <ProgressIndicator task={task} />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[14px] font-semibold tracking-[-0.02em] text-[#8da0ba]">
                  <span>{task.subject}</span>
                  <span>·</span>
                  <span>{task.estimatedMinutes}분</span>
                  <span
                    className={cn(
                      "ml-1 rounded-full px-2 py-0.5 text-[10px] font-bold",
                      task.kind === "carryover"
                        ? "bg-[#fff4d9] text-[#c67c00]"
                        : task.kind === "new_concept"
                          ? "bg-[#edf4ff] text-[#5a7aaa]"
                          : "bg-[#fff0f2] text-[#ff5d69]",
                    )}
                  >
                    {kindLabel(task)}
                  </span>
                </div>
                <p className="mt-1 text-[17px] font-extrabold tracking-[-0.04em] text-[#171717]">
                  {task.title}
                </p>
              </div>

              {task.status === "completed" ? (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3f4f6] text-[#a9b4c4]">
                  <ChevronRight className="h-5 w-5" />
                </span>
              ) : (
                <Link
                  href={task.href}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6] text-[#556070] transition active:scale-95"
                  aria-label={task.ctaLabel ?? "\uC2DC\uC791"}
                >
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
