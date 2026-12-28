"use client";

import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, Coins } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NavList } from "./NavList";
import { Button } from "./Button";
import { FileTextIcon, LogoutIcon, SearchIcon } from "./icons";
import { startReportingHref } from "../lib/navigation";
import { useLogout } from "./SessionProvider";
import { useRouter } from "next/navigation";
import type { SessionUser } from "@/lib/session";
import { useEntitlements } from "@/lib/store/account";
import { useHydrated } from "@/lib/store/local";

interface SidebarContentProps {
  user: SessionUser;
  onNavigate?: () => void;
  headerExtra?: ReactNode;
}

export function initials(name: string) {
  return name.replace(/^Dr\.?\s+/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "S";
}

function AccessSummary({ user, onNavigate }: { user: SessionUser; onNavigate?: () => void }) {
  const entitlements = useEntitlements(user);
  const hydrated = useHydrated();
  return (
    <Link href="/profile?tab=billing" onClick={onNavigate} className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-surface/80 px-3 py-2.5 transition hover:border-brand-400/50">
      <span className="min-w-0">
        <span className="block truncate text-[11px] font-bold text-white">{entitlements.plan.name}{entitlements.daysLeft !== null && ` · ${entitlements.daysLeft} days left`}</span>
        <span className="mt-0.5 flex items-center gap-1 text-[10px] text-white/55"><Coins className="h-3 w-3 text-[#cfa6ff]" />{hydrated ? entitlements.examiner.remaining : "–"} Examiner attempt{entitlements.examiner.remaining === 1 ? "" : "s"}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-white/35" />
    </Link>
  );
}

export function SidebarContent({ user, onNavigate, headerExtra }: SidebarContentProps) {
  const router = useRouter();
  const signOut = useLogout();
  const isAdmin = user.role === "admin";

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <BrandLogo />
        {headerExtra}
      </div>

      {!isAdmin && <>
      <form className="relative mt-6 block" role="search" onSubmit={(event) => {
        event.preventDefault();
        const query = new FormData(event.currentTarget).get("sidebar-search");
        router.push(`/cases?search=${encodeURIComponent(String(query ?? "").trim())}`);
        onNavigate?.();
      }}>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
        <input
          type="search"
          name="sidebar-search"
          aria-label="Search cases"
          placeholder="Search cases, anatomy, pathologies..."
          className="w-full rounded-xl border border-white/10 bg-surface/80 py-2.5 pl-9 pr-3 text-xs text-white placeholder-white/40 outline-none transition-colors focus:border-brand-500/50 focus:bg-surface"
        />
      </form>

      <Button href={startReportingHref} rounded="xl" fullWidth icon={<FileTextIcon className="h-4 w-4" />} className="mt-3">
        Start Report
      </Button>
      <AccessSummary user={user} onNavigate={onNavigate} />
      </>}

      <div className={`mt-6 border-t border-white/10 ${isAdmin ? "pt-6" : "pt-5"}`}>
        <Suspense fallback={null}>
          <NavList role={user.role} onNavigate={onNavigate} />
        </Suspense>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-6">
        <div>
          <div className="mb-1.5 flex items-center justify-between px-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-white/40">Logged In Profile</h3>
            <span className="rounded border border-brand-500/20 bg-brand-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-brand-400">
              {user.role === "admin" ? "Educator / Admin" : "Student"}
            </span>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-surface/90">
            <Link href="/profile" onClick={onNavigate} className="flex items-center gap-3 p-3 transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-500 text-xs font-bold text-background">{initials(user.name)}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-bold text-white">{user.name}</span>
                <span className="block truncate text-[10px] text-white/45">View profile</span>
              </span>
              <ChevronRight className="h-4 w-4 text-white/35" />
            </Link>
            <div className="border-t border-white/[0.07]">
              <button type="button" onClick={signOut} className="flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-white/55 transition hover:bg-red-500/10 hover:text-red-400">
                <LogoutIcon className="h-4 w-4" /> Log out
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-white/5 pt-2 text-[11px] text-white/35">
          <p className="leading-tight">© 2026 WriteXrayReports.</p>
          {!isAdmin && <Link href="/support" onClick={onNavigate} className="shrink-0 font-semibold text-white/45 hover:text-white">Help & Support</Link>}
        </div>
      </div>
    </div>
  );
}
