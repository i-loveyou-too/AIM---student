import type { WeakHighlight } from "@/lib/mock-data/reports";
import { Target, Sparkles } from "lucide-react";

interface Props {
  weakHighlight: WeakHighlight;
}

export function WeaknessSection({ weakHighlight }: Props) {
  const { concept, description, secondaryTopics } = weakHighlight;

  return (
    <section>
      <h2 className="mb-3 px-1 text-[16px] font-bold text-[#171717]">취약점 분석</h2>

      {/* 메인 전략 포인트 — 어두운 카드 */}
      <div className="overflow-hidden rounded-3xl bg-[#1a1a1a] p-5 shadow-[0_8px_32px_rgba(17,24,39,0.18)]">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ffe15b]">
            <Target className="h-4 w-4 text-[#171717]" />
          </div>
          <span className="text-[10px] font-bold tracking-widest text-[#ffe15b]">STRATEGY POINT</span>
        </div>

        <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-white">{concept}</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-white/60">{description}</p>

        {/* 구분선 */}
        <div className="my-4 h-px bg-white/10" />

        {/* 보조 취약 토픽 */}
        <div className="grid grid-cols-2 gap-3">
          {secondaryTopics.map((topic) => (
            <div key={topic.title} className="rounded-2xl bg-white/8 p-3.5" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="mb-1.5 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[#ffe15b]" />
                <span className="text-[10px] font-bold text-[#ffe15b]">{topic.tag}</span>
              </div>
              <p className="text-[14px] font-bold text-white">{topic.title}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-white/50">{topic.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
