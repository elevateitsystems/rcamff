"use client";

import type { ReactNode } from "react";
import { BrandLogo } from "./BrandLogo";
import { NavList } from "./NavList";
import { Button } from "./Button";
import { SidebarPromoCard } from "./SidebarPromoCard";
import {
  FileTextIcon,
  LogoutIcon,
  MoreHorizontalIcon,
  SearchIcon,
  ShieldCheckIcon,
  UserPlusIcon,
} from "./icons";
import { startReportingHref } from "../lib/navigation";
import { logout } from "@/lib/actions/auth";
import Link from "next/link";

interface SidebarContentProps {
  isAuthenticated: boolean;
  userName?: string;
  userEmail?: string;
  onNavigate?: () => void;
  headerExtra?: ReactNode;
}

function getInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");
  return (initials || "?").toUpperCase();
}

export function SidebarContent({
  isAuthenticated,
  userName,
  userEmail,
  onNavigate,
  headerExtra,
}: SidebarContentProps) {
  const isDemoAdmin = userEmail?.includes("admin") || userName?.includes("Marcus");

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <BrandLogo />
        {headerExtra}
      </div>

      <label className="relative mt-6 block">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
        <input
          type="search"
          placeholder="Search cases, anatomy, pathologies..."
          className="w-full rounded-xl border border-white/10 bg-surface/80 py-2.5 pl-9 pr-14 text-xs text-white placeholder-white/40 outline-none transition-colors focus:border-teal-500/50 focus:bg-surface"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-background px-1.5 py-0.5 text-[10px] font-semibold text-white/40">
          &#8984;K
        </kbd>
      </label>

      <Button
        href={startReportingHref}
        rounded="xl"
        fullWidth
        icon={<FileTextIcon className="h-4 w-4" />}
        className="mt-3"
      >
        Write Report Practice
      </Button>

      <div className="mt-6 border-t border-white/10 pt-5">
        <NavList isAuthenticated={isAuthenticated} onNavigate={onNavigate} />
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-6">
        <SidebarPromoCard />

        {isAuthenticated && userName ? (
          <div>
            <div className="flex items-center justify-between px-1 mb-1.5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-white/40">
                Logged In Profile
              </h3>
              <span className="text-[10px] font-semibold text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded border border-teal-500/20">
                {isDemoAdmin ? "Educator / Admin" : "Student"}
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-surface/90 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-xs font-bold text-slate-950 shadow-md">
                {getInitials(userName)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">
                  {userName}
                </p>
                <p className="truncate text-[11px] text-white/50">{userEmail}</p>
              </div>
              <form action={logout}>
                <button
                  type="submit"
                  aria-label="Log out"
                  title="Log out"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/40 transition-colors duration-150 hover:bg-red-500/10 hover:text-red-400"
                >
                  <LogoutIcon className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-3">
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
                className="flex items-center justify-center gap-1 rounded-lg bg-teal-500 py-2 text-center text-xs font-bold text-slate-950 hover:bg-teal-400 shadow"
              >
                Demo Sign In
              </Link>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-white/35 text-[11px] pt-1 border-t border-white/5">
          <p className="leading-tight">
            © 2026 WriteXrayReports
            <br />
            <span className="text-[10px] text-white/25">Australia Launch Edition</span>
          </p>
          <button
            type="button"
            aria-label="More options"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white/40 hover:bg-surface hover:text-white"
          >
            <MoreHorizontalIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
