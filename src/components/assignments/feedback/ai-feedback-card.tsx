import type { AIFeedback } from "@/types/assignments";

interface Props {
  aiFeedback: AIFeedback;
}

const SECTIONS: { key: keyof AIFeedback; label: string; icon: string }[] = [
  { key: "overall",             label: "종합 분석",   icon: "💡" },
  { key: "mistakePattern",      label: "실수 패턴",   icon: "🔍" },
  { key: "likelyCause",         label: "원인 분석",   icon: "🧠" },
  { key: "focusRecommendation", label: "집중 포인트", icon: "🎯" },
];

export function AIFeedbackCard({ aiFeedback }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
      {/* 헤더 */}
      <div className="flex items-center gap-3 bg-[#2A2220] px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
          <span className="text-base">✨</span>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-white/40">AI 학습 코치</p>
          <p className="text-[14px] font-bold text-white">맞춤 피드백</p>
        </div>
      </div>

      {/* 섹션 목록 */}
      <div className="bg-[#2A2220]">
        {SECTIONS.map(({ key, label, icon }, i) => (
          <div
            key={key}
            className={
              i < SECTIONS.length - 1
                ? "border-b border-white/[0.07] px-5 py-4"
                : "px-5 pb-5 pt-4"
            }
          >
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-white/40">
              <span>{icon}</span>
              <span>{label}</span>
            </p>
            <p className="text-[13px] leading-relaxed text-white/85">{aiFeedback[key]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
