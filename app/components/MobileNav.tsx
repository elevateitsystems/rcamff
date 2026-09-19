"use client";

import { useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { SidebarContent } from "./SidebarContent";
import { CloseIcon, MenuIcon } from "./icons";

interface MobileNavProps {
  isAuthenticated: boolean;
  userName?: string;
  userEmail?: string;
}

export function MobileNav({ isAuthenticated, userName, userEmail }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border-subtle bg-background px-5">
        <BrandLogo />
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-surface"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </header>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/60"
        />
        <div
          className={`sidebar-scrollbar absolute inset-y-0 left-0 flex w-[85%] max-w-[320px] flex-col overflow-y-auto border-r border-border-subtle bg-background px-6 py-6 shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <SidebarContent
            isAuthenticated={isAuthenticated}
            userName={userName}
            userEmail={userEmail}
            onNavigate={() => setOpen(false)}
            headerExtra={
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-surface hover:text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}
