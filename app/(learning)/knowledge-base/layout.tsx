import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Knowledge Base | WriteXrayReports",
    template: "%s | WriteXrayReports",
  },
  description: "Practical radiographic reporting guides covering technique, anatomy, clinical reasoning and clear impressions.",
};

export default function KnowledgeBaseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
