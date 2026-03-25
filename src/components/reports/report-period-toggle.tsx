"use client";

import { useState } from "react";

type Period = "weekly" | "monthly";

export function ReportPeriodToggle() {
  const [period, setPeriod] = useState<Period>("weekly");

  return (
    <div className="inline-flex rounded-full bg-[#f3f4f6] p-1">
      {(["weekly", "monthly"] as Period[]).map((p) => (
        <button
          key={p}
          onClick={() => setPeriod(p)}
          className={`rounded-full px-5 py-1.5 text-[13px] font-bold transition-all ${
            period === p
              ? "bg-white text-[#171717] shadow-[0_1px_4px_rgba(17,24,39,0.10)]"
              : "text-[#94a3b8]"
          }`}
        >
          {p === "weekly" ? "주간" : "월간"}
        </button>
      ))}
    </div>
  );
}
