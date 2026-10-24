import { redirect } from "next/navigation";

// Legacy entry point: reports start from Case Library → Case Overview → mode choice.
export default function NewReportPage() {
  redirect("/cases");
}
