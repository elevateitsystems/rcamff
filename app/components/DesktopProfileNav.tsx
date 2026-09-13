import Image from "next/image";
import Link from "next/link";
import { Bell, ChevronDown, LogOut, UserRound } from "lucide-react";
import { logout } from "@/lib/actions/auth";

interface DesktopProfileNavProps {
  userName: string;
  userEmail?: string;
}

export function DesktopProfileNav({ userName, userEmail }: DesktopProfileNavProps) {
  const displayName = userName.replace(/^Dr\.\s+/i, "").split(/\s+/)[0];

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden lg:left-68 lg:block">
      <div className="mx-auto flex w-full max-w-[1480px] items-center justify-end gap-3 px-6 py-4">
      <button
        type="button"
        aria-label="Notifications"
        className="pointer-events-auto relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-[#090d0f]/90 text-white/80 shadow-xl backdrop-blur transition hover:border-brand-400/40 hover:text-white"
      >
        <Bell className="h-5 w-5" strokeWidth={1.8} />
        <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-500 px-1 text-[8px] font-black text-slate-950">
          3
        </span>
      </button>

      <details className="pointer-events-auto group relative">
        <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-full border border-white/10 bg-[#090d0f]/90 py-1.5 pl-1.5 pr-3 text-white shadow-xl backdrop-blur transition hover:border-brand-400/40 [&::-webkit-details-marker]:hidden">
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-white/15 bg-surface">
            <Image
              src="/assets/tqKwb.jpg"
              alt=""
              fill
              sizes="36px"
              className="object-cover object-[center_18%]"
            />
          </span>
          <span className="max-w-28 truncate text-xs font-bold">{displayName}</span>
          <ChevronDown className="h-4 w-4 text-white/60 transition group-open:rotate-180" />
        </summary>

        <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-lg border border-white/10 bg-[#0d1316] p-2 shadow-2xl">
          <div className="border-b border-white/[0.08] px-3 py-2">
            <p className="truncate text-xs font-bold text-white">{userName}</p>
            {userEmail && <p className="mt-0.5 truncate text-[10px] text-white/45">{userEmail}</p>}
          </div>
          <Link href="/profile" className="mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-xs text-white/70 transition hover:bg-white/5 hover:text-white">
            <UserRound className="h-4 w-4 text-brand-400" /> Profile
          </Link>
          <form action={logout}>
            <button type="submit" className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-white/70 transition hover:bg-red-500/10 hover:text-red-400">
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </form>
        </div>
      </details>
      </div>
    </div>
  );
}
