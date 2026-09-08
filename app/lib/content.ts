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
      "WriteXrayReports is an AI-powered learning platform that helps radiography students practise report writing and receive structured feedback.",
  },
  {
    question: "Who is WriteXrayReports for?",
    answer:
      "It is built for radiography, medical imaging and other healthcare students who want more structured practice interpreting images and writing reports.",
  },
  {
    question: "What is the difference between Examiner Mode and Coach Mode?",
    answer:
      "Coach Mode supports learning with guidance and feedback as you work. Examiner Mode removes prompts and recreates a more realistic assessment experience.",
  },
  {
    question: "What types of cases are included?",
    answer:
      "The case library covers a growing range of radiographic examinations, normal appearances and pathologies, with varied clinical histories and levels of difficulty.",
  },
  {
    question: "How is my report assessed?",
    answer:
      "Your report is assessed against structured criteria and the case's Gold Standard findings, including observation, terminology, accuracy and communication.",
  },
  {
    question: "Is the AI feedback accurate?",
    answer:
      "The feedback is designed as an educational aid and is aligned with structured reporting criteria. It should support—not replace—teaching, supervision or clinical judgement.",
  },
  {
    question: "How many reports can I complete?",
    answer:
      "Your report allowance depends on your plan. Free accounts include introductory reports, while paid plans provide a larger practice allowance.",
  },
  {
    question: "Can I use WriteXrayReports on my mobile device?",
    answer:
      "Yes. The platform is responsive and works on modern phones and tablets, though a larger screen offers the best experience for viewing radiographs.",
  },
  {
    question: "Is my data secure?",
    answer:
      "We use secure authentication and established service providers to protect your account and reports. We do not sell your personal information.",
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer:
      "Yes. You can cancel a recurring subscription from your account settings. Access continues until the end of the current billing period.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Refund requests are reviewed in line with our Terms of Use and applicable consumer law. Contact support and include the email linked to your account.",
  },
  {
    question: "What is included in the Free plan?",
    answer:
      "The Free plan includes two complete reports—one elbow and one knee case—with assessment, personalised feedback, a rubric breakdown and Gold Standard comparison. No credit card is required.",
  },
  {
    question: "What is included in the Semester Pass?",
    answer:
      "The Semester Pass includes 120 days of Premium access, with unlimited reports, Coach and Examiner modes, full feedback, progress tools and learning resources.",
  },
  {
    question: "What is included in the Premium Monthly plan?",
    answer:
      "Premium Monthly provides unlimited reports, Coach and Examiner modes, full feedback, Gold Standard comparisons, progress tools and learning resources, billed monthly.",
  },
  {
    question: "What is included in the Professional Annual plan?",
    answer:
      "Professional Annual includes a full year of unlimited Premium practice plus annual benefits such as early access to new case libraries and exclusive educational content as it becomes available.",
  },
  {
    question: "How does the Semester Pass work?",
    answer:
      "You make one payment for 120 days of complete Premium access. It is designed to cover a semester, placement and exam-preparation period without monthly billing.",
  },
  {
    question: "Will more cases be added in the future?",
    answer:
      "Yes. The library is designed to grow with new examinations, clinical presentations and levels of difficulty.",
  },
  {
    question: "Can I download or export my reports?",
    answer:
      "Your completed work stays available in My Reports. Export options may vary by plan as the reporting workspace continues to develop.",
  },
  {
    question: "Do you offer discounts for universities or groups?",
    answer:
      "We welcome enquiries from universities, educators and student groups. Contact support with your group size and requirements.",
  },
  {
    question: "How can I contact support?",
    answer:
      "Visit the Support page to send a message. Include your account email and a short description so the team can help efficiently.",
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
