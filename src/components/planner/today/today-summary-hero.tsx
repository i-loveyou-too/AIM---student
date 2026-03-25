type TodaySummaryHeroProps = {
  dateLabel: string;
  summary: string;
};

export function TodaySummaryHero({ dateLabel, summary }: TodaySummaryHeroProps) {
  return (
    <section className="px-1">
      <p className="text-[13px] font-semibold tracking-[0.04em] text-[#8da0ba]">{dateLabel}</p>
      <h2 className="mt-3 whitespace-pre-line text-[28px] font-extrabold leading-[1.22] tracking-[-0.06em] text-[#111111]">
        {summary}
      </h2>
    </section>
  );
}
