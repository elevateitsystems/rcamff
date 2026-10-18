import { Button } from "@/app/components/Button";
import { 
  ShieldCheckIcon, 
  BrainIcon, 
  FileTextIcon, 
  GraduationCapIcon, 
  RefreshCwIcon, 
  RocketIcon,
  ArrowRightIcon 
} from "@/app/components/icons";

// Inline SVG icons
const StarIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

// Clipboard / Reports icon (matches screenshot)
const ClipboardIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
);

// Users icon (matches screenshot)
const UsersIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const SparklesIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const ClockIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const InfinityIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AwardIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const DefaultProfileIcon = ({ className = "h-6 w-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
  </svg>
);

export function SocialProofMembershipSection() {
  const testimonials = [
    {
      rating: 5,
      quote: "The feedback is so detailed and easy to understand. It's helped me so much with my exams.",
      name: "Emily R.",
      course: "Bachelor of Radiography",
    },
    {
      rating: 5,
      quote: "I love how it shows exactly what I missed and how to improve. My marks have gone up!",
      name: "Liam T.",
      course: "Bachelor of Radiography",
    },
    {
      rating: 5,
      quote: "Exam Elite™ helped me practise under real exam conditions. I felt so much more prepared.",
      name: "Sophie M.",
      course: "Bachelor of Radiography",
    },
  ];

  const plans = [
    {
      name: "FREE",
      price: "$0",
      period: "2 complete reports",
      cta: "Start Free",
      popular: false,
      features: [],
    },
    {
      name: "STUDENT FAVOURITE",
      price: "$59",
      period: "120 days",
      cta: "Choose Semester",
      popular: true,
      features: ["One semester of unlimited practice."],
    },
    {
      name: "PREMIUM MONTHLY",
      price: "$19",
      period: "per month",
      cta: "Choose Monthly",
      popular: false,
      features: ["Flexible Premium access."],
    },
    {
      name: "⭐ BEST VALUE",
      price: "$149",
      period: "per year",
      cta: "Choose Annual",
      popular: true,
      features: ["or 4 × $37.25 with Afterpay", "A full year to practise, improve and prepare."],
    },
  ];

  return (
    <section className="py-16 border-t border-white/10">
      {/* Testimonials Header + Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Students are becoming better reporters.
        </h2>

        {/* Stats – exact icons from your screenshot */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-white/70">
          <span className="flex items-center gap-1.5">
            <StarIcon className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-white">4.9/5</span>
            <span className="text-white/50">Student Rating</span>
          </span>

          <span className="flex items-center gap-1.5">
            <ClipboardIcon className="h-4 w-4 text-teal-400" />
            <span className="font-semibold text-white">12,450+</span>
            <span className="text-white/50">Reports Completed</span>
          </span>

          <span className="flex items-center gap-1.5">
            <UsersIcon className="h-4 w-4 text-teal-400" />
            <span className="font-semibold text-white">2,300+</span>
            <span className="text-white/50">Students Practising</span>
          </span>
        </div>
      </div>

      {/* Testimonial Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-white/10 bg-surface/50 p-6 hover:border-teal-500/30 transition-all hover:-translate-y-1"
          >
            <div className="flex gap-0.5 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <p className="text-base font-medium text-white/90 leading-relaxed">
              &quot;{t.quote}&quot;
            </p>
            <div className="mt-5 flex items-center gap-3">
              {/* Default profile icon */}
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-white/60">
                <DefaultProfileIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-sm text-white/50">{t.course}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Section */}
      <div className="mt-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Choose how you want to prepare.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl border p-6 text-center transition-all ${
                plan.popular
                  ? "border-teal-500/50 bg-gradient-to-b from-teal-950/30 to-surface"
                  : "border-white/10 bg-surface/50"
              } hover:border-teal-500/40 hover:-translate-y-1`}
            >
              {plan.name.includes("BEST VALUE") && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-xs font-black text-white px-4 py-1 rounded-full uppercase tracking-wider">
                  Best Value
                </div>
              )}
              {plan.name === "STUDENT FAVOURITE" && (
                <div className="absolute z-10 -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-brand-500 text-xs font-black text-slate-950 px-4 py-1 rounded-full uppercase tracking-wider">
                  Student Favourite
                </div>
              )}
              <div className="mt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                  {plan.name}
                </p>
                <p className="mt-2 text-4xl font-extrabold text-white">{plan.price}</p>
                <p className="text-sm text-white/50">{plan.period}</p>
                {plan.features.map((feature, i) => (
                  <p key={i} className="mt-1 text-xs text-white/60">
                    {feature}
                  </p>
                ))}
                <Button
                  href={plan.name === "FREE" ? "/signup" : "/plans"}
                  variant={plan.popular ? "primary" : "secondary"}
                  rounded="xl"
                  fullWidth
                  className={`mt-4 ${
                    plan.popular
                      ? "bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold shadow-lg shadow-teal-500/20"
                      : ""
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Features bar */}
        <div className="mt-6 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3 rounded-full border border-white/10 bg-surface/50 text-xs text-white/60">
            <span className="flex items-center gap-1.5">
              <InfinityIcon className="h-3.5 w-3.5 text-teal-400" />
              Unlimited reports
            </span>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5">
              <AwardIcon className="h-3.5 w-3.5 text-teal-400" />
              Coach + Examiner Mode
            </span>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5">
              <SparklesIcon className="h-3.5 w-3.5 text-teal-400" />
              Full AI feedback
            </span>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheckIcon className="h-3.5 w-3.5 text-teal-400" />
              Gold Standard comparison
            </span>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5 text-teal-400" />
              Progress tracking
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
