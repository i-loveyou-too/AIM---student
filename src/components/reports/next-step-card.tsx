import Link from "next/link";
import type { NextStep } from "@/lib/mock-data/reports";

interface Props {
  nextStep: NextStep;
}

export function NextStepCard({ nextStep }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#e5e7eb] bg-white shadow-[0_2px_12px_rgba(17,24,39,0.05)]">
      <div className="px-5 pb-5 pt-5">
        <p className="mb-1 text-[10px] font-bold tracking-widest text-[#ff4c5b]">
          {nextStep.eyebrow}
        </p>
        <h3 className="text-[20px] font-extrabold tracking-[-0.03em] text-[#171717]">
          {nextStep.title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-[#94a3b8]">
          {nextStep.description}
        </p>

        <Link
          href={nextStep.ctaHref}
          className="mt-4 flex h-13 w-full items-center justify-center rounded-2xl bg-[#ff4c5b] py-3.5 text-[14px] font-bold text-white shadow-[0_4px_12px_rgba(255,76,91,0.3)] transition hover:bg-[#e83d4e] active:scale-[0.98]"
        >
          {nextStep.ctaLabel}
        </Link>
      </div>
    </div>
  );
}
