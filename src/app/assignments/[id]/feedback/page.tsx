import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { FeedbackSummaryCard } from "@/components/assignments/feedback/feedback-summary-card";
import { WeakTopicCard } from "@/components/assignments/feedback/weak-topic-card";
import { QuestionResultList } from "@/components/assignments/feedback/question-result-list";
import { AIFeedbackCard } from "@/components/assignments/feedback/ai-feedback-card";
import { NextActionCard } from "@/components/assignments/feedback/next-action-card";
import { StudentReflectionCard } from "@/components/assignments/feedback/student-reflection-card";
import { mockAssignmentFeedback } from "@/lib/mock-data/assignments-feedback";

export default function FeedbackPage({ params }: { params: { id: string } }) {
  // 실제 서비스에서는 params.id로 API 조회
  const feedback = mockAssignmentFeedback;

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] px-4 pt-2 pb-28">

        {/* 뒤로가기 + 페이지 제목 */}
        <div className="mb-4 flex items-center gap-2.5">
          <Link
            href="/assignments"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#94a3b8] shadow-sm active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-[16px] font-bold text-[#171717]">채점 결과</h1>
        </div>

        {/* 1. 결과 요약 (어두운 카드) */}
        <FeedbackSummaryCard feedback={feedback} />

        {/* 2. 취약 단원 */}
        <div className="mt-3">
          <WeakTopicCard weakTopics={feedback.weakTopics} />
        </div>

        {/* 3. 문항별 결과 */}
        <div className="mt-3">
          <QuestionResultList results={feedback.questionResults} />
        </div>

        {/* 4. AI 맞춤 피드백 */}
        <div className="mt-3">
          <AIFeedbackCard aiFeedback={feedback.aiFeedback} />
        </div>

        {/* 5. 다음 학습 제안 */}
        <div className="mt-3">
          <NextActionCard nextActions={feedback.nextActions} />
        </div>

        {/* 6. 나의 반응 */}
        <div className="mt-3">
          <StudentReflectionCard />
        </div>

      </div>
    </div>
  );
}
