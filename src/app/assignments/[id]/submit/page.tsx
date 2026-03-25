"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { AssignmentSubmitHeader } from "@/components/assignments/submission/assignment-submit-header";
import { SubmissionMethodTabs } from "@/components/assignments/submission/submission-method-tabs";
import { OCRUploadPanel } from "@/components/assignments/submission/ocr-upload-panel";
import { DirectCheckPanel } from "@/components/assignments/submission/direct-check-panel";
import { SubmissionGuideCard } from "@/components/assignments/submission/submission-guide-card";
import { SubmissionSuccessCard } from "@/components/assignments/submission/submission-success-card";
import {
  mockAssignment,
  mockDirectCheckQuestions,
} from "@/lib/mock-data/assignments-submission";
import type { SubmissionMethod } from "@/types/assignments";

type SubmitState = "idle" | "submitting" | "success";

function formatSubmitTime(): string {
  const now = new Date();
  const h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, "0");
  const period = h < 12 ? "오전" : "오후";
  const hour12 = h % 12 || 12;
  return `${now.getFullYear()}. ${now.getMonth() + 1}. ${now.getDate()}  ${period} ${hour12}:${m}`;
}

export default function SubmitPage({ params }: { params: { id: string } }) {
  const [activeMethod, setActiveMethod] = useState<SubmissionMethod>("ocr");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submittedAt, setSubmittedAt] = useState("");

  const handleSubmit = async () => {
    setSubmittedAt(formatSubmitTime());
    setSubmitState("submitting");
    await new Promise((r) => setTimeout(r, 1600));
    setSubmitState("success");
  };

  if (submitState === "success") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-[430px] px-4 pt-2 pb-28">
          <SubmissionSuccessCard
            assignmentId={params.id}
            assignmentTitle={mockAssignment.title}
            submittedAt={submittedAt}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] px-4 pt-2 pb-28">

        {/* 상단 바 */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Link
              href="/assignments"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#94a3b8] shadow-sm active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-[16px] font-bold text-[#171717]">숙제 제출</h1>
          </div>
          <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#94a3b8] shadow-sm active:scale-95">
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        <AssignmentSubmitHeader assignment={mockAssignment} />

        <div className="mt-4">
          <SubmissionMethodTabs activeMethod={activeMethod} onChange={setActiveMethod} />
        </div>

        <div className="mt-4">
          {activeMethod === "ocr" ? (
            <OCRUploadPanel />
          ) : (
            <DirectCheckPanel questions={mockDirectCheckQuestions} />
          )}
        </div>

        <div className="mt-4">
          <SubmissionGuideCard method={activeMethod} />
        </div>

        <button
          onClick={handleSubmit}
          disabled={submitState === "submitting"}
          className={cn(
            "mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl text-[15px] font-bold text-white transition-all active:scale-[0.98]",
            submitState === "submitting"
              ? "bg-[#ff4c5b]/60"
              : "bg-[#ff4c5b] shadow-[0_4px_16px_rgba(255,76,91,0.35)] hover:bg-[#e83d4e]",
          )}
        >
          {submitState === "submitting" ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              제출 중...
            </>
          ) : (
            "숙제 제출하기"
          )}
        </button>

      </div>
    </div>
  );
}
