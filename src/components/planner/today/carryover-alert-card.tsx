import Link from "next/link";
import { AlertCircle } from "lucide-react";
import type { CarryoverAlert } from "@/types/student";

type CarryoverAlertCardProps = {
  alert: CarryoverAlert;
};

export function CarryoverAlertCard({ alert }: CarryoverAlertCardProps) {
  return (
    <section className="rounded-[24px] border border-dashed border-[#e4e7ec] bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-5 py-4 shadow-[0_10px_22px_rgba(17,24,39,0.04)]">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef4ff] text-[#8094b2]">
            <AlertCircle className="h-5 w-5" />
          </span>
          <p className="text-[16px] font-bold tracking-[-0.03em] text-[#62748a]">
            {alert.message}
          </p>
        </div>
        <Link
          href={alert.href}
          className="shrink-0 text-[14px] font-bold text-[#ff4c5b] transition active:scale-95"
        >
          {alert.ctaLabel}
        </Link>
      </div>
    </section>
  );
}
