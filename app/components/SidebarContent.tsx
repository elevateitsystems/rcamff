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
} from "./icons";
import { startReportingHref } from "../lib/navigation";
import { logout } from "@/lib/actions/auth";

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
          placeholder="Search..."
          className="w-full rounded-lg border border-border-subtle bg-surface py-2.5 pl-9 pr-14 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-border-strong"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-border-subtle bg-background px-1.5 py-0.5 text-[10px] font-semibold text-white/40">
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
        Start Reporting
      </Button>

      <div className="mt-7 border-t border-border-subtle pt-6">
        <NavList isAuthenticated={isAuthenticated} onNavigate={onNavigate} />
      </div>

      <div className="mt-auto flex flex-col gap-4 pt-8">
        <SidebarPromoCard />

        {isAuthenticated && userName && (
          <div>
            <h3 className="px-3 text-xs font-bold uppercase tracking-wider text-white/40">
              Account
            </h3>
            <div className="mt-2 flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-bold text-brand-400">
                {getInitials(userName)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  {userName}
                </p>
                <p className="truncate text-xs text-white/40">{userEmail}</p>
              </div>
              <form action={logout}>
                <button
                  type="submit"
                  aria-label="Log out"
                  title="Log out"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/40 transition-colors duration-150 hover:bg-white/5 hover:text-white"
                >
                  <LogoutIcon className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <p className="text-xs leading-snug text-white/35">
            © 2026 AIRadCoach
            <br />
            All rights reserved.
          </p>
          <button
            type="button"
            aria-label="More options"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/40 transition-colors duration-150 hover:bg-surface hover:text-white"
          >
            <MoreHorizontalIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
