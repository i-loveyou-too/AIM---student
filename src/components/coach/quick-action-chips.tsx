"use client";

import type { QuickAction } from "@/lib/mock-data/coach";

interface Props {
  actions: QuickAction[];
  onSelect?: (label: string) => void;
}

export function QuickActionChips({ actions, onSelect }: Props) {
  return (
    <div>
      <p className="mb-2.5 px-1 text-[11px] font-bold tracking-widest text-[#94a3b8]">빠른 질문</p>
      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onSelect?.(action.label)}
            className="flex items-center gap-1.5 rounded-full border border-[#e5e7eb] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#171717] shadow-[0_1px_4px_rgba(17,24,39,0.06)] transition active:scale-95 active:bg-[#fff0f2]"
          >
            <span className="text-[12px] font-bold text-[#ff4c5b]">{action.emoji}</span>
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
