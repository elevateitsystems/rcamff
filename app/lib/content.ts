import type { ComponentType } from "react";
import {
  BarChartIcon,
  BrainIcon,
  FacebookSocialIcon,
  FileTextIcon,
  GraduationCapIcon,
  type IconProps,
  InstagramSocialIcon,
  XSocialIcon,
  YoutubeSocialIcon,
} from "../components/icons";

export interface FeatureCardData {
  title: string;
  description: string;
  href: string;
  icon: ComponentType<IconProps>;
}

export const featureCards: FeatureCardData[] = [
  {
    title: "Write Reports",
    description:
      "Structured reporting tools help you write clear, accurate and professional reports every time.",
    href: "#",
    icon: FileTextIcon,
  },
  {
    title: "AI Feedback",
    description:
      "Receive instant, detailed feedback aligned with university marking rubrics and reporting standards.",
    href: "#",
    icon: BrainIcon,
  },
  {
    title: "Track Progress",
    description:
      "Monitor your improvement over time and focus on the areas that will improve your results.",
    href: "#",
    icon: BarChartIcon,
  },
  {
    title: "Learn Faster",
    description:
      "Access exemplar reports, key learning points and radiographic anatomy resources.",
    href: "#",
    icon: GraduationCapIcon,
  },
];

export interface RecentReportData {
  image: string;
  caseTitle: string;
  caseSubtitle: string;
  examination: string;
  score: number;
  date: string;
  href: string;
}

export const recentReports: RecentReportData[] = [
  {
    image: "/assets/xray_black.png",
    caseTitle: "Chest – Case 12",
    caseSubtitle: "Shortness of breath",
    examination: "Chest X-ray",
    score: 72,
    date: "10 May 2025",
    href: "#",
  },
  {
    image: "/assets/xray_black.png",
    caseTitle: "Cervical – Case 7",
    caseSubtitle: "Neck pain",
    examination: "Cervical Spine",
    score: 85,
    date: "9 May 2025",
    href: "#",
  },
  {
    image: "/assets/xray_black.png",
    caseTitle: "Lumbar – Case 3",
    caseSubtitle: "Lower back pain",
    examination: "Lumbar Spine",
    score: 68,
    date: "8 May 2025",
    href: "#",
  },
  {
    image: "/assets/xray_black.png",
    caseTitle: "Chest – Case 5",
    caseSubtitle: "Cough",
    examination: "Chest X-ray",
    score: 90,
    date: "7 May 2025",
    href: "#",
  },
];

export interface FaqItemData {
  question: string;
  answer: string;
}

export const faqItems: FaqItemData[] = [
  {
    question: "What is WriteXrayReports?",
    answer:
      "WriteXrayReports is an AI-powered coaching platform that helps radiography students write clear, accurate reports and get instant feedback aligned with university marking standards.",
  },
  {
    question: "How does the AI feedback work?",
    answer:
      "Submit a report and our AI reviews it against clinical reporting standards, checking anatomy accuracy, terminology, clinical correlation and structure, then gives you a competency score with specific pointers to improve.",
  },
  {
    question: "Is this aligned with university marking rubrics?",
    answer:
      "Yes. Feedback criteria are mapped to common radiography reporting rubrics used across universities, so the scores and suggestions reflect what your assessors are actually looking for.",
  },
  {
    question: "Can I use WriteXrayReports on my mobile device?",
    answer:
      "Yes. The platform is fully responsive, so you can write reports, review feedback and study exemplar reports from your phone, tablet or desktop.",
  },
];

export interface SocialLinkData {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
}

export const socialLinks: SocialLinkData[] = [
  { label: "X", href: "https://x.com", icon: XSocialIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeSocialIcon },
  { label: "Facebook", href: "https://facebook.com", icon: FacebookSocialIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramSocialIcon },
];
