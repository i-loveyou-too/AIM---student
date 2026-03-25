import { coachData } from "@/lib/mock-data/coach";
import { CoachHeader } from "@/components/coach/coach-header";
import { CoachIntro } from "@/components/coach/coach-intro";
import { TodayGuideCard } from "@/components/coach/today-guide-card";
import { ReminderList } from "@/components/coach/reminder-list";
import { AICoachingMessage } from "@/components/coach/ai-coaching-message";
import { StudentReplyBubble } from "@/components/coach/student-reply-bubble";
import { QuickActionChips } from "@/components/coach/quick-action-chips";
import { CoachInputBar } from "@/components/coach/coach-input-bar";

export function CoachOverview() {
  const data = coachData;

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] space-y-5 px-4 pb-36 pt-4">
        <CoachHeader />

        <CoachIntro message={data.introMessage} />

        <TodayGuideCard
          eyebrow={data.todayGuide.eyebrow}
          message={data.todayGuide.message}
          highlight={data.todayGuide.highlight}
          contextNote={data.todayGuide.contextNote}
        />

        <ReminderList reminders={data.reminders} />

        <section className="rounded-[30px] border border-[#ffe4e8] bg-[#fff7f8] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_10px_26px_rgba(15,23,42,0.05)]">
          <div className="mb-3 flex items-center justify-between px-1">
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#94a3b8]">
              COACH CHAT
            </p>
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#ff4c5b] shadow-sm">
              실시간 코칭
            </span>
          </div>

          <div className="space-y-4 rounded-[24px] border border-white/70 bg-[#fff1f3] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
            <AICoachingMessage
              segments={data.aiMessage.segments}
              timestamp={data.aiMessage.timestamp}
            />
            <StudentReplyBubble
              text={data.studentReply.text}
              timestamp={data.studentReply.timestamp}
            />
          </div>
        </section>

        <QuickActionChips actions={data.quickActions} />
      </div>

      <CoachInputBar />
    </div>
  );
}
