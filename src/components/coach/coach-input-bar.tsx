"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function CoachInputBar() {
  const [value, setValue] = useState("");

  const handleSend = () => {
    if (!value.trim()) return;
    setValue("");
  };

  return (
    <div className="fixed inset-x-0 bottom-[52px] z-40 border-t border-[#f0d9de] bg-white px-4 py-3 shadow-[0_-8px_24px_rgba(15,23,42,0.06)]">
      <div className="mx-auto flex w-full max-w-[430px] items-center gap-2.5 rounded-[24px] border border-[#f5d7dc] bg-[#fff7f8] px-3 py-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff0f2] text-[13px] font-bold text-[#ff4c5b]">
          AI
        </div>

        <div className="flex flex-1 items-center gap-2 rounded-full border border-[#f0d9de] bg-white px-4 py-2.5">
          <input
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && handleSend()}
            placeholder="AI 코치에게 궁금한 점을 물어보세요"
            className="flex-1 bg-transparent text-[13px] text-[#171717] outline-none placeholder:text-[#c0ccd8]"
          />
          <button
            onClick={handleSend}
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
              value.trim()
                ? "bg-[#ff4c5b] text-white shadow-[0_2px_8px_rgba(255,76,91,0.3)]"
                : "bg-[#e5e7eb] text-[#94a3b8]"
            }`}
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
