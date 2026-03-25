"use client";

import { useState } from "react";
import {
  Bell, ClipboardList, Calendar, RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SettingsToggleItem } from "@/types/student";

const ICON_MAP: Record<string, React.ElementType> = {
  Bell, ClipboardList, Calendar, RefreshCw,
};

type SettingsToggleRowProps = {
  item: SettingsToggleItem;
  last?: boolean;
};

export function SettingsToggleRow({ item, last = false }: SettingsToggleRowProps) {
  const [enabled, setEnabled] = useState(item.enabled);
  const IconComponent = item.iconName ? ICON_MAP[item.iconName] : null;

  return (
    <button
      type="button"
      onClick={() => setEnabled((prev) => !prev)}
      className={cn(
        "flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition active:bg-[#FAFBFD]",
        !last && "border-b border-[#F2F4F7]",
      )}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        {IconComponent && (
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
              item.iconBg ?? "bg-[#f3f4f6]",
            )}
          >
            <IconComponent className="h-4 w-4" />
          </span>
        )}
        <div className="min-w-0">
          <p className="text-[15px] font-semibold tracking-[-0.02em] text-[#171717]">{item.label}</p>
          {item.description && (
            <p className="mt-0.5 text-[12px] leading-5 text-[#97A4B6]">{item.description}</p>
          )}
        </div>
      </div>

      <span
        className={cn(
          "relative flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors",
          enabled ? "bg-[#ff4c5b]" : "bg-[#E5EAF1]",
        )}
      >
        <span
          className={cn(
            "h-5 w-5 rounded-full bg-white shadow-[0_2px_8px_rgba(17,24,39,0.18)] transition-transform",
            enabled ? "translate-x-5" : "translate-x-0",
          )}
        />
      </span>
    </button>
  );
}
