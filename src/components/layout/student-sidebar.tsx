"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { studentNavigation } from "@/lib/constants/navigation";
import { studentProfile } from "@/lib/mock-data/student-app";
import { cn } from "@/lib/utils";

export function StudentSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-72 shrink-0 flex-col rounded-[30px] border border-border/80 bg-white/85 p-5 shadow-soft backdrop-blur lg:flex">
      <div className="rounded-[26px] border border-border/80 bg-soft p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white ring-1 ring-border">
            <Image
              src="/aim-on-logo.png"
              alt="Aim ON logo"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
              priority
            />
          </div>
          <div>
            <p className="text-2xl font-black leading-none tracking-[-0.03em] text-primary">
              Aim ON
            </p>
            <p className="mt-1 text-sm text-muted">
              {"\uD559\uC0DD \uD559\uC2B5 \uC571"}
            </p>
          </div>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-2">
        {studentNavigation.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition",
                active
                  ? "border-primary/20 bg-primary text-white shadow-card"
                  : "border-transparent bg-transparent text-text hover:border-border hover:bg-white",
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="rounded-[26px] border border-border bg-soft p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          STUDENT FOCUS
        </p>
        <p className="mt-3 text-sm leading-6 text-text">{studentProfile.goal}</p>
      </div>
    </aside>
  );
}
