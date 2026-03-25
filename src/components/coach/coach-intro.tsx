interface Props {
  message: string;
}

export function CoachIntro({ message }: Props) {
  const lines = message.split("\n");
  return (
    <div className="px-1 pt-2">
      <h2 className="text-[24px] font-extrabold leading-[1.3] tracking-[-0.04em] text-[#171717]">
        {lines.map((line, i) => (
          <span key={i}>
            {line}
            {i < lines.length - 1 && <br />}
          </span>
        ))}
      </h2>
    </div>
  );
}
