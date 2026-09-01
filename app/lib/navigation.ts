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
} from "../components/icons";

export interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

const learningNavItems: NavItem[] = [
  { label: "Body Regions", href: "#", icon: LockIcon },
  { label: "Example Reports", href: "#", icon: FileTextIcon },
  { label: "Reporting Standards", href: "#", icon: ShieldCheckIcon },
];

export function getNavGroups(isAuthenticated: boolean): NavGroup[] {
  const gettingStartedItems: NavItem[] = isAuthenticated
    ? [
        { label: "Home", href: "/", icon: HouseIcon },
        { label: "New Report", href: "/new-report", icon: RocketIcon },
        { label: "My Reports", href: "/my-reports", icon: DollarCircleIcon },
      ]
    : [
        { label: "Home", href: "/", icon: HouseIcon },
        { label: "How It Works", href: "/how-it-works", icon: RocketIcon },
        { label: "Pricing", href: "/pricing", icon: DollarCircleIcon },
        { label: "FAQ", href: "/faq", icon: QuestionCircleIcon },
      ];

  const groups: NavGroup[] = [
    { title: "Getting Started", items: gettingStartedItems },
    { title: "Learning", items: learningNavItems },
  ];

  if (!isAuthenticated) {
    groups.push({
      title: "Account",
      items: [
        { label: "Login", href: "/login", icon: LoginIcon },
        { label: "Register", href: "/signup", icon: UserPlusIcon },
      ],
    });
  }

  return groups;
}

export const startReportingHref = "/new-report";
export const viewExampleReportHref = "#";
export const viewAllReportsHref = "/my-reports";

export const buyTemplateHref = "https://framer.com/marketplace";
export const joinCommunityHref = "https://framer.com/community";
export const contactSupportHref = "mailto:support@documint.co";
export const documintCommunityHref = "https://framer.com/community";
