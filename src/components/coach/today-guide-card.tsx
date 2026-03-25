interface Props {
  eyebrow: string;
  message: string;
  highlight: string;
  contextNote: string;
}

export function TodayGuideCard({ eyebrow, message, highlight, contextNote }: Props) {
  const parts = message.split(highlight);

  return (
    <div className="rounded-3xl border border-[#e5e7eb] bg-white p-5 shadow-[0_2px_16px_rgba(17,24,39,0.07)]">
      <span className="inline-block rounded-full bg-[#ffe15b] px-3 py-1 text-[10px] font-bold tracking-widest text-[#7c6200]">
        {eyebrow}
      </span>

      <p className="mt-3 text-[18px] font-extrabold leading-[1.4] tracking-[-0.03em] text-[#171717]">
        {parts[0]}
        <span className="text-[#ff4c5b]">{highlight}</span>
        {parts[1]}
      </p>

      <div className="mt-4 flex items-center gap-2.5 border-t border-[#f0f0f0] pt-3.5">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-[10px] font-bold text-white">
          AI
        </div>
        <p className="text-[12px] font-medium text-[#94a3b8]">{contextNote}</p>
      </div>
    </div>
  );
}
