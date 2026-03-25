import type { SubjectProgress } from "@/lib/mock-data/planner-curriculum";

interface Props {
  subjects: SubjectProgress[];
}

const SUBJECT_COLORS: Record<string, string> = {
  수학: "bg-[#fff0f2] text-[#ff4c5b]",
  영어: "bg-[#eff6ff] text-[#3b82f6]",
  국어: "bg-[#f0fdf4] text-emerald-600",
  과학: "bg-[#fefce8] text-[#ca8a04]",
  한국사: "bg-[#f5f3ff] text-[#7c3aed]",
};

const BAR_COLORS: Record<string, string> = {
  수학: "bg-[#ff4c5b]",
  영어: "bg-[#3b82f6]",
  국어: "bg-emerald-500",
  과학: "bg-[#fbbf24]",
  한국사: "bg-[#7c3aed]",
};

export function SubjectProgressStrip({ subjects }: Props) {
  return (
    <section>
      <h2 className="mb-3 px-1 text-[16px] font-bold text-[#171717]">학원별 진도 현황</h2>

      <div className="space-y-2.5">
        {subjects.map((s) => {
          const badgeClass = SUBJECT_COLORS[s.subject] ?? "bg-[#f3f4f6] text-[#94a3b8]";
          const barClass = BAR_COLORS[s.subject] ?? "bg-[#94a3b8]";

          return (
            <div
              key={s.subject}
              className="flex items-center gap-4 rounded-2xl border border-[#e5e7eb] bg-white px-4 py-3.5"
            >
              {/* 과목 배지 */}
              <span className={`shrink-0 rounded-xl px-2.5 py-1.5 text-[12px] font-bold ${badgeClass}`}>
                {s.subject}
              </span>

              {/* 학원 + 단원 + 바 */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[11px] text-[#94a3b8]">{s.academy}</p>
                  <span className="shrink-0 text-[12px] font-bold text-[#171717]">{s.percent}%</span>
                </div>
                <p className="mt-0.5 truncate text-[13px] font-semibold text-[#171717]">{s.currentUnit}</p>
                {s.currentRange && (
                  <p className="mt-0.5 truncate text-[11px] text-[#94a3b8]">{s.currentRange}</p>
                )}
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#f0f0f0]">
                  <div
                    className={`h-full rounded-full ${barClass}`}
                    style={{ width: `${s.percent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
