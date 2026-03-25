import Link from "next/link";

interface Props {
  assignmentId: string;
  assignmentTitle: string;
  submittedAt: string;
}

export function SubmissionSuccessCard({ assignmentId, assignmentTitle, submittedAt }: Props) {
  return (
    <div className="flex flex-col items-center gap-6 py-10">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#fff0f2] shadow-sm">
        <span className="text-5xl">🎉</span>
      </div>

      <div className="text-center">
        <h2 className="text-[22px] font-bold text-[#171717]">제출 완료!</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-[#94a3b8]">
          수고했어요. 자동채점이 시작됐어요.
        </p>
      </div>

      <div className="w-full rounded-3xl border border-[#e5e7eb] bg-white p-5 shadow-[0_2px_12px_rgba(17,24,39,0.05)]">
        <p className="text-[11px] font-semibold text-[#94a3b8]">제출된 숙제</p>
        <p className="mt-1 text-[15px] font-bold text-[#171717]">{assignmentTitle}</p>

        <div className="mt-4 space-y-2.5 border-t border-[#e5e7eb] pt-4">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-[#94a3b8]">제출 시각</span>
            <span className="font-semibold text-[#171717]">{submittedAt}</span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-[#94a3b8]">채점 상태</span>
            <span className="rounded-full bg-[#ffe15b]/40 px-2.5 py-1 text-[11px] font-semibold text-[#7c6200]">
              채점 진행 중
            </span>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col gap-3">
        <Link
          href={`/assignments/${assignmentId}/feedback`}
          className="flex h-13 w-full items-center justify-center rounded-2xl bg-[#ff4c5b] py-3.5 text-[14px] font-bold text-white shadow-[0_4px_12px_rgba(255,76,91,0.3)] hover:bg-[#e83d4e] active:scale-[0.98]"
        >
          결과 보러 가기 →
        </Link>
        <Link
          href="/assignments"
          className="flex h-11 w-full items-center justify-center rounded-2xl border border-[#e5e7eb] bg-white text-[13px] font-medium text-[#94a3b8] hover:bg-[#f3f4f6]"
        >
          목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
