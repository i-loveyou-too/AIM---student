import { StudentPageTemplate } from "@/components/layout/student-page-template";
import { plannerPageData } from "@/lib/mock-data/student-app";

export function PlannerOverview() {
  return <StudentPageTemplate content={plannerPageData} />;
}
