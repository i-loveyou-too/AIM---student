import Link from "next/link";
import { ChevronLeft, Search, Bell } from "lucide-react";
import { ExamHeroCard } from "@/components/planner/curriculum/exam-hero-card";
import { AIBriefingCard } from "@/components/planner/curriculum/ai-briefing-card";
import { CarryoverAlertCard } from "@/components/planner/curriculum/carryover-alert-card";
import { SubjectProgressStrip } from "@/components/planner/curriculum/subject-progress-strip";
import { RoadmapTimeline } from "@/components/planner/curriculum/roadmap-timeline";
import { curriculumData } from "@/lib/mock-data/planner-curriculum";

export function CurriculumOverview() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] px-4 pb-28 pt-4">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Link
              href="/home"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#94a3b8] shadow-sm active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-[16px] font-bold text-[#171717]">학습 계획</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#94a3b8] shadow-sm">
              <Search className="h-4 w-4" />
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#94a3b8] shadow-sm">
              <Bell className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="px-1">
            <p className="text-[11px] font-bold tracking-[0.1em] text-[#ff4c5b]">
              STUDY ROADMAP
            </p>
            <h2 className="mt-1.5 text-[22px] font-extrabold leading-tight tracking-[-0.03em] text-[#171717]">
              시험일까지 남은 시간에 맞춰
              <br />
              학습 계획을 정리해요
            </h2>
          </div>

          <ExamHeroCard exam={curriculumData.exam} />
          <AIBriefingCard text={curriculumData.aiBriefing} />
          <CarryoverAlertCard message={curriculumData.carryoverMessage} />
          <SubjectProgressStrip subjects={curriculumData.subjectProgress} />
          <RoadmapTimeline stages={curriculumData.roadmapStages} />
        </div>
      </div>
    </div>
  );
}
