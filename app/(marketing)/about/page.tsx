import Image from "next/image";
import Link from "next/link";
import {
  BarChartIcon,
  FileTextIcon,
  MonitorUpIcon,
  RefreshCwIcon,
  RocketIcon as JourneyRocketIcon,
  SparklesIcon,
  StethoscopeIcon,
  TargetIcon,
  UserRoundIcon,
  UsersIcon,
} from "@/app/components/icons";

/* ---------- Icons ---------- */
const CheckIcon = ({ className = "h-4 w-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ShieldIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const TrophyIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      {/* ========== HERO ========== */}
      <section className="grid items-start gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            Why WriteXrayReports Exists
          </h1>
          <p className="mt-5 text-base text-white/65 leading-relaxed">
            The problem isn’t that students aren’t studying.
            <br />
            <span className="text-white font-medium">It’s that reporting is a skill — and skills require practice.</span>
          </p>
          <p className="mt-4 text-sm text-white/55 leading-relaxed">
            Students can learn anatomy, pathology and radiographic theory throughout their degree while still having limited opportunities to repeatedly practise complete reports and receive immediate, structured feedback.
          </p>
          <p className="mt-3 text-sm text-white/55 leading-relaxed">
            That can leave capable students approaching reporting assessments, OSCEs and placement thinking:
          </p>
          <p className="mt-2 text-lg font-semibold text-white italic">
            “Am I actually ready?”
          </p>
          <p className="mt-3 text-sm text-white/60">
            WriteXrayReports exists to help answer that question through deliberate practice.
          </p>
        </div>

        {/* Right: X-ray + Feedback card */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1a]">
            <Image
              src="/assets/chest_xray.png"
              alt="Chest X-ray"
              fill
              className="object-cover opacity-80"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/90 via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-72 rounded-xl border border-white/10 bg-slate-950/90 backdrop-blur-md p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] text-white/40 uppercase tracking-wider">Overall Competence</p>
                <p className="text-2xl font-extrabold text-white">A− <span className="text-sm text-white/50">92%</span></p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400 font-bold text-sm">
                HD
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              <p className="text-[11px] font-semibold text-white/70">Feedback Summary</p>
              <ul className="space-y-1 text-[11px] text-white/50">
                <li className="flex items-start gap-1.5">
                  <CheckIcon className="h-3 w-3 text-emerald-400 mt-0.5 shrink-0" />
                  Clear structure & good flow
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckIcon className="h-3 w-3 text-emerald-400 mt-0.5 shrink-0" />
                  Accurate anatomical terminology
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckIcon className="h-3 w-3 text-emerald-400 mt-0.5 shrink-0" />
                  Relevant clinical correlation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PRACTICE LOOP ========== */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm font-medium">
        <span className="text-teal-400">Practise</span>
        <span className="text-white/30">→</span>
        <span className="text-teal-300">Receive Feedback</span>
        <span className="text-white/30">→</span>
        <span className="text-teal-200">Understand Your Mistakes</span>
        <span className="text-white/30">→</span>
        <span className="text-emerald-300">Try Again</span>
        <span className="text-white/30">→</span>
        <span className="text-emerald-400">Improve</span>
      </div>
      <p className="mt-4 text-center text-sm text-white/55 max-w-2xl mx-auto">
        The aim is not simply to help students produce better assignments.
        <br />
        <span className="text-white font-medium">It’s to help develop confident, systematic and independent reporting clinicians.</span>
      </p>

      {/* ========== OUR MISSION ========== */}
      <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="flex items-start gap-5 max-w-4xl">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-400/35 bg-teal-500/10 text-teal-400 shadow-[0_0_24px_rgba(20,184,166,0.1)]">
            <TargetIcon className="h-7 w-7" strokeWidth={1.7} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Our Mission</h2>
            <p className="mt-1 text-base font-semibold text-white">Become exam-ready in radiographic reporting.</p>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">
              Our mission is to help healthcare students develop the confidence and competency to interpret radiographs and communicate their findings independently.
            </p>
            <p className="mt-3 text-sm text-white/60">We believe students improve when they have the opportunity to:</p>
            <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {[
                "Practise regularly",
                "Experience varied clinical cases",
                "Make mistakes safely",
                "Receive immediate, meaningful feedback",
                "Understand why they lost marks",
                "Identify their individual weaknesses",
                "Repeat the skill until it becomes systematic",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white/65">
                  <CheckIcon className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-4 text-sm text-white/50">
              Ultimately, we want students to move from:
              <span className="italic text-white/60"> “I hope I’m ready.” </span>
              to
              <span className="font-semibold text-teal-300"> “I’ve practised this. I know what to do.”</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="mt-16">
        <h2 className="text-center text-xl font-bold text-white mb-8">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: "1. Interpret a Real Case",
              desc: "Choose a radiographic examination and approach it as you would during university assessment or clinical placement.",
              icon: <StethoscopeIcon className="h-6 w-6" strokeWidth={1.7} />,
            },
            {
              step: "2. Write Your Own Report",
              desc: "You remain the reporter. Assess the images, apply your clinical reasoning and communicate your findings in your own words.",
              icon: <FileTextIcon className="h-6 w-6" strokeWidth={1.7} />,
            },
            {
              step: "3. Understand Where You Can Improve",
              desc: "Your report is assessed against structured criteria and Gold Standard findings. Learn what you did well, what you missed, why it matters, and what to improve.",
              icon: <BarChartIcon className="h-6 w-6" strokeWidth={1.7} />,
            },
            {
              step: "4. Practise Again",
              desc: "Use your feedback to tackle another case, strengthen weak areas and track how your reporting develops. One report doesn’t build confidence. Repetition does.",
              icon: <RefreshCwIcon className="h-6 w-6" strokeWidth={1.7} />,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center hover:border-teal-500/30 transition-colors"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-400/30 bg-teal-500/10 text-teal-400 shadow-[0_0_20px_rgba(20,184,166,0.08)]">
                {item.icon}
              </div>
              <h3 className="mt-3 text-sm font-bold text-white">{item.step}</h3>
              <p className="mt-1.5 text-xs text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== AI PHILOSOPHY ========== */}
      <section className="mt-16 rounded-2xl border border-violet-500/20 bg-violet-950/15 p-6 sm:p-8">
        <h2 className="text-lg font-bold text-white">We Don’t Want AI to Think for You</h2>
        <div className="mt-3 space-y-3 text-sm text-white/60 leading-relaxed">
          <p>
            Artificial intelligence can make it incredibly easy to generate an answer. That’s not what WriteXrayReports is for.
            If AI writes your reports, you don’t become a better reporter.
          </p>
          <p>
            Our technology is designed to act more like an educational mentor — helping you identify gaps, understand mistakes, strengthen clinical reasoning and improve the reports you write.
          </p>
          <p className="text-white font-medium">
            The student should always remain the clinician doing the thinking.
          </p>
          <p className="text-violet-300 font-semibold">
            AI should help students think more — not less.
          </p>
        </div>
      </section>

      {/* ========== BUILT BY + PHILOSOPHY ========== */}
      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-400/35 bg-teal-500/10 text-teal-400">
              <UserRoundIcon className="h-7 w-7" strokeWidth={1.7} />
            </div>
            <h2 className="text-base font-bold text-white">Built by a Healthcare Student</h2>
          </div>
          <p className="mt-4 text-sm text-white/60 leading-relaxed">
            WriteXrayReports began with a problem I experienced myself: I wanted more opportunities to practise before the moment my performance actually counted.
          </p>
          <p className="mt-3 text-sm text-white/60 leading-relaxed">
            Now we’re building that opportunity for the students coming behind me.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-base font-bold text-white mb-4">Educational Philosophy</h2>
          <ul className="space-y-3">
            {[
              { title: "Learn by Doing", desc: "Competency develops through deliberate practice, repetition and reflection." },
              { title: "Normal Before Abnormal", desc: "Understand what normal looks like before recognising pathology." },
              { title: "Describe Before You Diagnose", desc: "Observation comes first. Interpretation follows." },
              { title: "Think Systematically", desc: "A repeatable search pattern reduces uncertainty." },
              { title: "Understand Your Feedback", desc: "A score tells you how you performed. Good feedback tells you how to get better." },
              { title: "Accuracy Before Speed", desc: "Clinical reasoning and patient safety come first." },
              { title: "Confidence Through Repetition", desc: "Confidence develops when you’ve practised the skill and learned how to respond." },
            ].map((item) => (
              <li key={item.title} className="flex items-start gap-2.5">
                <CheckIcon className="h-4 w-4 text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-white/50">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ========== FROM PRACTICE TO EXAM ========== */}
      <section className="mt-16">
        <h2 className="text-center text-xl font-bold text-white mb-3">From Practice to Exam Day</h2>
        <p className="text-center text-sm text-white/55 max-w-2xl mx-auto">
          Learning how to report is only part of the challenge. Eventually students have to demonstrate what they know under pressure — against a clock, without prompts, sometimes verbally in front of an examiner.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-teal-500/25 bg-teal-950/20 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-400">Premium</p>
            <h3 className="mt-1 text-base font-bold text-white">Build the skill.</h3>
            <p className="mt-2 text-sm text-white/60">
              Learn systematic reporting, practise cases, receive personalised feedback and strengthen your weaknesses.
            </p>
          </div>
          <div className="rounded-2xl border border-violet-500/25 bg-violet-950/20 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-violet-400">Exam Elite™</p>
            <h3 className="mt-1 text-base font-bold text-white">Perform the skill under pressure.</h3>
            <p className="mt-2 text-sm text-white/60">
              Practise timed reporting examinations, OSCEs and Vivas with voice-based responses and detailed Exam Readiness feedback.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-white/50">
          <span className="text-teal-400">Learn</span>
          <span>→</span>
          <span className="text-teal-300">Practise</span>
          <span>→</span>
          <span className="text-violet-300">Improve</span>
          <span>→</span>
          <span className="text-violet-400">Perform</span>
        </div>
      </section>

      {/* ========== WHO IT'S FOR ========== */}
      <section className="mt-16 text-center">
        <h2 className="text-xl font-bold text-white mb-4">Who We’re Building This For</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {[
            "Radiography & Medical Imaging",
            "Chiropractic",
            "Medical",
            "Osteopathy",
            "Physiotherapy",
            "Other Healthcare Students",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/70"
            >
              {item}
            </span>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/50">
          Turning knowledge into confident clinical performance.
        </p>
      </section>

      {/* ========== OUR JOURNEY ========== */}
      <section className="mt-16">
        <h2 className="text-center text-xl font-bold text-white mb-10">Our Journey</h2>
        <div className="relative">
          <div className="absolute top-5 left-0 right-0 h-px bg-white/10 hidden md:block" />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { year: "The Problem", event: "A student looking for a better way to practise reporting.", icon: StethoscopeIcon },
              { year: "The Idea", event: "Create the platform we wished existed.", icon: SparklesIcon },
              { year: "WriteXrayReports", event: "Real cases + structured feedback + Gold Standard.", icon: MonitorUpIcon },
              { year: "Exam Prep", event: "Help students perform under pressure.", icon: JourneyRocketIcon },
              { year: "The Future", event: "Support more students worldwide.", icon: UsersIcon },
            ].map((item) => {
              const Icon = item.icon;

              return (
              <div key={item.year} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/40 bg-[#172738] text-teal-400 shadow-[0_0_24px_rgba(20,184,166,0.12)]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-bold text-teal-400">{item.year}</p>
                <p className="mt-1 text-xs text-white/55 leading-snug max-w-[130px]">{item.event}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== COMMITMENT ========== */}
      <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
            <ShieldIcon className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold text-white">Our Commitment</h2>
        </div>
        <p className="text-sm text-white/60 leading-relaxed">
          Students trust educational resources with their future clinical competence. We take that seriously.
          WriteXrayReports is committed to education that is practical, evidence-based, clinically relevant, supportive, transparent, and designed to create independent thinkers.
        </p>
        <p className="mt-3 text-sm text-white/50 italic">
          Every new feature should answer: “Will this help create a more confident, competent and clinically capable reporter?”
        </p>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="mt-16 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-950/40 via-[#0a0f1a] to-teal-950/40 p-8 sm:p-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
              <TrophyIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                This Started With One Student. The goal is to help thousands more.
              </h3>
              <p className="mt-1 text-sm text-white/55">
                Start with an elbow. Then report a knee. See the feedback. Decide for yourself.
              </p>
            </div>
          </div>
          <Link
            href="/signup"
            className="shrink-0 inline-flex items-center justify-center rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold px-6 py-3 text-sm shadow-lg shadow-teal-500/20 transition-all"
          >
            Start Your 2 Free Reports
          </Link>
        </div>
        <p className="mt-4 text-center text-xs text-white/40 sm:text-left sm:pl-14">
          Free · No credit card · No time limit
        </p>
      </section>
    </main>
  );
}
