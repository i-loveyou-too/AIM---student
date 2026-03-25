import type { QuestionResult } from "@/types/assignments";
import { cn } from "@/lib/utils";

interface Props {
  results: QuestionResult[];
}

function ResultBadge({ isCorrect }: { isCorrect: boolean | "unclear" }) {
  if (isCorrect === true) {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">
        ✓
      </span>
    );
  }
  if (isCorrect === false) {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-500">
        ✗
      </span>
    );
  }
  // unclear
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-600">
      ?
    </span>
  );
}

export function QuestionResultList({ results }: Props) {
  const correct   = results.filter((r) => r.isCorrect === true).length;
  const incorrect = results.filter((r) => r.isCorrect === false).length;
  const unclear   = results.filter((r) => r.isCorrect === "unclear").length;

  return (
    <div className="rounded-3xl border border-border/60 bg-white p-5 shadow-card">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-bold text-text">문항별 결과</p>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="font-semibold text-emerald-600">맞음 {correct}</span>
          <span className="text-border">·</span>
          <span className="font-semibold text-rose-500">틀림 {incorrect}</span>
          {unclear > 0 && (
            <>
              <span className="text-border">·</span>
              <span className="font-semibold text-amber-600">검토 {unclear}</span>
            </>
          )}
        </div>
      </div>

      <div className="space-y-2">
        {results.map((result) => {
          const isWrong = result.isCorrect === false;
          const isUnclear = result.isCorrect === "unclear";

          return (
            <div
              key={result.number}
              className={cn(
                "rounded-2xl border p-3.5",
                result.isCorrect === true
                  ? "border-emerald-100 bg-emerald-50/40"
                  : isWrong
                    ? "border-rose-100 bg-rose-50/40"
                    : "border-amber-100 bg-amber-50/40",
              )}
            >
              <div className="flex items-start gap-3">
                {/* Number + result icons */}
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-text shadow-sm">
                    {result.number}
                  </span>
                  <ResultBadge isCorrect={result.isCorrect} />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-xs text-muted">{result.topic}</span>
                    {/* Wrong answer diff */}
                    {isWrong && result.selectedAnswer && result.correctAnswer && (
                      <span className="text-xs text-rose-500">
                        선택 {result.selectedAnswer} → 정답 {result.correctAnswer}
                      </span>
                    )}
                    {isUnclear && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                        검토 필요
                      </span>
                    )}
                  </div>
                  {/* Hint for wrong/unclear */}
                  {result.hint && (result.isCorrect === false || isUnclear) && (
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{result.hint}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
