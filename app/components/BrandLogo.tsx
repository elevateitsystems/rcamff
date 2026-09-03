import Link from "next/link";
import { LogoMark } from "./icons";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-2.5 text-white transition-opacity hover:opacity-90 ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 via-emerald-500 to-teal-600 text-[#04120f] shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform duration-200">
        <LogoMark className="h-5 w-5" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-base font-bold tracking-tight text-white flex items-center gap-1.5">
          WriteXrayReports
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-teal-500/15 text-teal-300 border border-teal-500/30">
            AU 🇦🇺
          </span>
        </span>
        <span className="text-[10px] font-medium tracking-wide text-white/50">
          Exam-Ready Radiographic Reporting
        </span>
      </span>
    </Link>
  );
}
