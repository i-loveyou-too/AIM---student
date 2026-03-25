import Link from "next/link";
import { ChevronRight } from "lucide-react";

// 홈에 표시할 임박 과제 목록 (assignments 페이지 mock과 동일한 id 사용)
const pendingAssignments = [
  {
    id: "hw-2025-eng-038",
    title: "영어 비문학 독해 p.44~50",
    subject: "영어",
    dDay: 1,
  },
  {
    id: "hw-2025-math-042",
    title: "수학 교과서 p.82~88 연습문제",
    subject: "수학",
    dDay: 3,
  },
];

// 채점 완료된 과제 (결과 보기 연결용)
const gradedAssignment = {
  id: "hw-2025-sci-021",
  title: "과학 개념 정리 노트",
  subject: "과학",
  score: 75,
};

export function PendingAssignmentsCard() {
  return (
    <section className="space-y-3">
      {/* 제출 임박 과제 — 노란 카드 (배경색 통일) */}
      <div className="rounded-[28px] bg-[#ffe15b]/30 px-5 py-5">
        <p className="mb-3 text-[12px] font-bold text-[#94a3b8]">📌 제출 임박 과제</p>
        <div className="space-y-2">
          {pendingAssignments.map((a) => (
            <Link
              key={a.id}
              href={`/assignments/${a.id}/submit`}
              className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 active:scale-[0.98]"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-bold text-[#171717]">{a.title}</p>
                <p className="mt-0.5 text-[11px] text-[#94a3b8]">
                  {a.subject} · D-{a.dDay}
                </p>
              </div>
              <span className="ml-3 shrink-0 rounded-full bg-[#ff4c5b] px-2.5 py-1 text-[11px] font-bold text-white">
                제출하기
              </span>
            </Link>
          ))}
        </div>
        <Link
          href="/assignments"
          className="mt-3 flex items-center justify-end gap-1 text-[12px] font-semibold text-[#94a3b8]"
        >
          전체 과제 보기 <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 채점 완료 — 어두운 카드 */}
      <div className="overflow-hidden rounded-[28px] shadow-[0_4px_20px_rgba(17,24,39,0.12)]">
        <div className="bg-[#1a1a1a] px-5 py-4">
          <p className="text-[10px] font-semibold text-white/40">채점 완료</p>
          <p className="mt-1 text-[15px] font-bold text-white">{gradedAssignment.title}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span
              className="text-[36px] font-extrabold leading-none text-[#ffe15b]"
            >
              {gradedAssignment.score}
            </span>
            <span className="text-[13px] text-white/40">/ 100점</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full"
              style={{
                width: `${gradedAssignment.score}%`,
                background: "linear-gradient(90deg, #ff4c5b, #ffe15b)",
              }}
            />
          </div>
        </div>
        <Link
          href={`/assignments/${gradedAssignment.id}/feedback`}
          className="flex items-center justify-between bg-white px-5 py-3.5"
        >
          <span className="text-[13px] font-semibold text-[#171717]">피드백 전체 보기</span>
          <ChevronRight className="h-4 w-4 text-[#94a3b8]" />
        </Link>
      </div>
    </section>
  );
}
