import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";

interface AppShellProps {
  isAuthenticated: boolean;
  userName?: string;
  userEmail?: string;
  children: ReactNode;
}

export function AppShell({
  isAuthenticated,
  userName,
  userEmail,
  children,
}: AppShellProps) {
  return (
    <>
      <Sidebar
        isAuthenticated={isAuthenticated}
        userName={userName}
        userEmail={userEmail}
      />
      <MobileNav
        isAuthenticated={isAuthenticated}
        userName={userName}
        userEmail={userEmail}
      />
      <main className="min-w-0 overflow-x-clip pt-16 lg:pl-80 lg:pt-0">
        {children}
      </main>
    </>
  );
}
