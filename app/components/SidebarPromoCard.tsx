import Link from "next/link";
import { BrainIcon, ChevronRightIcon } from "./icons";

export function SidebarPromoCard({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/cases"
      className={`group flex items-center gap-3 rounded-xl border border-brand-500/25 bg-brand-500/[0.08] p-3.5 transition-colors duration-150 hover:bg-brand-500/15 ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/20 text-brand-300">
        <BrainIcon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-bold text-white">OSCE Exam Mode</span>
          <span className="text-[9px] font-extrabold text-brand-400 bg-brand-400/15 px-1 py-0.2 rounded">LIVE</span>
        </div>
        <p className="text-[11px] leading-tight text-white/60 truncate">
          Practice timed reports & gold standards
        </p>
      </div>
      <ChevronRightIcon className="h-4 w-4 shrink-0 text-white/30 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand-300" />
    </Link>
  );
}
