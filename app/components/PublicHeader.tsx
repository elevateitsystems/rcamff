"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import {
  CloseIcon,
  DollarCircleIcon,
  LogoutIcon,
  MenuIcon,
  RocketIcon,
  QuestionCircleIcon,
  UserPlusIcon,
} from "./icons";
import { useAuth, useLogout } from "./SessionProvider";
import { homeFor } from "./RouteGuards";
import { BookOpen, ClipboardCheck, LibraryBig } from "lucide-react";

const publicNavItems = [
  { label: "How It Works", href: "/how-it-works", icon: RocketIcon },
  { label: "Pricing", href: "/pricing", icon: DollarCircleIcon },
  { label: "Toolkit", href: "/toolkit", icon: ClipboardCheck },
  { label: "Glossary", href: "/glossary", icon: BookOpen },
  { label: "Knowledge Base", href: "/knowledge-base", icon: LibraryBig },
  { label: "Support", href: "/support", icon: QuestionCircleIcon },
];

export function PublicHeader() {
  const { user } = useAuth();
  const signOut = useLogout();
  const isAuthenticated = !!user;
  const userName = user?.name;
  const dashboardHref = user ? homeFor(user) : "/student/dashboard";
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <BrandLogo />

        {/* Center: Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main">
          {publicNavItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-teal-500/10 text-teal-300 border border-teal-500/20"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="hidden xl:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                href={dashboardHref}
                className="flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-all shadow-md shadow-teal-500/20"
              >
                <RocketIcon className="h-4 w-4" />
                Go to Dashboard
              </Link>

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-surface px-3 py-1.5 text-xs text-white">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-500/20 text-[10px] font-bold text-teal-300">
                  {(userName || "User").charAt(0).toUpperCase()}
                </span>
                <span className="font-medium truncate max-w-[100px]">{userName || "User"}</span>
                <div>
                  <button
                    type="button"
                    onClick={signOut}
                    title="Log out"
                    className="p-1 text-white/40 hover:text-red-400 transition-colors"
                  >
                    <LogoutIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-xl border border-white/10 bg-surface px-4 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="flex items-center gap-1.5 rounded-xl bg-teal-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-all shadow-md shadow-teal-500/20"
              >
                <UserPlusIcon className="h-4 w-4" />
                Try Free
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-surface text-white/70 hover:text-white xl:hidden"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-b border-white/10 bg-surface/98 p-4 xl:hidden animate-fadeIn">
          <nav className="flex flex-col gap-2">
            {publicNavItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold ${
                    isActive
                      ? "bg-teal-500/10 text-teal-300 border border-teal-500/20"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-teal-400" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
            {isAuthenticated ? (
              <div className="flex flex-col gap-2">
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-teal-400 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-all shadow-md shadow-teal-500/20"
                >
                  <RocketIcon className="h-4 w-4" />
                  Go to Dashboard
                </Link>
                {userName && (
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-background/70 px-4 py-2.5 text-xs text-white">
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-500/20 text-xs font-bold text-teal-300">
                        {userName.charAt(0)}
                      </span>
                      <span className="font-medium truncate">{userName}</span>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={signOut}
                        title="Log out"
                        className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-white/50 hover:text-red-400 transition-colors"
                      >
                        <LogoutIcon className="h-4 w-4" />
                        <span>Log out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-white/10 bg-background py-2.5 text-center text-xs font-bold text-white"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl bg-teal-400 py-2.5 text-center text-xs font-bold text-slate-950"
                >
                  Try Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
