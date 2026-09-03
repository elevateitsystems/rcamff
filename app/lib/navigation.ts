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
  BrainIcon,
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
          { label: "Student Library", href: "/cases", icon: GraduationCapIcon },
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
        { label: "Case Library", href: "/cases", icon: GraduationCapIcon, badge: "New" },
        { label: "Write Report", href: "/workspace/chest-case-01", icon: RocketIcon },
        { label: "My Reports", href: "/my-reports", icon: FileTextIcon },
      ]
    : [
        { label: "Home", href: "/", icon: HouseIcon },
        { label: "How It Works", href: "/how-it-works", icon: RocketIcon },
        { label: "Case Library", href: "/cases", icon: BrainIcon },
        { label: "Pricing (AUD)", href: "/pricing", icon: DollarCircleIcon },
        { label: "FAQ", href: "/faq", icon: QuestionCircleIcon },
        { label: "About Platform", href: "/about", icon: ShieldCheckIcon },
      ];

  const groups: NavGroup[] = [
    { title: "Navigation", items: gettingStartedItems },
  ];

  if (isAuthenticated) {
    groups.push({
      title: "Learning Resources",
      items: [
        { label: "Exam Readiness", href: "/how-it-works", icon: ShieldCheckIcon },
        { label: "Account & Plan", href: "/account", icon: LockIcon },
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

export const startReportingHref = "/workspace/chest-case-01";
export const viewExampleReportHref = "/workspace/chest-case-01/feedback";
export const viewAllReportsHref = "/my-reports";

export const contactSupportHref = "mailto:support@writexrayreports.com";
export const documintCommunityHref = "https://writexrayreports.com/community";
