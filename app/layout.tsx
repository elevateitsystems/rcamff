import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { AuthProvider } from "./components/SessionProvider";
import { Toaster } from "./components/ui/Toast";
import { ActivityBar } from "./components/ui/ActivityBar";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], display: "swap", variable: "--font-montserrat-loaded" });

export const metadata: Metadata = {
  title: "WriteXrayReports — Radiographic Reporting Education",
  description:
    "Practise radiographic reporting on real-style cases, write your own structured reports, receive educational feedback and compare your work with a Gold Standard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Browser extensions (e.g. Google Tag Assistant) add attributes to <html> before React hydrates.
      suppressHydrationWarning
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background">
        <AuthProvider>{children}</AuthProvider>
        <ActivityBar />
        <Toaster />
      </body>
    </html>
  );
}
