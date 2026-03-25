import Link from "next/link";
import { ChevronRight, ListChecks, PenSquare } from "lucide-react";
import type { PriorityTask } from "@/types/student";

type PriorityTaskListProps = {
  tasks: PriorityTask[];
};

function iconForTask(subject: string) {
  return subject === "\uC218\uD559" ? PenSquare : ListChecks;
}

export function PriorityTaskList({ tasks }: PriorityTaskListProps) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between px-1">
        <h2 className="text-[18px] font-extrabold tracking-[-0.04em] text-[#161616]">
          {"\uC6B0\uC120 \uC21C\uC704 \uACFC\uC81C"}
        </h2>
        <span className="text-[20px] font-black text-[#d4dce8]">!</span>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => {
          const Icon = iconForTask(task.subject);

          return (
            <Link
              key={task.id}
              href={task.href}
              className="block overflow-hidden rounded-[22px] bg-white shadow-[0_16px_30px_rgba(17,24,39,0.05)]"
            >
              <div className="flex items-center gap-4 border-l-[4px] border-[#ff4c5b] px-5 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fff1f3] text-[#ff4c5b]">
                  <Icon className="h-5 w-5" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-bold tracking-[-0.02em] text-[#ff4c5b]">
                      {task.subject}
                    </span>
                    <span className="rounded-full bg-[#fff3f5] px-2.5 py-1 text-[11px] font-bold text-[#ff5b69]">
                      {task.statusLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-[17px] font-extrabold tracking-[-0.04em] text-[#161616]">
                    {task.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#7d889a]">{task.note}</p>
                </div>

                <ChevronRight className="h-5 w-5 shrink-0 text-[#c5cfdb]" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
