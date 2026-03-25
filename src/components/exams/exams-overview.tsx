import { StudentPageTemplate } from "@/components/layout/student-page-template";
import { examsPageData } from "@/lib/mock-data/student-app";

export function ExamsOverview() {
  return <StudentPageTemplate content={examsPageData} />;
}
