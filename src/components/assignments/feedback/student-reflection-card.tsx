"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

type ReflectionValue = "이해됐어요" | "다시 설명 필요해요" | "선생님께 질문할래요";

const REFLECTION_OPTIONS: {
  value: ReflectionValue;
  emoji: string;
  desc: string;
}[] = [
  {
    value: "이해됐어요",
    emoji: "😊",
    desc: "피드백 내용을 이해하고 다음에 반영할게요",
  },
  {
    value: "다시 설명 필요해요",
    emoji: "🤔",
    desc: "조금 더 자세한 설명이 있으면 좋겠어요",
  },
  {
    value: "선생님께 질문할래요",
    emoji: "🙋",
    desc: "선생님과 직접 확인하고 싶어요",
  },
];

export function StudentReflectionCard() {
  const [selected, setSelected] = useState<ReflectionValue | null>(null);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (selected) setSaved(true);
  };

  if (saved) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <p className="text-2xl">✅</p>
        <p className="mt-2 text-sm font-bold text-emerald-700">반응이 저장됐어요</p>
        <p className="mt-1 text-xs text-emerald-600">선생님에게도 전달될 예정이에요.</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border/60 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-primary" />
        <p className="text-sm font-bold text-text">피드백 반응 남기기</p>
      </div>

      <div className="space-y-2">
        {REFLECTION_OPTIONS.map(({ value, emoji, desc }) => (
          <button
            key={value}
            onClick={() => setSelected((prev) => (prev === value ? null : value))}
            className={cn(
              "flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all active:scale-[0.99]",
              selected === value
                ? "border-primary bg-soft text-primary"
                : "border-border bg-white hover:bg-soft/60",
            )}
          >
            <span className="text-xl">{emoji}</span>
            <div>
              <p
                className={cn(
                  "text-sm font-semibold",
                  selected === value ? "text-primary" : "text-text",
                )}
              >
                {value}
              </p>
              <p className="text-xs text-muted">{desc}</p>
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={handleSave}
        disabled={!selected}
        className="mt-4 flex h-11 w-full items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        저장하기
      </button>
    </div>
  );
}
