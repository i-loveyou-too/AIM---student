"use client";

import Link from "next/link";
import { BarChart3, BookOpen, ClipboardList, Home, Bot, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ASSIGNMENTS_HREF = "/assignments";

export function MobileBottomNav() {
  const pathname = usePathname();
  const mobileNavigation = [
    { href: "/home",          shortLabel: "\uD648",       icon: Home },
    { href: "/planner",       shortLabel: "\uD559\uC2B5", icon: BookOpen },
    { href: "/coach",         shortLabel: "\ucf54\uce58",  icon: Bot },
    { href: ASSIGNMENTS_HREF, shortLabel: "\uACFC\uC81C", icon: ClipboardList },
    { href: "/reports",       shortLabel: "\uC9C4\uB3C4", icon: BarChart3 },
    { href: "/profile",       shortLabel: "\uD504\uB85C\uD544", icon: UserRound },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e8e8e8] bg-white lg:hidden">
      <div className="mx-auto w-full max-w-[430px] px-2 pb-[calc(env(safe-area-inset-bottom)+2px)] pt-1">
        <ul className="grid grid-cols-6 gap-0">
          {mobileNavigation.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/planner"
                ? pathname === "/planner" || pathname.startsWith("/planner/")
                : item.href === ASSIGNMENTS_HREF
                  ? pathname === "/assignments" || pathname.startsWith("/assignments/")
                  : item.href === "/coach"
                    ? pathname === "/coach" || pathname.startsWith("/coach/")
                    : pathname === item.href;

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
                    {item.shortLabel}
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
