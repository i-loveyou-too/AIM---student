import type { AIMessageSegment } from "@/lib/mock-data/coach";

interface Props {
  segments: AIMessageSegment[];
  timestamp: string;
}

export function AICoachingMessage({ segments, timestamp }: Props) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff4c5b] text-[15px] font-bold text-white shadow-[0_4px_12px_rgba(255,76,91,0.2)]">
        AI
      </div>

      <div className="flex-1">
        <div className="rounded-2xl rounded-tl-sm border border-[#f4d8dd] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.06)]">
          <div className="space-y-2 text-[14px] leading-relaxed text-[#171717]">
            {segments.map((segment, index) => {
              if (segment.type === "text") {
                return (
                  <p key={index} className="whitespace-pre-line">
                    {segment.text}
                  </p>
                );
              }

              if (segment.type === "highlight") {
                return (
                  <p key={index}>
                    <span className="font-bold text-[#ff4c5b]">{segment.text}</span>
                  </p>
                );
              }

              if (segment.type === "bullets" && segment.items) {
                return (
                  <ul key={index} className="mt-1 space-y-2 pl-1">
                    {segment.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4c5b]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              return null;
            })}
          </div>
        </div>
        <p className="mt-1.5 pl-1 text-[11px] text-[#94a3b8]">{timestamp}</p>
      </div>
    </div>
  );
}
