"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  Clock3,
  GraduationCap,
  Plus,
  Search,
  Sparkles,
  Target,
} from "lucide-react";

type Grade = "고1" | "고2" | "고3" | "기타";
type StudySlot = "오전" | "오후" | "저녁";

type ExamDay = {
  id: string;
  date: string;
  label: string;
  subjects: string[];
};

type SubjectSetting = {
  id: string;
  subject: string;
  textbook: string;
  currentLevel: string;
  targetLevel: string;
  focused: boolean;
};

const grades: Grade[] = ["고1", "고2", "고3", "기타"];
const studySlots: StudySlot[] = ["오전", "오후", "저녁"];
const levelOptions = ["1등급", "2등급", "3등급", "4등급", "5등급"];

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-[12px] font-semibold text-[#94a3b8]">{children}</p>;
}

function TextInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="h-14 w-full rounded-[22px] border border-[#e8edf3] bg-white px-4 text-[16px] font-semibold text-[#171717] outline-none placeholder:text-[#c0ccd8] focus:border-[#ff4c5b] focus:ring-2 focus:ring-[#ff4c5b]/10"
    />
  );
}

function SelectInput({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none rounded-[18px] border border-[#e8edf3] bg-white px-4 pr-10 text-[14px] font-semibold text-[#171717] outline-none focus:border-[#ff4c5b]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
    </div>
  );
}

export function ProfileEditPage() {
  const [name, setName] = useState("김학생");
  const [school, setSchool] = useState("ㅇㅇ고");
  const [grade, setGrade] = useState<Grade>("고2");
  const [examName, setExamName] = useState("2학기 기말고사");
  const [examDate, setExamDate] = useState("2026-07-02");
  const [studyHours, setStudyHours] = useState("4시간 30분");
  const [studySlot, setStudySlot] = useState<StudySlot>("저녁");
  const [goalText, setGoalText] = useState("수학 1등급, 영어 1등급");
  const [examDays] = useState<ExamDay[]>([
    { id: "day-1", date: "2026-07-02", label: "1일차", subjects: ["국어", "영어"] },
    { id: "day-2", date: "2026-07-03", label: "2일차", subjects: ["수학", "통합과학"] },
  ]);
  const [subjects, setSubjects] = useState<SubjectSetting[]>([
    {
      id: "math",
      subject: "수학",
      textbook: "개념원리 수학 II",
      currentLevel: "3등급",
      targetLevel: "1등급",
      focused: true,
    },
    {
      id: "english",
      subject: "영어",
      textbook: "학교 프린트 + 교과서",
      currentLevel: "2등급",
      targetLevel: "1등급",
      focused: false,
    },
  ]);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const updateSubject = (id: string, field: keyof SubjectSetting, value: string | boolean) => {
    setSubjects((current) =>
      current.map((subject) => (subject.id === id ? { ...subject, [field]: value } : subject)),
    );
  };

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[430px] px-4 pb-28 pt-4">
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e8edf3] bg-white text-[#94a3b8] shadow-sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-[18px] font-extrabold tracking-[-0.04em] text-[#171717]">내 프로필 편집</h1>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className={`rounded-2xl px-5 py-3 text-[15px] font-extrabold transition active:scale-95 ${
              saved
                ? "bg-emerald-500 text-white"
                : "bg-[#ff4c5b] text-white shadow-[0_10px_20px_rgba(255,76,91,0.28)]"
            }`}
          >
            {saved ? "저장됨" : "저장"}
          </button>
        </header>

        <div className="space-y-6">
          <section className="rounded-[32px] border border-[#eef2f7] bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.06)]">
            <div className="space-y-4">
              <div>
                <FieldLabel>이름</FieldLabel>
                <TextInput value={name} onChange={setName} />
              </div>

              <div>
                <FieldLabel>학교</FieldLabel>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c0ccd8]" />
                  <input
                    value={school}
                    onChange={(event) => setSchool(event.target.value)}
                    className="h-14 w-full rounded-[22px] border border-[#e8edf3] bg-white pl-11 pr-4 text-[16px] font-semibold text-[#171717] outline-none focus:border-[#ff4c5b] focus:ring-2 focus:ring-[#ff4c5b]/10"
                  />
                </div>
              </div>

              <div>
                <FieldLabel>학년</FieldLabel>
                <div className="grid grid-cols-4 gap-2">
                  {grades.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setGrade(item)}
                      className={`rounded-full py-3 text-[15px] font-bold transition active:scale-95 ${
                        grade === item
                          ? "bg-[#ff4c5b] text-white shadow-[0_8px_18px_rgba(255,76,91,0.28)]"
                          : "border border-[#e5e7eb] bg-white text-[#94a3b8]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[32px] bg-[#fff8f8] p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
            <div className="mb-4 flex items-center gap-2 text-[#ff4c5b]">
              <Sparkles className="h-4 w-4" />
              <p className="text-[14px] font-extrabold">시험 기반 학습 설정</p>
            </div>
            <p className="mb-5 text-[14px] leading-6 text-[#6b7280]">
              시험일까지 남은 기간을 기준으로, 예시 학습 계획과 맞춤 커리큘럼을 확인할 수 있어요.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>시험명</FieldLabel>
                <TextInput value={examName} onChange={setExamName} />
              </div>
              <div>
                <FieldLabel>시험 시작일</FieldLabel>
                <div className="relative">
                  <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c0ccd8]" />
                  <input
                    type="date"
                    value={examDate}
                    onChange={(event) => setExamDate(event.target.value)}
                    className="h-14 w-full rounded-[22px] border border-[#e8edf3] bg-white pl-11 pr-4 text-[14px] font-semibold text-[#171717] outline-none focus:border-[#ff4c5b] focus:ring-2 focus:ring-[#ff4c5b]/10"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>하루 기본 공부 시간</FieldLabel>
                <div className="relative">
                  <Clock3 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c0ccd8]" />
                  <input
                    value={studyHours}
                    onChange={(event) => setStudyHours(event.target.value)}
                    className="h-14 w-full rounded-[22px] border border-[#e8edf3] bg-white pl-11 pr-4 text-[15px] font-semibold text-[#171717] outline-none focus:border-[#ff4c5b] focus:ring-2 focus:ring-[#ff4c5b]/10"
                  />
                </div>
              </div>
              <div>
                <FieldLabel>집중 시간대</FieldLabel>
                <SelectInput value={studySlot} options={studySlots} onChange={(value) => setStudySlot(value as StudySlot)} />
              </div>
            </div>

            <div className="mt-4">
              <FieldLabel>목표 설정</FieldLabel>
              <div className="relative">
                <Target className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c0ccd8]" />
                <input
                  value={goalText}
                  onChange={(event) => setGoalText(event.target.value)}
                  className="h-14 w-full rounded-[22px] border border-[#e8edf3] bg-white pl-11 pr-4 text-[15px] font-semibold text-[#171717] outline-none focus:border-[#ff4c5b] focus:ring-2 focus:ring-[#ff4c5b]/10"
                />
              </div>
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#171717]">시험 일정</h2>
              <button type="button" className="inline-flex items-center gap-1 text-[13px] font-bold text-[#ff4c5b]">
                <Plus className="h-4 w-4" />
                추가
              </button>
            </div>

            <div className="space-y-3">
              {examDays.map((day) => (
                <div
                  key={day.id}
                  className="rounded-[26px] border border-[#eef2f7] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-[#ff4c5b] text-[13px] font-extrabold text-white">
                      {day.label}
                    </div>
                    <div className="flex-1">
                      <p className="text-[12px] font-semibold text-[#94a3b8]">{day.date}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {day.subjects.map((subject) => (
                          <span
                            key={subject}
                            className="rounded-full bg-[#f8fafc] px-3 py-1 text-[12px] font-bold text-[#334155]"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#ff4c5b]" />
              <h2 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#171717]">과목별 학습 정보</h2>
            </div>

            <div className="space-y-3">
              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  className="rounded-[30px] border border-[#eef2f7] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.05)]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-[18px] font-extrabold text-[#171717]">{subject.subject}</p>
                      <p className="mt-1 text-[12px] font-semibold text-[#94a3b8]">
                        교재와 목표 등급을 기준으로 예시 커리큘럼을 구성해요.
                      </p>
                    </div>
                    {subject.focused && (
                      <span className="rounded-full bg-[#fff1c7] px-3 py-1 text-[12px] font-bold text-[#8a6b00]">
                        집중 과목
                      </span>
                    )}
                  </div>

                  <div className="mb-4">
                    <FieldLabel>교재</FieldLabel>
                    <TextInput value={subject.textbook} onChange={(value) => updateSubject(subject.id, "textbook", value)} />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <FieldLabel>현재 등급</FieldLabel>
                      <SelectInput
                        value={subject.currentLevel}
                        options={levelOptions}
                        onChange={(value) => updateSubject(subject.id, "currentLevel", value)}
                      />
                    </div>
                    <div>
                      <FieldLabel>목표 등급</FieldLabel>
                      <SelectInput
                        value={subject.targetLevel}
                        options={levelOptions}
                        onChange={(value) => updateSubject(subject.id, "targetLevel", value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
