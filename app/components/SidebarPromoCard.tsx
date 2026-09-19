import Link from "next/link";
import { ChevronRightIcon, UsersIcon } from "./icons";

export function SidebarPromoCard({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/signup"
      className={`group flex items-center gap-3 rounded-xl border border-brand-500/25 bg-brand-500/[0.08] p-3.5 transition-colors duration-150 hover:bg-brand-500/15 ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/20 text-brand-300">
        <UsersIcon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-brand-300">Buddy Bonus</span>
        </div>
        <p className="text-[11px] leading-tight text-white/60 truncate">
          Invite a Buddy. Score Free Tokens.
          <span className="block text-white/45">3 for you. 2 for them.</span>
        </p>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-brand-300">Invite a Study Buddy <ChevronRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" /></span>
    </Link>
  );
}
