import type { SubmissionMethod } from "@/types/assignments";
import { Sparkles } from "lucide-react";

interface Props {
  method: SubmissionMethod;
}

const GUIDE: Record<SubmissionMethod, { title: string; items: string[] }> = {
  ocr: {
    title: "OCR 자동 분석",
    items: [
      "문제지를 밝은 곳에서 선명하게 찍어주세요",
      "AI가 답을 자동으로 인식해 채점 결과에 반영해요",
      "여러 장 업로드가 가능해요",
    ],
  },
  direct: {
    title: "직접 입력 분석",
    items: [
      "각 문항의 답을 번호 버튼으로 선택해요",
      "자신감 배지를 체크하면 AI 분석이 더 정확해져요",
      "모든 문항 입력 후 제출할 수 있어요",
    ],
  },
};

export function SubmissionGuideCard({ method }: Props) {
  const guide = GUIDE[method];

  return (
    <div className="rounded-3xl bg-[#1a1a1a] px-5 py-5">
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ffe15b]">
          <Sparkles className="h-3.5 w-3.5 text-[#5c4a00]" />
        </div>
        <span className="text-[11px] font-bold tracking-[0.08em] text-white/40">
          AI SMART ANALYSIS
        </span>
      </div>
      <p className="text-[15px] font-bold text-white">{guide.title}</p>
      <ul className="mt-3 space-y-2">
        {guide.items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[12px] leading-relaxed text-white/50">
            <span className="mt-0.5 shrink-0 font-bold text-[#ffe15b]">·</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
