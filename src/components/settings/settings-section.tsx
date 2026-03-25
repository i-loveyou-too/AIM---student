import type { ReactNode } from "react";

type SettingsSectionProps = {
  title: string;
  children: ReactNode;
};

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <section>
      <h2 className="mb-3 px-1 text-[15px] font-extrabold tracking-[-0.03em] text-[#171717]">
        {title}
      </h2>
      <div className="overflow-hidden rounded-[24px] border border-[#EEF1F5] bg-white shadow-[0_4px_20px_rgba(17,24,39,0.06)]">
        {children}
      </div>
    </section>
  );
}
