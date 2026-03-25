import { reportData } from "@/lib/mock-data/reports";
import { ReportHeader } from "@/components/reports/report-header";
import { ReportPeriodToggle } from "@/components/reports/report-period-toggle";
import { WeeklySummaryCard } from "@/components/reports/weekly-summary-card";
import { PerformanceTrendCard } from "@/components/reports/performance-trend-card";
import { SubjectAnalysisList } from "@/components/reports/subject-analysis-list";
import { WeaknessSection } from "@/components/reports/weakness-section";
import { AIPatternCard } from "@/components/reports/ai-pattern-card";
import { NextStepCard } from "@/components/reports/next-step-card";

export function ReportsOverview() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] space-y-5 px-4 pb-28 pt-4">

        <ReportHeader />

        <ReportPeriodToggle />

        <WeeklySummaryCard summary={reportData.weekly} />

        <PerformanceTrendCard trend={reportData.trend} />

        <SubjectAnalysisList subjects={reportData.subjects} />

        <WeaknessSection weakHighlight={reportData.weakHighlight} />

        <AIPatternCard patterns={reportData.aiPatterns} />

        <NextStepCard nextStep={reportData.nextStep} />

      </div>
    </div>
  );
}
