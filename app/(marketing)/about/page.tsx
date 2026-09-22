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

const QuoteIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M7.17 6A5.17 5.17 0 002 11.17V18h6.83v-6.83H4.83a2.17 2.17 0 012.17-2.17V6zm10 0A5.17 5.17 0 0012 11.17V18h6.83v-6.83h-4.02a2.17 2.17 0 012.19-2.17V6z" />
  </svg>
);

const FOUNDER_QUESTIONS = [
  "What did I get right?",
  "What did I miss?",
  "Why did I lose marks?",
  "How could I report it better next time?",
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      {/* ========== HERO ========== */}
      <section className="grid items-start gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            Built by a Student Who Wanted a Better Way to Learn Reporting
          </h1>
          <p className="mt-5 text-base text-white/65 leading-relaxed">
            Learning radiographic reporting is difficult. You can spend hours studying anatomy,
            pathology and terminology &mdash; and still look at a radiograph and wonder:
          </p>
          <ul className="mt-3 space-y-1 text-sm text-white/60 italic">
            <li>&ldquo;What should I assess first?&rdquo;</li>
            <li>&ldquo;What have I missed?&rdquo;</li>
            <li>&ldquo;How should I actually word this report?&rdquo;</li>
          </ul>
          <p className="mt-4 text-sm text-white/55 leading-relaxed">
            WriteXrayReports was created to bridge the gap between knowing the theory and
            confidently applying it.
          </p>
          <p className="mt-3 text-sm text-white/55 leading-relaxed">
            A place to practise. Make mistakes. Get meaningful feedback. Improve. And eventually
            walk into exams and placement knowing:
          </p>
          <p className="mt-2 text-lg font-semibold text-white italic">&ldquo;I can do this.&rdquo;</p>

          <div className="mt-7 flex flex-col items-start gap-2">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold px-6 py-3 text-sm shadow-lg shadow-teal-500/20 transition-all"
            >
              Start Your 2 Free Reports
            </Link>
            <span className="text-xs text-white/40">No credit card required.</span>
          </div>
        </div>

        {/* Right: X-ray + Feedback card */}
        <div className="relative mb-32 sm:mb-28">
  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1a]">
    <Image
      src="/assets/About page founder image.png"
      alt="Chest X-ray"
      fill
      className="object-cover opacity-80"
      sizes="(max-width: 1024px) 100vw, 50vw"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a]/90 via-transparent to-transparent" />
  </div>

  {/* Positioned further down */}
  <div className="absolute -bottom-24 right-4 left-4 sm:left-auto sm:w-72 rounded-xl border border-white/10 bg-slate-950/90 backdrop-blur-md p-4 shadow-xl">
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

      {/* ========== THE FOUNDER STORY ========== */}
      <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-teal-400/35 bg-teal-500/10 text-teal-400">
            <QuoteIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-400">The Founder Story</p>
            <h2 className="text-lg font-bold text-white">I built what I wish I&apos;d had as a student.</h2>
          </div>
        </div>

        <div className="mt-5 max-w-3xl space-y-3 text-sm text-white/60 leading-relaxed">
          <p>
            I&apos;m a chiropractic student and soon-to-be Dr. &mdash; so I&apos;m learning and
            navigating many of the same challenges as the students WriteXrayReports was created to
            help.
          </p>
          <p>
            I know what it&apos;s like to spend hours studying X-ray anatomy, pathology and
            reporting &mdash; and still wonder whether you&apos;ll actually know what to do when an
            image is placed in front of you.
          </p>
          <p>
            I could study the theory. I could read example reports. I could memorise terminology.
            But what I really needed was a way to practise reporting repeatedly and know whether I
            was actually getting better.
          </p>
          <p>
            When I looked for that, I kept running into the same problem. There were plenty of
            resources that could teach me about radiographs. There were far fewer opportunities to
            sit down with a case, interpret it independently, write a report and receive detailed
            feedback on:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 py-1">
            {FOUNDER_QUESTIONS.map((q) => (
              <li key={q} className="flex items-center gap-2 text-sm text-white/60">
                <CheckIcon className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                {q}
              </li>
            ))}
          </ul>
          <p>
            And when reporting exams and OSCEs are something you actually have to pass, that
            uncertainty matters.
          </p>
          <p className="text-white font-medium italic">
            &ldquo;There has to be a better way to practise this.&rdquo;
          </p>
          <p>
            So I started building what I wished I&apos;d had as a student. That became
            WriteXrayReports.
          </p>
          <p>
            Not an AI that writes the report for you. Not another library of information to
            memorise. A place where you can actually do the work &mdash; interpret cases, write
            your own reports, receive structured feedback, identify your weaknesses and practise
            again.
          </p>
          <p>
            Because confidence doesn&apos;t come from reading another textbook chapter. It comes
            from knowing you&apos;ve practised the skill before you&apos;re asked to perform it
            when it counts.
          </p>
        </div>
        <p className="mt-5 text-right text-xs font-semibold text-teal-300">
          &mdash; Founder, WriteXrayReports
        </p>
      </section>

      {/* ========== WHY WRITEXRAYREPORTS EXISTS ========== */}
      <section className="mt-16 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-[1.15]">
          Why WriteXrayReports Exists
        </h2>
        <p className="mt-5 text-base text-white/65 leading-relaxed">
          The problem isn&apos;t that students aren&apos;t studying.
          <br />
          <span className="text-white font-medium">
            It&apos;s that reporting is a skill &mdash; and skills require practice.
          </span>
        </p>
        <p className="mt-4 text-sm text-white/55 leading-relaxed">
          Students can learn anatomy, pathology and radiographic theory throughout their degree
          while still having limited opportunities to repeatedly practise complete reports and
          receive immediate, structured feedback.
        </p>
        <p className="mt-3 text-sm text-white/55 leading-relaxed">
          That can leave capable students approaching reporting assessments, OSCEs and placement
          thinking:
        </p>
        <p className="mt-2 text-lg font-semibold text-white italic">&ldquo;Am I actually ready?&rdquo;</p>
        <p className="mt-3 text-sm text-white/60">
          WriteXrayReports exists to help answer that question through deliberate practice.
        </p>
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
        <span className="text-white font-medium">It&apos;s to help develop confident, systematic and independent reporting clinicians.</span>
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
              step: "3. Understand Exactly Where You Can Improve",
              desc: "Your report is assessed against structured reporting criteria and Gold Standard findings. Instead of simply receiving a mark, learn what you did well, what you missed, why it matters, and what to improve next time.",
              icon: <BarChartIcon className="h-6 w-6" strokeWidth={1.7} />,
            },
            {
              step: "4. Practise Again",
              desc: "Use your feedback to tackle another case, strengthen weak areas and track how your reporting develops over time. Because one report doesn’t build confidence — repetition does.",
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
              { title: "Learn by Doing", desc: "Reporting is a practical skill. Competency develops through deliberate practice, repetition and reflection — not memorisation alone." },
              { title: "Normal Before Abnormal", desc: "Before you can confidently recognise pathology, you need to understand what normal looks like." },
              { title: "Describe Before You Diagnose", desc: "Observation comes first. Interpretation follows. Students learn to describe what they see before jumping to conclusions." },
              { title: "Think Systematically", desc: "A repeatable search pattern reduces uncertainty and helps prevent important findings from being overlooked." },
              { title: "Understand Your Feedback", desc: "A score tells you how you performed. Good feedback tells you how to get better." },
              { title: "Accuracy Before Speed", desc: "Clinical reasoning, report quality and patient safety come first. Speed develops naturally as systematic reporting becomes familiar." },
              { title: "Confidence Through Repetition", desc: "Confidence isn’t something we can simply tell a student to have. It develops when they’ve encountered the problem, practised the skill and learned how to respond." },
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
          Learning how to report is only part of the challenge. Eventually students have to demonstrate what they know under pressure — against a clock, without prompts, sometimes verbally in front of an examiner. That’s why the WriteXrayReports learning journey extends from supported practice through to realistic examination preparation.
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
              Practise timed reporting examinations, OSCEs and Vivas with voice-based responses, realistic examination conditions and detailed Exam Readiness feedback.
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
        <p className="mt-4 text-center text-xs text-white/40 max-w-xl mx-auto">
          Because exam day shouldn’t be the first time you’ve experienced exam conditions.
        </p>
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
          Different courses may teach reporting differently. But the underlying challenge is remarkably similar: turning knowledge into confident clinical performance.
        </p>
      </section>

      {/* ========== OUR JOURNEY ========== */}
      <section className="mt-16">
        <h2 className="text-center text-xl font-bold text-white mb-10">Our Journey</h2>
        <div className="relative">
          <div className="absolute top-5 left-0 right-0 h-px bg-white/10 hidden md:block" />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { year: "The Problem", event: "A chiropractic student looking for a better way to practise radiographic reporting.", icon: StethoscopeIcon },
              { year: "The Idea", event: "Create the reporting education platform we wished existed.", icon: SparklesIcon },
              { year: "WriteXrayReports", event: "Combine real case practice, structured assessment, Gold Standard comparison and personalised feedback.", icon: MonitorUpIcon },
              { year: "Exam Preparation", event: "Help students perform confidently in reporting exams, OSCEs and Vivas.", icon: JourneyRocketIcon },
              { year: "The Future", event: "Expand the case library and support more students worldwide.", icon: UsersIcon },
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
          Students trust educational resources with something incredibly important: their future clinical competence. We take that seriously.
          WriteXrayReports is committed to building education that is practical, evidence-based, clinically relevant, supportive, transparent, and designed to create independent thinkers.
        </p>
        <p className="mt-3 text-sm text-white/50 italic">
          Every new feature should answer one question: “Will this help create a more confident, competent and clinically capable reporter?” If the answer is no, it doesn’t belong in WriteXrayReports.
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
                You don’t need to take our word for it. Start with an elbow. Then report a knee. See the feedback. And decide for yourself whether it helps you become a better reporter.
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
