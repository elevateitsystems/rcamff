import { redirect } from "next/navigation";
import { BrandLogo } from "@/app/components/BrandLogo";
import { LogoutIcon } from "@/app/components/icons";
import { logout } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/session";

export default async function OnboardingLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/signup");

  return (
    <div className="min-h-screen bg-background text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <BrandLogo />
          <form action={logout}>
            <button type="submit" className="flex items-center gap-2 text-xs font-semibold text-white/55 transition hover:text-white"><LogoutIcon className="h-4 w-4" /> Log out</button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>
    </div>
  );
}
