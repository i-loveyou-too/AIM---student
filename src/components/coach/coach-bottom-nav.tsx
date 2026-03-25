"use client";

import Link from "next/link";
import { BookOpen, Bot, BarChart3, Library } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/planner/today", label: "학습하기", icon: BookOpen },
  { href: "/coach",         label: "AI 코치",  icon: Bot },
  { href: "/reports",       label: "학습리포트", icon: BarChart3 },
  { href: "/assignments",   label: "서재",     icon: Library },
];

export function CoachBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e8e8e8] bg-white">
      <div className="mx-auto w-full max-w-[430px] px-2 pb-[calc(env(safe-area-inset-bottom)+2px)] pt-1">
        <ul className="grid grid-cols-4 gap-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex flex-col items-center justify-center gap-0.5 py-1"
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                      active ? "bg-[#ff4c5b] text-white" : "text-[#94a3b8]",
                    )}
                  >
                    <Icon className="h-[16px] w-[16px]" />
                  </span>
                  <span
                    className={cn(
                      "text-[9px] font-semibold leading-none transition-colors",
                      active ? "text-[#ff4c5b]" : "text-[#94a3b8]",
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
