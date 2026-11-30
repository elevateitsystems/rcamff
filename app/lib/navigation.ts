import type { ComponentType } from "react";
import { BookOpen, LibraryBig, Settings } from "lucide-react";
import {
  BarChartIcon,
  DollarCircleIcon,
  FileTextIcon,
  GraduationCapIcon,
  HouseIcon,
  type IconProps,
  MessageSquareTextIcon,
  ShieldCheckIcon,
  UserRoundIcon,
  UsersIcon,
} from "../components/icons";

const BookIcon = BookOpen as ComponentType<IconProps>;
const LibraryIcon = LibraryBig as ComponentType<IconProps>;
const SettingsIcon = Settings as ComponentType<IconProps>;

export interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

const studentGroups: NavGroup[] = [
  {
    title: "Navigation",
    items: [
      { label: "Dashboard", href: "/student/dashboard", icon: HouseIcon },
      { label: "Case Library", href: "/cases", icon: GraduationCapIcon },
      { label: "My Reports", href: "/my-reports", icon: FileTextIcon },
      { label: "Progress", href: "/progress", icon: BarChartIcon },
    ],
  },
  {
    title: "Learning Resources",
    items: [
      { label: "Reporting Toolkit", href: "/toolkit", icon: ShieldCheckIcon },
      { label: "Glossary", href: "/glossary", icon: BookIcon },
      { label: "Knowledge Base", href: "/knowledge-base", icon: LibraryIcon },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Profile", href: "/profile", icon: UserRoundIcon },
      { label: "Settings", href: "/settings", icon: SettingsIcon },
      { label: "Billing & Attempts", href: "/profile?tab=billing", icon: DollarCircleIcon },
      { label: "Study Buddy", href: "/profile?tab=buddy", icon: UsersIcon },
    ],
  },
];

// Administrators only manage the site: no practice, report, progress or billing items.
const adminGroups: NavGroup[] = [
  {
    title: "Admin",
    items: [
      { label: "Admin Dashboard", href: "/admin/dashboard", icon: BarChartIcon },
      { label: "Case Management", href: "/admin/cases", icon: FileTextIcon },
      { label: "Knowledge Base Management", href: "/admin/knowledge-base", icon: LibraryIcon },
      { label: "Glossary Management", href: "/admin/glossary", icon: BookIcon },
      { label: "Reporting Toolkit Management", href: "/admin/toolkit", icon: ShieldCheckIcon },
      { label: "Testimonial Management", href: "/admin/testimonials", icon: MessageSquareTextIcon },
      { label: "Pricing Management", href: "/admin/pricing", icon: DollarCircleIcon },
      { label: "User Management", href: "/admin/users", icon: UsersIcon },
    ],
  },
  { title: "Account", items: [{ label: "Profile", href: "/profile", icon: UserRoundIcon }] },
];

/** Sidebar groups for the signed-in app. */
export function getNavGroups(role: "student" | "admin"): NavGroup[] {
  return role === "admin" ? adminGroups : studentGroups;
}

export const startReportingHref = "/cases";

export const contactSupportHref = "mailto:help@writexrayreports.com";
export const documintCommunityHref = "https://writexrayreports.com/community";
