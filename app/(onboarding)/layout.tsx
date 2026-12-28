"use client";

import { BrandLogo } from "@/app/components/BrandLogo";
import { LogoutIcon } from "@/app/components/icons";
import { RequireAuth } from "@/app/components/RouteGuards";
import { useLogout } from "@/app/components/SessionProvider";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  const signOut = useLogout();
  return (
    <RequireAuth>
      {() => (
        <div className="min-h-screen bg-background text-white">
          <header className="border-b border-white/10">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
              <BrandLogo />
              <button type="button" onClick={signOut} className="flex items-center gap-2 text-xs font-semibold text-white/55 transition hover:text-white"><LogoutIcon className="h-4 w-4" /> Log out</button>
            </div>
          </header>
          <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>
        </div>
      )}
    </RequireAuth>
  );
}
