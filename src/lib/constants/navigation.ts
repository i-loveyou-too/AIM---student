import {
  BookOpen,
  ClipboardList,
  FileText,
  Home,
  ReceiptText,
  Settings,
  UserRound,
} from "lucide-react";
import type { NavItem } from "@/types/navigation";

export const studentNavigation: NavItem[] = [
  { label: "\uD648", shortLabel: "\uD648", href: "/home", icon: Home },
  { label: "\uD559\uC2B5 \uD50C\uB798\uB108", shortLabel: "\uD559\uC2B5", href: "/planner", icon: BookOpen },
  { label: "\uACFC\uC81C", shortLabel: "\uACFC\uC81C", href: "/assignments", icon: ClipboardList },
  { label: "\uC2DC\uD5D8", shortLabel: "\uC2DC\uD5D8", href: "/exams", icon: ReceiptText },
  { label: "\uB9AC\uD3EC\uD2B8", shortLabel: "\uC9C4\uB3C4", href: "/reports", icon: FileText },
  { label: "\uD504\uB85C\uD544", shortLabel: "\uD504\uB85C\uD544", href: "/profile", icon: UserRound },
  { label: "\uC124\uC815", shortLabel: "\uC124\uC815", href: "/settings", icon: Settings },
];
