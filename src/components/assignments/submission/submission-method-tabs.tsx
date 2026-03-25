"use client";

import { cn } from "@/lib/utils";
import type { SubmissionMethod } from "@/types/assignments";

interface Props {
  activeMethod: SubmissionMethod;
  onChange: (method: SubmissionMethod) => void;
}

const TABS: { id: SubmissionMethod; label: string }[] = [
  { id: "ocr",    label: "OCR 촬영 제출" },
  { id: "direct", label: "직접 체크 제출" },
];

export function SubmissionMethodTabs({ activeMethod, onChange }: Props) {
  return (
    <div className="rounded-full bg-[#f0f0f0] p-1">
      <div className="grid grid-cols-2 gap-1">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={cn(
              "rounded-full py-2.5 text-[13px] font-semibold transition-all",
              activeMethod === id
                ? "bg-white text-[#171717] shadow-sm"
                : "text-[#94a3b8]",
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
