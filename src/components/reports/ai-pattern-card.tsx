import type { AIPattern } from "@/lib/mock-data/reports";
import { Zap, CheckCircle2, AlertCircle } from "lucide-react";

interface Props {
  patterns: AIPattern[];
}

export function AIPatternCard({ patterns }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#e5e7eb] bg-white shadow-[0_2px_12px_rgba(17,24,39,0.05)]">
      {/* 헤더 */}
      <div className="flex items-center gap-2.5 border-b border-[#f0f0f0] px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ffe15b]">
          <Zap className="h-4 w-4 text-[#171717]" />
        </div>
        <p className="text-[14px] font-bold text-[#171717]">AI 학습 패턴 분석</p>
      </div>

      {/* 패턴 목록 */}
      <div className="space-y-0 px-5 py-4">
        {patterns.map((pattern, i) => {
          const isWarning = pattern.emphasis === "warning";
          return (
            <div key={i} className={`flex items-start gap-3 ${i > 0 ? "mt-3" : ""}`}>
              <div className="mt-0.5 shrink-0">
                {isWarning ? (
                  <AlertCircle className="h-4 w-4 text-[#ff4c5b]" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                )}
              </div>
              <p className={`text-[13px] leading-relaxed ${isWarning ? "text-[#171717]" : "text-[#171717]"}`}>
                {pattern.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
