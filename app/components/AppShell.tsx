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
      <div className="pt-16 lg:pl-68 lg:pt-0">{children}</div>
    </>
  );
}
