import { Sparkles } from "lucide-react";

interface Props {
  message: string;
}

export function CarryoverAlertCard({ message }: Props) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl bg-[#fff0f2] px-4 py-3.5">
      <Sparkles className="h-4 w-4 shrink-0 text-[#ff4c5b]" />
      <p className="text-[13px] font-semibold leading-snug text-[#ff4c5b]">{message}</p>
    </div>
  );
}
