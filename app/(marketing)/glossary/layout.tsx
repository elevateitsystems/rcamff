import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Radiographic Reporting Glossary | WriteXrayReports",
    template: "%s | WriteXrayReports",
  },
  description: "Search radiographic reporting terms, anatomy, pathology, measurements and professional reporting language.",
};

export default function GlossaryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
