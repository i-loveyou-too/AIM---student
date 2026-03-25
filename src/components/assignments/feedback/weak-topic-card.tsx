import type { WeakTopic } from "@/types/assignments";
import { TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  weakTopics: WeakTopic[];
}

const LEVEL_CONFIG: Record<
  WeakTopic["level"],
  { label: string; wrapBg: string; wrapBorder: string; textColor: string; badgeBg: string }
> = {
  high:   { label: "주의 필요", wrapBg: "bg-rose-50",   wrapBorder: "border-rose-200",   textColor: "text-rose-600",  badgeBg: "bg-rose-100 text-rose-600"   },
  medium: { label: "확인 필요", wrapBg: "bg-amber-50",  wrapBorder: "border-amber-200",  textColor: "text-amber-700", badgeBg: "bg-amber-100 text-amber-700" },
  low:    { label: "소폭 부족", wrapBg: "bg-soft",      wrapBorder: "border-border",     textColor: "text-muted",     badgeBg: "bg-soft text-muted"          },
};

export function WeakTopicCard({ weakTopics }: Props) {
  if (weakTopics.length === 0) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
        <p className="text-sm font-bold text-emerald-700">취약 단원 없음</p>
        <p className="mt-1 text-xs text-emerald-600">
          모든 단원에서 고른 실력을 보여줬어요. 잘했어요!
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border/60 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <TrendingDown className="h-4 w-4 text-rose-500" />
        <p className="text-sm font-bold text-text">취약 단원 분석</p>
        <span className="ml-auto rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-bold text-rose-500">
          {weakTopics.length}개
        </span>
      </div>

      <div className="space-y-3">
        {weakTopics.map((topic, i) => {
          const cfg = LEVEL_CONFIG[topic.level];
          return (
            <div key={i} className={cn("rounded-2xl border p-4", cfg.wrapBg, cfg.wrapBorder)}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-muted">{topic.subject}</span>
                    <span className="text-[11px] text-muted">·</span>
                    <span className="text-sm font-bold text-text">{topic.unit}</span>
                  </div>
                  <p className={cn("mt-1.5 text-xs leading-relaxed", cfg.textColor)}>
                    {topic.description}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold",
                    cfg.badgeBg,
                  )}
                >
                  {cfg.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
