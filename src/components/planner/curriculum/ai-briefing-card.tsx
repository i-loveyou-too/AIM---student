interface Props {
  text: string;
}

export function AIBriefingCard({ text }: Props) {
  return (
    <div className="flex gap-3.5 rounded-3xl bg-[#ffe15b] px-4 py-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/50 text-[20px]">
        🤖
      </div>

      <div>
        <p className="text-[11px] font-bold tracking-[0.06em] text-[#5c4a00]">AI 브리핑</p>
        <p className="mt-1 text-[13px] leading-relaxed text-[#3a2e00]">{text}</p>
      </div>
    </div>
  );
}
