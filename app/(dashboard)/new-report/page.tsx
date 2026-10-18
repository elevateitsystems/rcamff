import { redirect } from "next/navigation";

// Keep the legacy entry point compatible while the workspace remains the one
// report-writing implementation for both Coach and Exam modes.
export default function NewReportPage() {
  redirect("/workspace/chest-case-01?mode=coach");
}
