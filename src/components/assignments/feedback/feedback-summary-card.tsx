import type { AssignmentFeedback } from "@/types/assignments";

interface Props {
  feedback: AssignmentFeedback;
}

export function FeedbackSummaryCard({ feedback }: Props) {
  const { score, totalScore, accuracy, totalQuestions, correctCount, incorrectCount } = feedback;

  return (
    <div className="overflow-hidden rounded-3xl shadow-[0_4px_24px_rgba(17,24,39,0.15)]">
      {/* 어두운 상단 */}
      <div className="bg-[#1a1a1a] px-5 pb-6 pt-5">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-semibold text-emerald-400">자동채점 완료</span>
          </div>
          <span className="text-[11px] text-white/40">{feedback.submittedAt}</span>
        </div>

        <p className="mb-4 line-clamp-2 text-[13px] leading-snug text-white/60">
          {feedback.assignmentTitle}
        </p>

        <div className="flex items-end justify-between">
          <div>
            <p className="mb-1 text-[10px] font-semibold text-white/30">점수</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[52px] font-extrabold leading-none text-[#ffe15b]">
                {score}
              </span>
              <span className="mb-1 text-[14px] text-white/40">/ {totalScore}</span>
            </div>
          </div>
          <div className="mb-1 text-right">
            <p className="mb-1 text-[10px] font-semibold text-white/30">정답률</p>
            <p className="text-[30px] font-bold leading-none text-[#ffe15b]">{accuracy}%</p>
          </div>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${accuracy}%`, background: "linear-gradient(90deg, #ff4c5b 0%, #ffe15b 100%)" }}
          />
        </div>
        <p className="mt-2 text-[11px] text-white/35">전체 {totalQuestions}문항 기준 정답률</p>
      </div>

      {/* 하단 통계 */}
      <div className="grid grid-cols-3 divide-x divide-[#e5e7eb] bg-white">
        {[
          { label: "총 문항",   value: totalQuestions, colorClass: "text-[#171717]"   },
          { label: "맞은 문제", value: correctCount,   colorClass: "text-emerald-600" },
          { label: "틀린 문제", value: incorrectCount, colorClass: "text-[#ff4c5b]"   },
        ].map(({ label, value, colorClass }) => (
          <div key={label} className="py-4 text-center">
            <p className="text-[11px] text-[#94a3b8]">{label}</p>
            <p className={`mt-0.5 text-[20px] font-bold ${colorClass}`}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
