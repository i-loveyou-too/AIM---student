"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Question } from "@/types/assignments";

const CONFIDENCE_OPTIONS = [
  { emoji: "😊", label: "자신 있음" },
  { emoji: "😐", label: "보통" },
  { emoji: "😮‍💨", label: "어려웠음" },
];

interface Props {
  questions: Question[];
}

export function DirectCheckPanel({ questions }: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [confidence, setConfidence] = useState<Record<string, number>>({});

  const objectiveQuestions = questions.filter((q) => q.type === "objective");
  const subjectiveQuestions = questions.filter((q) => q.type === "subjective");

  const toggleAnswer = (id: string, choice: number) => {
    setAnswers((prev) => {
      const next = { ...prev };
      if (next[id] === choice) delete next[id];
      else next[id] = choice;
      return next;
    });
  };

  const toggleConfidence = (id: string, idx: number) => {
    setConfidence((prev) => {
      const next = { ...prev };
      if (next[id] === idx) delete next[id];
      else next[id] = idx;
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {objectiveQuestions.map((q) => (
        <div
          key={q.id}
          className="rounded-3xl bg-white px-5 py-4 shadow-[0_2px_12px_rgba(17,24,39,0.06)]"
        >
          <div className="flex items-start gap-4">
            <span className="mt-0.5 text-[28px] font-extrabold leading-none text-[#171717]">
              {String(q.number).padStart(2, "0")}
            </span>

            <div className="flex-1 space-y-3">
              <div className="flex gap-2">
                {CONFIDENCE_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.label}
                    onClick={() => toggleConfidence(q.id, idx)}
                    className={cn(
                      "flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all",
                      confidence[q.id] === idx
                        ? "border-[#ff4c5b] bg-[#ff4c5b] text-white"
                        : "border-[#e5e7eb] bg-white text-[#94a3b8]",
                    )}
                  >
                    <span>{opt.emoji}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {([1, 2, 3, 4, 5] as const).map((choice) => {
                  const selected = answers[q.id] === choice;
                  return (
                    <button
                      key={choice}
                      onClick={() => toggleAnswer(q.id, choice)}
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border-2 text-[14px] font-bold transition-all active:scale-95",
                        selected
                          ? "border-[#ff4c5b] bg-[#ff4c5b] text-white shadow-sm"
                          : "border-[#e5e7eb] bg-white text-[#94a3b8]",
                      )}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ))}

      {subjectiveQuestions.map((q) => (
        <div
          key={q.id}
          className="rounded-3xl bg-white px-5 py-4 shadow-[0_2px_12px_rgba(17,24,39,0.06)]"
        >
          <div className="flex items-start gap-4">
            <span className="mt-0.5 text-[28px] font-extrabold leading-none text-[#171717]">
              {String(q.number).padStart(2, "0")}
            </span>

            <div className="flex-1 space-y-3">
              <div className="flex gap-2">
                {CONFIDENCE_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.label}
                    onClick={() => toggleConfidence(q.id, idx)}
                    className={cn(
                      "flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all",
                      confidence[q.id] === idx
                        ? "border-[#ff4c5b] bg-[#ff4c5b] text-white"
                        : "border-[#e5e7eb] bg-white text-[#94a3b8]",
                    )}
                  >
                    <span>{opt.emoji}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {(["풀었어요", "헷갈렸어요", "못 풀었어요"] as const).map((status, idx) => {
                  const selected = answers[q.id] === idx + 10;
                  return (
                    <button
                      key={status}
                      onClick={() => toggleAnswer(q.id, selected ? -1 : idx + 10)}
                      className={cn(
                        "flex-1 rounded-2xl border py-2 text-[11px] font-semibold transition-all",
                        selected
                          ? "border-[#ff4c5b] bg-[#ff4c5b] text-white"
                          : "border-[#e5e7eb] bg-white text-[#94a3b8]",
                      )}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
