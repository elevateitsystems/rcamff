import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WriteXrayReports — AI-Powered Radiography Education",
  description:
    "Get instant AI feedback on your radiographic reports, learn from exemplar reports, and build the skills and confidence you need to excel in your studies and clinical practice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full bg-background">{children}</body>
    </html>
  );
}
