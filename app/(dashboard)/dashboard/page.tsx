import { redirect } from "next/navigation";

// The student dashboard now lives at /student/dashboard; keep old links and bookmarks working.
export default function LegacyDashboardRedirect() {
  redirect("/student/dashboard");
}
