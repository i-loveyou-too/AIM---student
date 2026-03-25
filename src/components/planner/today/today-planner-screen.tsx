import { AIBriefingCard } from "@/components/planner/today/ai-briefing-card";
import { CarryoverAlertCard } from "@/components/planner/today/carryover-alert-card";
import { PriorityTaskList } from "@/components/planner/today/priority-task-list";
import { TodayActionBar } from "@/components/planner/today/today-action-bar";
import { TodayHeader } from "@/components/planner/today/today-header";
import { TodayOverviewCard } from "@/components/planner/today/today-overview-card";
import { TodaySummaryHero } from "@/components/planner/today/today-summary-hero";
import { TodayTaskList } from "@/components/planner/today/today-task-list";
import { plannerTodayData } from "@/lib/mock-data/planner-today";

export function TodayPlannerScreen() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] px-4 pb-28 pt-4">
        <div className="space-y-7">
          <TodayHeader title={plannerTodayData.title} />
          <TodaySummaryHero
            dateLabel={plannerTodayData.dateLabel}
            summary={plannerTodayData.summary}
          />
          <AIBriefingCard
            eyebrow={plannerTodayData.aiBriefingEyebrow}
            briefing={plannerTodayData.aiBriefing}
          />
          <TodayOverviewCard
            eyebrow={plannerTodayData.focusEyebrow}
            title={plannerTodayData.focusTitle}
            examLabel={plannerTodayData.examLabel}
            examDday={plannerTodayData.examDday}
            metrics={plannerTodayData.overviewMetrics}
          />
          <PriorityTaskList tasks={plannerTodayData.priorityTasks} />
          <TodayTaskList tasks={plannerTodayData.tasks} />
          {plannerTodayData.carryoverAlert ? (
            <CarryoverAlertCard alert={plannerTodayData.carryoverAlert} />
          ) : null}
          <TodayActionBar actions={plannerTodayData.actions} />
        </div>
      </div>
    </div>
  );
}
