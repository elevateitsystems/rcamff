"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Bell, ChevronRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NavList } from "./NavList";
import { Button } from "./Button";
import { SidebarPromoCard } from "./SidebarPromoCard";
import {
  FileTextIcon,
  LogoutIcon,
  MoreHorizontalIcon,
  SearchIcon,
} from "./icons";
import { startReportingHref } from "../lib/navigation";
import { logout } from "@/lib/actions/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SidebarContentProps {
  isAuthenticated: boolean;
  userName?: string;
  userEmail?: string;
  onNavigate?: () => void;
  headerExtra?: ReactNode;
  showProfile?: boolean;
}

export function SidebarContent({
  isAuthenticated,
  userName,
  userEmail,
  onNavigate,
  headerExtra,
  showProfile = true,
}: SidebarContentProps) {
  const router = useRouter();
  const isDemoAdmin = userEmail?.includes("admin") || userName?.includes("Marcus");

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <BrandLogo />
        {headerExtra}
      </div>

      <form className="relative mt-6 block" onSubmit={(event) => {
        event.preventDefault();
        const query = new FormData(event.currentTarget).get("sidebar-search");
        router.push(`/cases?search=${encodeURIComponent(String(query ?? "").trim())}`);
        onNavigate?.();
      }}>
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
        <input
          type="search"
          name="sidebar-search"
          placeholder="Search cases, anatomy, pathologies..."
          className="w-full rounded-xl border border-white/10 bg-surface/80 py-2.5 pl-9 pr-14 text-xs text-white placeholder-white/40 outline-none transition-colors focus:border-brand-500/50 focus:bg-surface"
        />
      </form>

      <Button
        href={startReportingHref}
        rounded="xl"
        fullWidth
        icon={<FileTextIcon className="h-4 w-4" />}
        className="mt-3"
      >
        Start Report
      </Button>

      <div className="mt-6 border-t border-white/10 pt-5">
        <NavList isAuthenticated={isAuthenticated} onNavigate={onNavigate} />
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-6">
        <SidebarPromoCard />

        {showProfile && isAuthenticated && userName ? (
          <div>
            <div className="flex items-center justify-between px-1 mb-1.5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-white/40">
                Logged In Profile
              </h3>
              <span className="text-[10px] font-semibold text-brand-400 bg-brand-500/10 px-1.5 py-0.5 rounded border border-brand-500/20">
                {isDemoAdmin ? "Educator / Admin" : "Student"}
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-surface/90">
              <div className="flex items-center gap-3 p-3">
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/15 bg-background">
                  <Image src="/assets/tqKwb.jpg" alt="" fill sizes="40px" className="object-cover object-[center_18%]" />
                </span>
                <Link href="/profile" onClick={onNavigate} className="min-w-0 flex-1 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-400/50">
                  <p className="truncate text-xs font-bold text-white">{userName}</p>
                  <p className="truncate text-[10px] text-white/45">View profile</p>
                </Link>
                <ChevronRight className="h-4 w-4 text-white/35" />
              </div>

              <details className="group border-t border-white/[0.07]">
                <summary className="flex cursor-pointer list-none items-center gap-2.5 px-3 py-2.5 text-xs text-white/65 transition hover:bg-white/5 hover:text-white [&::-webkit-details-marker]:hidden">
                  <span className="relative">
                    <Bell className="h-4 w-4 text-brand-400" />
                    <span className="absolute -right-1.5 -top-1.5 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-brand-500 px-0.5 text-[7px] font-black text-slate-950">3</span>
                  </span>
                  <span className="flex-1 font-medium">Notifications</span>
                  <ChevronRight className="h-3.5 w-3.5 text-white/35 transition group-open:rotate-90" />
                </summary>
                <div className="space-y-1 border-t border-white/[0.06] bg-background/40 p-2">
                  {["Your latest report is marked", "Daily practice goal completed", "New chest case available"].map((message) => (
                    <p key={message} className="rounded-md px-2 py-1.5 text-[9px] leading-4 text-white/55 hover:bg-white/5">{message}</p>
                  ))}
                </div>
              </details>

              <form action={logout} className="border-t border-white/[0.07]">
                <button type="submit" className="flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-white/55 transition hover:bg-red-500/10 hover:text-red-400">
                  <LogoutIcon className="h-4 w-4" /> Log out
                </button>
              </form>
            </div>
          </div>
        ) : showProfile ? (
          <div className="rounded-xl border border-brand-500/20 bg-brand-500/5 p-3">
            <p className="text-xs font-medium text-white mb-2">
              Ready to practice report writing?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/login"
                className="flex items-center justify-center gap-1 rounded-lg bg-surface py-2 text-center text-xs font-semibold text-white border border-white/10 hover:bg-surface-hover"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="flex items-center justify-center gap-1 rounded-lg bg-brand-500 py-2 text-center text-xs font-bold text-slate-950 hover:bg-brand-400 shadow"
              >
                Demo Sign In
              </Link>
            </div>
          </div>
        ) : null}

        <div className="flex items-center justify-between text-white/35 text-[11px] pt-1 border-t border-white/5">
          <p className="leading-tight">© 2026 WriteXrayReports. All rights reserved.</p>
          <Link
            href="https://drive.google.com/drive/folders/1SBer-GjKdBmopjbrhI-ve3GAw7yWLeag?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="More options"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white/40 hover:bg-surface hover:text-white"
          >
            <MoreHorizontalIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
