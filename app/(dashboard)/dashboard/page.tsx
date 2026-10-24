import type { Metadata } from "next";
import { Suspense } from "react";
import { StudentDashboard } from "./StudentDashboard";

export const metadata: Metadata = { title: "Dashboard | WriteXrayReports" };

export default function StudentDashboardPage() {
  return (
    <Suspense fallback={null}>
      <StudentDashboard />
    </Suspense>
  );
}
