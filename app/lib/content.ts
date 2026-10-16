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
    href: "/report-writing-tool",
  },
  {
    image: "/assets/xray_black.png",
    caseTitle: "Cervical – Case 7",
    caseSubtitle: "Neck pain",
    examination: "Cervical Spine",
    score: 85,
    date: "9 May 2025",
    href: "/report-writing-tool",
  },
  {
    image: "/assets/xray_black.png",
    caseTitle: "Lumbar – Case 3",
    caseSubtitle: "Lower back pain",
    examination: "Lumbar Spine",
    score: 68,
    date: "8 May 2025",
    href: "/report-writing-tool",
  },
  {
    image: "/assets/xray_black.png",
    caseTitle: "Chest – Case 5",
    caseSubtitle: "Cough",
    examination: "Chest X-ray",
    score: 90,
    date: "7 May 2025",
    href: "/report-writing-tool",
  },
];

export type FaqItemData = {
  question: string;
  answer: string;
  category?: string;
};

export const faqItems: FaqItemData[] = [
  // ── General ─────────────────────────────────────────────────────────────
  {
    question: "What is WriteXrayReports?",
    answer:
      "WriteXrayReports is an interactive radiographic reporting education platform designed to help you become a confident, systematic and exam-ready reporter. Instead of passively reading examples, you actually practise. You interpret clinical radiographs, write your own report and receive immediate personalised feedback against structured reporting rubrics and Gold Standard reports. The goal isn't to have AI write reports for you — it's to help you become better at writing them yourself.",
    category: "General",
  },
  {
    question: "Who is WriteXrayReports for?",
    answer:
      "WriteXrayReports is designed for healthcare students who need to develop radiographic interpretation and reporting skills, including radiography and medical imaging students, chiropractic students, medical students, osteopathy students, physiotherapy students and other healthcare students learning radiographic interpretation and reporting. It's particularly useful if you're preparing for reporting examinations, OSCEs, Vivas, clinical placement, practical assessments or graduate practice. Whether you're just learning how to structure a report or preparing to perform under exam conditions, WriteXrayReports is designed to help you progress towards independent reporting.",
    category: "General",
  },
  {
    question: "I'm not very confident at reporting yet. Is this still for me?",
    answer:
      "Absolutely. You don't need to be good at reporting before you start practising it. WriteXrayReports is designed to help you progress from \"I'm not sure what I'm looking for\" to \"I know how to systematically assess this image and communicate what I've found.\" Coach Mode provides additional support while you're learning, and you can gradually move towards independent reporting as your confidence develops.",
    category: "General",
  },
  {
    question: "Will WriteXrayReports write my reports for me?",
    answer:
      "No — and that's intentional. WriteXrayReports is designed to make you a better reporter, not make you dependent on AI. The platform helps you observe, reason, structure and improve your own reports through deliberate practice and personalised feedback. You remain the author.",
    category: "General",
  },
  {
    question: "What is the difference between Examiner Mode and Coach Mode?",
    answer:
      "Think of them as two different stages of learning. Coach Mode — Learn: supports you while you develop your reporting skills using prompts, guidance and educational support to encourage systematic interpretation and clinical reasoning without simply giving you the answer. Examiner Mode — Test Yourself: removes the coaching. You independently complete your report before receiving your mark, rubric breakdown and personalised feedback. Coach Mode helps you build the skill. Examiner Mode shows you how well you can perform it independently.",
    category: "General",
  },
  {
    question: "What types of cases are included?",
    answer:
      "The Case Library includes clinical radiographic examinations across multiple body regions and levels of difficulty. Cases may include normal examinations, trauma and fractures, degenerative disease, paediatric examinations, poor-quality examinations, complex pathology, basic single-view cases and Multi-image Series cases. New cases will continue to be added as the library grows. The aim isn't simply to give you more cases — it's to give you enough varied deliberate practice that unfamiliar images stop feeling unfamiliar.",
    category: "General",
  },
  {
    question: "How is my report assessed?",
    answer:
      "Your report is assessed against structured educational references including a Gold Standard Report, Gold Standard findings and a region-specific reporting rubric. Assessment considers accuracy and completeness, systematic assessment, clinical reasoning, report structure, professional terminology, clinical impression and patient safety. You don't simply receive a score — the feedback helps you understand what you did well, what you missed, why it matters and what to improve next time.",
    category: "General",
  },
  {
    question:
      "Do I have to use exactly the same wording as the Gold Standard Report?",
    answer:
      "No. Radiographic findings can often be communicated correctly using different professional terminology. Your report should be assessed on whether you've correctly identified, described and interpreted the relevant findings — not whether you've memorised the exact wording of a model answer. The Gold Standard is there to teach you what an excellent report can look like.",
    category: "General",
  },
  {
    question: "Is the AI feedback accurate?",
    answer:
      "WriteXrayReports does not rely on the AI simply generating an opinion about your report. Assessment is anchored to structured educational material created for each case, including Gold Standard findings, reporting rubrics and reference reports. This gives the AI a defined educational framework against which to assess your work and provide meaningful feedback. AI should support your education — not replace professional teaching, university assessment or clinical judgement.",
    category: "General",
  },

  // ── Trying WriteXrayReports ─────────────────────────────────────────────
  {
    question: "Can I try WriteXrayReports before paying?",
    answer:
      "Yes. Every new student receives two complete reporting cases free: 1 × Elbow case and 1 × Knee case. You'll complete the reporting process and receive assessment, personalised feedback, a rubric breakdown and Gold Standard comparison. No credit card is required. We want you to experience how WriteXrayReports works before deciding whether it's worth investing in.",
    category: "Trying WriteXrayReports",
  },
  {
    question: "What is included with Free Access?",
    answer:
      "Your two free reports include an elbow reporting case, a knee reporting case, structured reporting workspace, AI Examiner assessment, personalised feedback, rubric breakdown, Gold Standard comparison and progress saved to your account. There is no time limit forcing you to rush through them — complete your reports when you're ready.",
    category: "Trying WriteXrayReports",
  },
  {
    question: "What happens after I've completed my two free reports?",
    answer:
      "Your reports and educational progress remain saved to your account. If you want to continue practising, you can choose the Premium access period that best matches your studies: Semester Pass — $59 / 120 days, Premium Monthly — $19 / month, or Professional Annual — $149 / year. You don't lose the work you've already completed.",
    category: "Trying WriteXrayReports",
  },

  // ── Premium Membership ──────────────────────────────────────────────────
  {
    question: "What do I get with Premium?",
    answer:
      "Premium gives you the complete WriteXrayReports reporting-development experience, including unlimited reports, Coach Mode, Examiner Mode, Series Mode, full AI feedback, Gold Standard comparisons, rubric breakdowns, Learning Intelligence, Progress Dashboard, Full Glossary, unlimited report history, XP & Achievements and Community Leaderboard. Rather than paying for individual cases or features, your Premium access gives you the tools to practise repeatedly, identify weaknesses and build reporting confidence over time.",
    category: "Premium Membership",
  },
  {
    question: "What's the difference between Semester, Monthly and Annual?",
    answer:
      "The core Premium educational experience is the same — you're primarily choosing how long you want access. Semester Pass — $59 / 120 days is best suited to students who want Premium access across a university semester, placement block or examination-preparation period. Premium Monthly — $19 / month is best suited to students who want maximum flexibility or a shorter period of intensive practice; cancel whenever you choose. Professional Annual — $149 / year is best suited to students who want to develop their reporting throughout the year, provides the strongest long-term value and includes additional Annual subscriber benefits. $149/year works out to approximately $12.42 per month. Professional Annual can also be purchased using 4 × $37.25 interest-free payments with Afterpay, subject to eligibility.",
    category: "Premium Membership",
  },
  {
    question: "How does the Semester Pass work?",
    answer:
      "The Semester Pass is a one-time $59 payment providing 120 consecutive days of Premium access from the date of purchase. There is no recurring Semester Pass charge. When the 120 days end, your Premium access ends unless you choose another plan. Your educational history remains saved.",
    category: "Premium Membership",
  },
  {
    question: "Can I cancel Premium Monthly?",
    answer:
      "Yes. Premium Monthly can be cancelled at any time. You'll continue to have Premium access until the end of the period you've already paid for.",
    category: "Premium Membership",
  },
  {
    question: "What happens to my progress if my Premium access ends?",
    answer:
      "You keep it. Your educational history remains associated with your account, including your reports, assessment history, scores, achievements and learning progress. If you return to Premium later, you can continue from where you left off.",
    category: "Premium Membership",
  },

  // ── Exam Elite™ ─────────────────────────────────────────────────────────
  {
    question: "What is Exam Elite™?",
    answer:
      "Exam Elite™ is the advanced examination-preparation system for students who want to know whether they can perform under pressure — not just practise when comfortable. It recreates realistic conditions for timed reporting examinations, OSCE-style assessments, Viva-style examinations, voice reporting and verbal clinical reasoning. During examination simulations, the coaching disappears. No hints. No prompts. Just you, the case and the clock. Afterwards, you receive detailed assessment designed to show you where you're exam-ready and where you're still losing marks.",
    category: "Exam Elite™",
  },
  {
    question: "What's the difference between Premium and Exam Elite™?",
    answer:
      "They solve two different problems. Premium — Build the skill: use Premium to learn, practise, receive coaching, identify weaknesses and become a better radiographic reporter. Exam Elite™ — Perform the skill: use Exam Elite™ to practise performing independently against the clock and under examination-style conditions. A simple way to think about it: Premium = Learn → Practise → Improve; Exam Elite™ = Perform → Assess → Prepare. If Premium asks \"Can you report this?\", Exam Elite™ asks \"Can you report it accurately when the clock is running and nobody is helping you?\"",
    category: "Exam Elite™",
  },
  {
    question: "What's included in Exam Elite™?",
    answer:
      "Exam Elite™ includes advanced examination-preparation features such as timed reporting examinations, OSCE simulations, Viva-style examinations, voice dictation, verbal clinical reasoning practice, randomised examination cases, realistic examination conditions, AI Examiner marking, examination-specific rubrics, Gold Standard comparison, detailed examiner-style feedback, voice and communication analysis, Exam Readiness Reports, performance tracking over repeated attempts, lifetime access and Pay-It-Forward Licence Transfer. The objective is to make exam conditions familiar before they actually matter.",
    category: "Exam Elite™",
  },
  {
    question: "How does voice dictation work in Exam Elite™?",
    answer:
      "Exam Elite™ allows you to practise verbally communicating your findings and clinical reasoning as you may need to during an OSCE, Viva or oral reporting assessment. Where supported, your response can be transcribed and analysed for structure, clinical terminology, clinical reasoning, completeness, speaking pace, hesitation, filler words, communication and timing. The goal isn't to make you sound scripted — it's to help you communicate clearly, systematically and confidently under pressure.",
    category: "Exam Elite™",
  },
  {
    question: "What is the Exam Readiness Report?",
    answer:
      "After Exam Elite™ assessments, your performance contributes to an Exam Readiness Report. Instead of simply telling you that you scored 72%, it is designed to help answer: \"If my exam were tomorrow, where am I most likely to lose marks?\" It can identify reporting accuracy, clinical reasoning, timing, communication, terminology, missed findings, strongest areas, weakest areas and revision priorities. This gives you something much more useful than another practice score — a clearer idea of what to work on next.",
    category: "Exam Elite™",
  },
  {
    question: "How much does Exam Elite™ cost?",
    answer:
      "Exam Elite™ is AUD $499 one-time, or 4 × AUD $124.75 with Afterpay (subject to Afterpay eligibility). It is not a monthly or annual subscription. Your purchase provides lifetime access to Exam Elite™.",
    category: "Exam Elite™",
  },
  {
    question: "Why does Exam Elite™ cost $499?",
    answer:
      "Exam Elite™ isn't designed to be another case library or revision subscription. It's a dedicated examination simulation and readiness system designed to help you repeatedly practise the conditions that are difficult to recreate when studying alone: time pressure, independent reasoning, verbal communication, examination structure and performance without prompts. The value isn't simply access to software — it's the opportunity to discover your weaknesses before you're sitting in the examination where they count. And because access is lifetime, you can begin preparing well before your final examination period rather than trying to cram examination technique at the end.",
    category: "Exam Elite™",
  },
  {
    question: "Do I need Premium to buy Exam Elite™?",
    answer:
      "No. Exam Elite™ is a separate product and can be purchased independently. Students who use both have access to two complementary learning environments: Premium to build and improve reporting skills, and Exam Elite™ to practise performing those skills under examination conditions.",
    category: "Exam Elite™",
  },
  {
    question: "Is Exam Elite™ a recurring subscription?",
    answer:
      "No. You pay $499 once, or use the available 4 × $124.75 Afterpay option. There are no monthly or annual Exam Elite™ subscription fees.",
    category: "Exam Elite™",
  },
  {
    question: "Can I transfer Exam Elite™ when I graduate?",
    answer:
      "Yes. Exam Elite™ includes the Pay-It-Forward Licence Transfer. When you no longer need your Exam Elite™ access, you may permanently transfer the licence to another eligible student. Your own Exam Elite™ access is then permanently revoked, and your personal educational history is not transferred to the new student. It's one licence — passed forward to help another student prepare.",
    category: "Exam Elite™",
  },

  // ── Cases & Platform ────────────────────────────────────────────────────
  {
    question: "Will more cases be added?",
    answer:
      "Yes. The Case Library is designed to continue expanding with additional examinations, pathology, body regions and levels of difficulty. The goal is to create an increasingly comprehensive environment for deliberate radiographic reporting practice.",
    category: "Cases & Platform",
  },
  {
    question: "Can I use WriteXrayReports on my phone?",
    answer:
      "Yes. WriteXrayReports is designed to be responsive across desktop, tablet and mobile devices. However, because radiographic interpretation benefits from screen space, a desktop or laptop is recommended for the best reporting experience.",
    category: "Cases & Platform",
  },
  {
    question: "Can I review my previous reports?",
    answer:
      "Yes. Premium members can access their previous reports and assessment history so they can review feedback and monitor their development over time. Additional export and portfolio functionality may be introduced in future releases.",
    category: "Cases & Platform",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. Account information, reports and educational progress are stored using appropriate security practices. Payments are processed securely through Stripe and approved payment integrations. WriteXrayReports does not directly store your card details.",
    category: "Cases & Platform",
  },
  {
    question: "Can I pay with Afterpay?",
    answer:
      "Afterpay is available for selected products, subject to eligibility. Professional Annual — 4 × $37.25. Exam Elite™ — 4 × $124.75. This allows eligible students to spread the purchase while receiving the same product access.",
    category: "Cases & Platform",
  },
  {
    question: "Do you offer university or group access?",
    answer:
      "Institutional access is planned for a future release. WriteXrayReports is intended to complement university education rather than replace it. Universities, clinical educators or organisations interested in future institutional access are welcome to contact us.",
    category: "Cases & Platform",
  },
  {
    question: "How can I contact support?",
    answer:
      "Need help choosing a plan, accessing your account or understanding how WriteXrayReports works? Email support@writexrayreports.com — we're happy to help.",
    category: "Cases & Platform",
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
