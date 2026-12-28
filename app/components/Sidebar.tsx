import { SidebarContent } from "./SidebarContent";
import type { SessionUser } from "@/lib/session";

export function Sidebar({ user }: { user: SessionUser }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-80 border-r border-border-subtle bg-background lg:block">
      <div className="sidebar-scrollbar flex h-full flex-col overflow-y-auto px-6 py-6">
        <SidebarContent user={user} />
      </div>
    </aside>
  );
}
