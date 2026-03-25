import Link from "next/link";
import { AlertCircle, Clock } from "lucide-react";
import type { ReminderItem } from "@/lib/mock-data/coach";

interface Props {
  item: ReminderItem;
}

export function ReminderCard({ item }: Props) {
  const isUrgent = item.type === "urgent";

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition active:scale-[0.99] ${
        isUrgent
          ? "bg-[#fff0f2] border border-[#ffd0d5]"
          : "bg-white border border-[#e5e7eb]"
      }`}
    >
      {/* 아이콘 */}
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          isUrgent ? "bg-[#ff4c5b]" : "bg-[#f3f4f6]"
        }`}
      >
        {isUrgent ? (
          <AlertCircle className="h-5 w-5 text-white" />
        ) : (
          <Clock className="h-5 w-5 text-[#94a3b8]" />
        )}
      </div>

      {/* 텍스트 */}
      <div className="min-w-0 flex-1">
        <p
          className={`text-[14px] font-bold leading-snug ${
            isUrgent ? "text-[#171717]" : "text-[#171717]"
          }`}
        >
          {item.message}
        </p>
        <p
          className={`mt-0.5 text-[12px] font-medium ${
            isUrgent ? "text-[#ff4c5b]" : "text-[#94a3b8]"
          }`}
        >
          {item.detail}
        </p>
      </div>
    </Link>
  );
}
