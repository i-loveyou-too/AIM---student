import type { Assignment } from "@/types/assignments";
import { Flag } from "lucide-react";

interface Props {
  assignment: Assignment;
}

export function AssignmentSubmitHeader({ assignment }: Props) {
  return (
    <div className="rounded-3xl bg-white px-5 py-5 shadow-[0_2px_12px_rgba(17,24,39,0.06)]">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-[#fff3f5] px-3 py-1 text-[12px] font-bold text-[#ff4c5b]">
          {assignment.subject}
        </span>
        <div className="text-right">
          <p className="text-[10px] text-[#94a3b8]">마감 기한</p>
          <p className="text-[12px] font-bold text-[#ff4c5b]">{assignment.dueDate}</p>
        </div>
      </div>

      <h2 className="mt-3 text-[17px] font-bold leading-snug text-[#171717]">
        {assignment.title}
      </h2>

      {assignment.teacherMessage && (
        <div className="mt-3 flex items-start gap-2 rounded-2xl bg-[#f7f8fa] px-3.5 py-3">
          <Flag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff4c5b]" />
          <p className="text-[12px] leading-relaxed text-[#7b8495]">
            {assignment.teacherMessage}
          </p>
        </div>
      )}
    </div>
  );
}
