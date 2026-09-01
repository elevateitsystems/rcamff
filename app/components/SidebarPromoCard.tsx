import Link from "next/link";
import { BrainIcon, ChevronRightIcon } from "./icons";

export function SidebarPromoCard({ className = "" }: { className?: string }) {
  return (
    <Link
      href="#"
      className={`group flex items-center gap-3 rounded-xl border border-brand-500/25 bg-brand-500/[0.06] p-4 transition-colors duration-150 hover:bg-brand-500/10 ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-400">
        <BrainIcon className="h-5 w-5" />
      </span>
      <p className="flex-1 text-xs leading-snug text-white/60">
        Join thousands of radiography students improving their reporting
        skills every day.
      </p>
      <ChevronRightIcon className="h-4 w-4 shrink-0 text-white/30 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-white/60" />
    </Link>
  );
}
