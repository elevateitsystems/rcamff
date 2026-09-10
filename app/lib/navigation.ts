import type { ComponentType } from "react";
import {
  DollarCircleIcon,
  FileTextIcon,
  HouseIcon,
  type IconProps,
  LockIcon,
  LoginIcon,
  QuestionCircleIcon,
  RocketIcon,
  ShieldCheckIcon,
  UserPlusIcon,
  BarChartIcon,
  GraduationCapIcon,
} from "../components/icons";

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

export const learningNavItems: NavItem[] = [
  { label: "Case Library", href: "/cases", icon: FileTextIcon, badge: "4 Cases" },
  { label: "OSCE Exam Prep", href: "/how-it-works", icon: ShieldCheckIcon },
  { label: "Reporting Rubrics", href: "/faq", icon: GraduationCapIcon },
];

export function getNavGroups(isAuthenticated: boolean, role: string = "student"): NavGroup[] {
  if (role === "admin") {
    return [
      {
        title: "Educator Portal",
        items: [
          { label: "Admin Overview", href: "/admin", icon: BarChartIcon },
          { label: "Case CMS", href: "/admin/cases", icon: FileTextIcon, badge: "Manage" },
          { label: "Add New Case", href: "/admin/cases/new", icon: RocketIcon },
          { label: "Knowledge Base", href: "/admin/knowledge-base", icon: GraduationCapIcon },
          { label: "Glossary", href: "/admin/glossary", icon: FileTextIcon },
          { label: "Reporting Toolkit", href: "/admin/toolkit", icon: ShieldCheckIcon },
          { label: "Testimonials", href: "/admin/testimonials", icon: GraduationCapIcon },
          { label: "User Management", href: "/admin/users", icon: LockIcon },
        ],
      },
      {
        title: "Account",
        items: [
          { label: "Account Settings", href: "/account", icon: LockIcon },
          { label: "Platform Pricing", href: "/pricing", icon: DollarCircleIcon },
        ],
      },
    ];
  }

  const gettingStartedItems: NavItem[] = isAuthenticated
    ? [
        { label: "Dashboard", href: "/dashboard", icon: HouseIcon },
        { label: "Case Selection", href: "/cases", icon: GraduationCapIcon },
        { label: "New Report", href: "/new-report", icon: RocketIcon },
        { label: "My Reports", href: "/my-reports", icon: FileTextIcon },
        { label: "Progress", href: "/progress", icon: BarChartIcon },
      ]
    : [
        { label: "Home", href: "/", icon: HouseIcon },
        { label: "How It Works", href: "/how-it-works", icon: RocketIcon },
        { label: "Pricing", href: "/pricing", icon: DollarCircleIcon },
        { label: "Support", href: "/support", icon: QuestionCircleIcon },
      ];

  const groups: NavGroup[] = [
    { title: "Navigation", items: gettingStartedItems },
  ];

  if (isAuthenticated) {
    groups.push({
      title: "Learning Resources",
      items: [
        { label: "Reporting Toolkit", href: "/toolkit", icon: ShieldCheckIcon },
        { label: "Glossary", href: "/glossary", icon: FileTextIcon },
        { label: "Knowledge Base", href: "/knowledge-base", icon: GraduationCapIcon },
      ],
    });
    groups.push({
      title: "Account",
      items: [
        { label: "Profile", href: "/profile", icon: LockIcon },
        { label: "Settings", href: "/settings", icon: ShieldCheckIcon },
        { label: "Subscription", href: "/account/subscription", icon: DollarCircleIcon },
      ],
    });
  } else {
    groups.push({
      title: "Account",
      items: [
        { label: "Login", href: "/login", icon: LoginIcon },
        { label: "Register", href: "/signup", icon: UserPlusIcon, badge: "Demo" },
      ],
    });
  }

  return groups;
}

export const startReportingHref = "/new-report";
export const viewExampleReportHref = "/workspace/chest-case-01/feedback";
export const viewAllReportsHref = "/my-reports";

export const contactSupportHref = "mailto:support@writexrayreports.com";
export const documintCommunityHref = "https://writexrayreports.com/community";
