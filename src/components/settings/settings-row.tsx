import Link from "next/link";
import {
  ChevronRight, User, FileText, Link2, Bell, ClipboardList, Calendar,
  RefreshCw, Clock, BookOpen, RotateCcw, Calculator, Headphones,
  Megaphone, Shield, ScrollText, ArrowLeftRight, Settings, LogOut, Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SettingsLinkItem } from "@/types/student";

const ICON_MAP: Record<string, React.ElementType> = {
  User, FileText, Link2, Bell, ClipboardList, Calendar,
  RefreshCw, Clock, BookOpen, RotateCcw, Calculator, Headphones,
  Megaphone, Shield, ScrollText, ArrowLeftRight, Settings, LogOut, Trash2,
};

type SettingsRowProps = {
  item: SettingsLinkItem;
  last?: boolean;
};

export function SettingsRow({ item, last = false }: SettingsRowProps) {
  const IconComponent = item.iconName ? ICON_MAP[item.iconName] : null;

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center justify-between gap-3 px-5 py-4 transition active:bg-[#FAFBFD]",
        !last && "border-b border-[#F2F4F7]",
      )}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        {IconComponent && (
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
              item.iconBg ?? "bg-[#f3f4f6]",
            )}
          >
            <IconComponent className="h-4 w-4 text-inherit" style={{ color: undefined }} />
          </span>
        )}
        <div className="min-w-0">
          <p
            className={cn(
              "text-[15px] font-semibold tracking-[-0.02em]",
              item.destructive ? "text-[#ff4c5b]" : "text-[#171717]",
            )}
          >
            {item.label}
          </p>
          {item.description && (
            <p className="mt-0.5 text-[12px] leading-5 text-[#97A4B6]">{item.description}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {item.value && (
          <span className="text-[13px] font-medium text-[#8EA0B9]">{item.value}</span>
        )}
        <ChevronRight className="h-4 w-4 text-[#C2CCD9]" />
      </div>
    </Link>
  );
}
