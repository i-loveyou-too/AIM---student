import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StudentAppShell } from "@/components/layout/student-app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aim ON Student Web",
  description: "Student-facing MVP for planning, assignments, exams, and reports.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        {/* Shared student shell keeps every page visually and structurally consistent. */}
        <StudentAppShell>{children}</StudentAppShell>
      </body>
    </html>
  );
}
