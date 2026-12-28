import type { Metadata } from "next";
import { ReportingToolkitPage } from "@/app/components/ReportingToolkitPage";

export const metadata: Metadata = {
  title: "Reporting Toolkit | WriteXrayReports",
  description: "Free regional radiographic reporting checklists for structured, systematic practice.",
};

export default function ToolkitPage() {
  return <ReportingToolkitPage />;
}
