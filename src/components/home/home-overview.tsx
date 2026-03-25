import { AIGuideCard } from "@/components/home/ai-guide-card";
import { DashboardHeader } from "@/components/home/dashboard-header";
import { ExamCountdownCard } from "@/components/home/exam-countdown-card";
import { GreetingSection } from "@/components/home/greeting-section";
import { RecentActivityList } from "@/components/home/recent-activity-list";
import { TodayFocusCard } from "@/components/home/today-focus-card";
import { TodayPlanList } from "@/components/home/today-plan-list";
import { WeakTopicChips } from "@/components/home/weak-topic-chips";
import { WeeklyStatsCards } from "@/components/home/weekly-stats-cards";
import { homeDashboardData } from "@/lib/mock-data/home-dashboard";

export function HomeOverview() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] px-4 pb-28 pt-4">
        <div className="space-y-8">
          <DashboardHeader
            serviceName={homeDashboardData.serviceName}
            studentName={homeDashboardData.studentName}
          />
          <GreetingSection
            title={homeDashboardData.greetingTitle}
            accent={homeDashboardData.greetingAccent}
          />
          <TodayFocusCard focus={homeDashboardData.todayFocus} />
          <ExamCountdownCard exam={homeDashboardData.examCountdown} />
          <AIGuideCard guide={homeDashboardData.aiGuide} />
<TodayPlanList plans={homeDashboardData.todayPlans} />
          <WeeklyStatsCards stats={homeDashboardData.weeklyStats} />
          <WeakTopicChips topics={homeDashboardData.weakTopics} />
          <RecentActivityList activities={homeDashboardData.recentActivities} />
        </div>
      </div>
    </div>
  );
}
