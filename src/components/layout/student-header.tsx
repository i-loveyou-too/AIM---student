import { studentProfile } from "@/lib/mock-data/student-app";

export function StudentHeader() {
  return (
    <header className="rounded-[30px] border border-border/80 bg-white/85 p-5 shadow-card backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Aim ON Student</p>
          <h1 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-text">
            {"\uC548\uB155\uD558\uC138\uC694, "}
            {studentProfile.name}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {studentProfile.grade} {"\u00B7"} {studentProfile.academy}
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-soft px-4 py-3 text-sm text-text">
          <p className="font-semibold">{"\uC774\uBC88 \uC8FC \uD559\uC2B5 \uD1A4"}</p>
          <p className="mt-1 text-muted">
            {
              "\uD575\uC2EC \uACFC\uC81C\uB97C \uBA3C\uC800 \uB05D\uB0B4\uACE0, \uD2C0\uB9B0 \uBB38\uC81C\uB97C \uC9E7\uAC8C \uB2E4\uC2DC \uD655\uC778\uD574\uC694."
            }
          </p>
        </div>
      </div>
    </header>
  );
}
