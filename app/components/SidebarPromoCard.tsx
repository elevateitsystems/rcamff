import Link from "next/link";
import { ArrowRightIcon, UsersIcon } from "./icons";

export function SidebarPromoCard({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/signup"
      className={`group block rounded-xl border border-brand-500/30 bg-[#082d40] p-3 transition-colors duration-150 hover:border-brand-400/60 hover:bg-[#0a374b] ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/20 text-brand-300">
          <UsersIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="block text-[10px] font-black uppercase tracking-wider text-brand-300">Buddy Bonus</span>
          <p className="mt-0.5 text-[11px] leading-tight text-white/75">Invite a Buddy.</p>
          <p className="text-[10px] leading-tight text-white/45">Score Free Tokens.</p>
        </div>
      </div>
      <span className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-400 px-2 py-2 text-[10px] font-extrabold text-slate-950 transition-colors group-hover:bg-brand-300">
        Get My Buddy Bonus <ArrowRightIcon className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}
