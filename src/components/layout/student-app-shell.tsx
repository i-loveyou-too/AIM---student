import type { ReactNode } from "react";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { StudentHeader } from "@/components/layout/student-header";
import { StudentSidebar } from "@/components/layout/student-sidebar";

export function StudentAppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f7f7f5_0%,#f4f4f2_100%)]">
      <div className="mx-auto flex min-h-screen max-w-[1480px] gap-6 px-0 py-0 sm:px-6 sm:py-4 lg:px-8">
        <StudentSidebar />
        <div className="flex min-w-0 flex-1 flex-col pb-24 lg:gap-6 lg:pb-8">
          <div className="hidden lg:block">
            <StudentHeader />
          </div>
          <main className="flex min-w-0 flex-1 justify-center">{children}</main>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}
