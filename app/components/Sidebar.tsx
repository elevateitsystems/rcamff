import { SidebarContent } from "./SidebarContent";

interface SidebarProps {
  isAuthenticated: boolean;
  userName?: string;
  userEmail?: string;
}

export function Sidebar({ isAuthenticated, userName, userEmail }: SidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-80 border-r border-border-subtle bg-background lg:block">
      <div className="sidebar-scrollbar flex h-full flex-col overflow-y-auto px-6 py-6">
        <SidebarContent
          isAuthenticated={isAuthenticated}
          userName={userName}
          userEmail={userEmail}
          showProfile
        />
      </div>

      
    </aside>
  );
}
