import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { DashboardQuickLink } from "@/types/student";

type HomeQuickLinksProps = {
  links: DashboardQuickLink[];
};

export function HomeQuickLinks({ links }: HomeQuickLinksProps) {
  return (
    <section>
      <div className="mb-4 px-1">
        <h2 className="text-[18px] font-extrabold tracking-[-0.04em] text-[#171717]">
          {"\uBC14\uB85C \uC774\uB3D9"}
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="rounded-[24px] bg-white px-4 py-4 shadow-[0_14px_30px_rgba(17,24,39,0.05)] transition active:scale-[0.98]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[16px] font-extrabold tracking-[-0.03em] text-[#161616]">
                  {link.label}
                </p>
                <p className="mt-1 text-[12px] font-medium text-[#8da0ba]">{link.helper}</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f7fb] text-[#a7b3c5]">
                <ChevronRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
