import Link from "next/link";
import { LogoMark } from "./icons";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 text-white transition-opacity hover:opacity-80 ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-brand-400 to-brand-600 text-[#04120f]">
        <LogoMark className="h-5 w-5" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-base font-bold tracking-tight">
          AIRadCoach
        </span>
        <span className="text-[9px] font-semibold uppercase leading-snug text-white/40">
          AI-Powered
          <br />
          Radiographic Report Coach
        </span>
      </span>
    </Link>
  );
}
