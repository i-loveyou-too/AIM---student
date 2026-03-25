import type { SubjectAnalysis } from "@/lib/mock-data/reports";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Props {
  subjects: SubjectAnalysis[];
}

const SUBJECT_COLORS: Record<string, { bg: string; text: string }> = {
  수학: { bg: "bg-[#fff0f2]", text: "text-[#ff4c5b]" },
  영어: { bg: "bg-[#eff6ff]", text: "text-[#3b82f6]" },
  국어: { bg: "bg-[#f0fdf4]", text: "text-emerald-600" },
  과학: { bg: "bg-[#fefce8]", text: "text-[#ca8a04]" },
};

const TREND_CONFIG = {
  rising:  { label: "Rising",  icon: TrendingUp,   color: "text-[#ff4c5b]" },
  stable:  { label: "Stable",  icon: Minus,         color: "text-[#94a3b8]" },
  falling: { label: "하락",    icon: TrendingDown,  color: "text-emerald-600" },
};

export function SubjectAnalysisList({ subjects }: Props) {
  return (
    <section>
      <h2 className="mb-3 px-1 text-[16px] font-bold text-[#171717]">과목별 분석</h2>
      <div className="space-y-2.5">
        {subjects.map((s) => {
          const color = SUBJECT_COLORS[s.subject] ?? { bg: "bg-[#f3f4f6]", text: "text-[#94a3b8]" };
          const trend = TREND_CONFIG[s.trend];
          const TrendIcon = trend.icon;

          return (
            <div
              key={s.subject}
              className="flex items-center gap-4 rounded-2xl border border-[#e5e7eb] bg-white px-4 py-4 shadow-[0_1px_4px_rgba(17,24,39,0.04)]"
            >
              {/* 과목 아이콘 */}
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[18px] font-extrabold ${color.bg} ${color.text}`}
              >
                {s.icon}
              </div>

              {/* 과목명 + 성취도 */}
              <div className="flex-1">
                <p className="text-[14px] font-bold text-[#171717]">{s.subject}</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#f0f0f0]">
                    <div
                      className="h-full rounded-full bg-[#ff4c5b]"
                      style={{ width: `${s.achievementPercent}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#94a3b8]">
                    성취도 {s.achievementPercent}%
                  </span>
                </div>
              </div>

              {/* 트렌드 */}
              <div className={`flex items-center gap-1 ${trend.color}`}>
                <span className="text-[12px] font-bold">{trend.label}</span>
                <TrendIcon className="h-4 w-4" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
