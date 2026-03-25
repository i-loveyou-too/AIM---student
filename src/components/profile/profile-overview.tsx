"use client";

import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Mail,
  School,
  ShieldCheck,
  Target,
  UserRound,
} from "lucide-react";

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-[#f8fafc] px-4 py-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#ff4c5b] shadow-sm">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold text-[#94a3b8]">{label}</p>
        <p className="truncate text-[15px] font-bold text-[#171717]">{value}</p>
      </div>
    </div>
  );
}

function MenuRow({
  href,
  label,
  description,
}: {
  href: string;
  label: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-2xl border border-[#eef2f7] bg-white px-4 py-4 text-left shadow-[0_4px_14px_rgba(15,23,42,0.05)]"
    >
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-bold text-[#171717]">{label}</p>
        <p className="mt-1 text-[12px] leading-5 text-[#94a3b8]">{description}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-[#cbd5e1]" />
    </Link>
  );
}

export function ProfileOverview() {
  return (
    <div className="w-full">
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-4 pb-28 pt-4">
        <header className="mb-6 flex items-center gap-2.5">
          <Link
            href="/home"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#e5e7eb] bg-white text-[#94a3b8] shadow-sm"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-[22px] font-extrabold tracking-[-0.04em] text-[#171717]">프로필</h1>
        </header>

        <section className="rounded-[30px] bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-[#ff4c5b] text-white shadow-[0_10px_24px_rgba(255,76,91,0.3)]">
              <UserRound className="h-8 w-8" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[22px] font-extrabold tracking-[-0.04em] text-[#171717]">김학생</p>
              <p className="mt-1 text-[13px] font-medium text-[#94a3b8]">ㅇㅇ고 · 고2</p>
              <div className="mt-3 inline-flex items-center rounded-full bg-[#fff1f3] px-3 py-1 text-[12px] font-bold text-[#ff4c5b]">
                이번 주 학습 루틴 86% 유지 중
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3">
            <InfoRow icon={School} label="학교" value="ㅇㅇ고" />
            <InfoRow icon={GraduationCap} label="학년" value="고등학교 2학년" />
            <InfoRow icon={Target} label="목표" value="기말고사 수학 1등급 만들기" />
            <InfoRow icon={Mail} label="연결 계정" value="student@example.com" />
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#171717]">계정 관리</h2>
          </div>
          <div className="space-y-3">
            <MenuRow
              href="/profile/edit"
              label="프로필 편집"
              description="이름, 학교, 학년과 시험 기반 학습 설정을 수정해요."
            />
            <MenuRow
              href="/settings"
              label="설정으로 이동"
              description="알림, 학습 환경, 계정 보안 설정을 한 번에 관리해요."
            />
            <MenuRow
              href="/reports"
              label="학습 리포트 보기"
              description="최근 성취도와 취약 단원 분석을 확인할 수 있어요."
            />
            <MenuRow
              href="/assignments"
              label="제출한 과제 확인"
              description="오늘 제출할 숙제와 채점 결과를 바로 확인해요."
            />
          </div>
        </section>

        <section className="mt-6 rounded-[28px] border border-[#ffe2e6] bg-[#fff8f8] p-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#ff4c5b] shadow-sm">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[15px] font-bold text-[#171717]">계정 보호 안내</p>
              <p className="mt-1 text-[13px] leading-6 text-[#6b7280]">
                프로필 정보 수정과 보안 설정은 설정 페이지에서 안전하게 관리할 수 있어요.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
