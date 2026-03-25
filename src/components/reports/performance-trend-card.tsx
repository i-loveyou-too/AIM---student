import type { TrendWeek } from "@/lib/mock-data/reports";

interface Props {
  trend: TrendWeek[];
}

export function PerformanceTrendCard({ trend }: Props) {
  const max = Math.max(...trend.map((t) => t.value));
  const latest = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const diff = latest.value - prev.value;

  return (
    <div className="rounded-3xl border border-[#e5e7eb] bg-white p-5 shadow-[0_2px_12px_rgba(17,24,39,0.05)]">
      <div className="mb-1 flex items-center justify-between">
        <p className="text-[15px] font-bold text-[#171717]">성적 추이</p>
        <span className="text-[12px] font-semibold text-emerald-500">
          평균 {diff > 0 ? "+" : ""}{diff}% 상승 중
        </span>
      </div>
      <p className="mb-5 text-[11px] text-[#94a3b8]">지난 5주간 성취도 변화</p>

      {/* 바 차트 */}
      <div className="flex items-end justify-between gap-2">
        {trend.map((week, i) => {
          const isLatest = i === trend.length - 1;
          const heightPct = (week.value / max) * 100;

          return (
            <div key={week.label} className="flex flex-1 flex-col items-center gap-1.5">
              {/* 값 레이블 */}
              <span
                className={`text-[11px] font-bold ${
                  isLatest ? "text-[#ff4c5b]" : "text-[#94a3b8]"
                }`}
              >
                {week.value}
              </span>

              {/* 바 */}
              <div className="relative w-full overflow-hidden rounded-t-xl" style={{ height: "96px" }}>
                <div
                  className={`absolute bottom-0 w-full rounded-t-xl transition-all duration-700 ${
                    isLatest
                      ? "bg-[#ff4c5b]"
                      : i === trend.length - 2
                      ? "bg-[#ffb3bb]"
                      : "bg-[#f0f0f0]"
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>

              {/* 주 레이블 */}
              <span
                className={`text-[10px] font-semibold ${
                  isLatest ? "text-[#ff4c5b]" : "text-[#94a3b8]"
                }`}
              >
                {week.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
