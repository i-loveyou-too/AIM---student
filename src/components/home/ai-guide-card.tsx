import Link from "next/link";
import { Sparkles } from "lucide-react";
import type { DashboardGuide } from "@/types/student";

type AIGuideCardProps = {
  guide: DashboardGuide;
};

export function AIGuideCard({ guide }: AIGuideCardProps) {
  return (
    <Link
      href={guide.href}
      className="block rounded-r-[32px] rounded-l-[6px] border-l-4 border-[#f0c71f] bg-[linear-gradient(135deg,#fff5c9_0%,#fff0a5_100%)] px-5 py-5 shadow-[0_16px_32px_rgba(240,199,31,0.12)] transition active:scale-[0.99]"
    >
      <div className="flex items-center gap-2 text-[18px] font-bold tracking-[-0.03em] text-[#3a3020]">
        <Sparkles className="h-4 w-4 fill-[#6e5611] text-[#6e5611]" />
        <span>{guide.title}</span>
      </div>
      <p className="mt-3 text-[15px] leading-7 tracking-[-0.02em] text-[#2f261b]">
        {guide.segments.map((segment, index) => (
          <span
            key={`${segment.text}-${index}`}
            className={segment.highlight ? "rounded-[6px] bg-[#ffd84d] px-1 py-0.5 font-bold" : ""}
          >
            {segment.text}
          </span>
        ))}
      </p>
    </Link>
  );
}
