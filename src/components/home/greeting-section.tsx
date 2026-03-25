type GreetingSectionProps = {
  title: string;
  accent: string;
};

export function GreetingSection({ title, accent }: GreetingSectionProps) {
  const accentLines = accent.split("\n");

  return (
    <section className="px-1 pt-3">
      <h1 className="text-[24px] font-extrabold tracking-[-0.04em] text-[#161616]">{title}</h1>
      <p className="mt-2 max-w-[15ch] text-[25px] font-extrabold leading-[1.2] tracking-[-0.05em] text-[#ff4c5b]">
        {accentLines.map((line, index) => (
          <span key={line}>
            {line}
            {index < accentLines.length - 1 && <br />}
          </span>
        ))}{" "}
        <span className="inline-block align-[0.04em]">{"\uD83D\uDE80"}</span>
      </p>
    </section>
  );
}
