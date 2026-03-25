import { Sparkles } from "lucide-react";

type AIBriefingCardProps = {
  eyebrow: string;
  briefing: string;
};

export function AIBriefingCard({ eyebrow, briefing }: AIBriefingCardProps) {
  return (
    <section className="rounded-[32px] bg-[linear-gradient(135deg,#ff4658_0%,#ff5d63_55%,#ff6c72_100%)] px-6 py-7 text-white shadow-[0_24px_40px_rgba(255,76,91,0.22)]">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/18">
          <Sparkles className="h-5 w-5 fill-white text-white" />
        </div>
        <div>
          <p className="text-[12px] font-bold tracking-[0.16em] text-white/90">{eyebrow}</p>
          <p className="mt-2 text-[16px] font-bold leading-8 tracking-[-0.03em] text-white">
            {briefing}
          </p>
        </div>
      </div>
    </section>
  );
}
