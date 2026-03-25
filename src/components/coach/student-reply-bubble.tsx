interface Props {
  text: string;
  timestamp: string;
}

export function StudentReplyBubble({ text, timestamp }: Props) {
  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="max-w-[78%] rounded-2xl rounded-tr-sm bg-[#ff4c5b] px-4 py-3 shadow-[0_4px_10px_rgba(255,76,91,0.18)]">
        <p className="text-[14px] font-semibold text-white">{text}</p>
      </div>
      <p className="pr-1 text-[11px] text-[#94a3b8]">{timestamp}</p>
    </div>
  );
}
