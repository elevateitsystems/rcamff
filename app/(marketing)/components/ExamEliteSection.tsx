import { Button } from "@/app/components/Button";
import { ShieldCheckIcon } from "@/app/components/icons";

// Inline SVG icons for section
const CheckCircleIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TargetIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
  </svg>
);

const AwardIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const UsersIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const GiftIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
  </svg>
);

const MicrophoneIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
);

const FileTextIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const BrainIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

export function ExamEliteSection() {
  return (
    <section className="py-16">
      {/* Exam Elite Panel */}
      <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-950/60 via-slate-900 to-indigo-950/60 p-8 lg:p-12 shadow-2xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-400/30 bg-purple-500/10 text-xs font-medium text-purple-300 tracking-wide uppercase">
              <TargetIcon className="h-3.5 w-3.5" />
              For The Exam That Counts
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.1]">
              Think you can report it?<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-teal-400">
                Prove it under pressure.
              </span>
            </h2>

            <h3 className="mt-2 text-2xl font-bold text-white/90">Exam Elite™</h3>

            <p className="mt-2 text-sm text-white/60">
              Timed reporting exams. OSCEs. Vivas. Voice dictation.
            </p>

            <p className="mt-3 text-base font-medium text-white/90">
              No coaching. No hints.<br />
              Just you, the case and the clock.
            </p>

            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              Practise under realistic examination conditions and receive detailed 
              examiner feedback showing exactly where you&apos;re ready — and where
              you can still improve.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2">
              {[
                "Timed Reporting Exams",
                "OSCE + Viva Simulation",
                "Voice Dictation",
                "AI Examiner Assessment",
                "Exam Readiness Report",
                "Lifetime Access",
              ].map((item, idx) => (
                <span key={idx} className="flex items-center gap-1.5 text-xs text-white/70">
                  <CheckCircleIcon className="h-3.5 w-3.5 text-teal-400 flex-shrink-0" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <p className="text-3xl font-extrabold text-white">$499 once</p>
              <p className="text-sm text-white/50">or 4 × $124.75 with Afterpay</p>
            </div>

            <Button
              href="/exam-elite"
              rounded="xl"
              icon={<AwardIcon className="h-4 w-4" />}
              className="mt-4 text-slate-950 font-bold bg-gradient-to-r from-purple-400 to-teal-400 hover:from-purple-300 hover:to-teal-300 shadow-lg shadow-purple-500/30"
            >
              Get Exam Elite™
            </Button>

            <p className="mt-2 text-xs text-white/40">
              Lifetime access · No recurring Exam Elite™ fees
            </p>
          </div>

          {/* Right Image - Placeholder with gradient */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/20 to-teal-500/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <AwardIcon className="h-20 w-20 text-purple-400/50 mx-auto" />
                  <p className="mt-4 text-sm text-white/30">Confident Student</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="rounded-xl bg-slate-950/80 backdrop-blur border border-white/10 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-400 to-teal-400 flex items-center justify-center">
                      <AwardIcon className="h-6 w-6 text-slate-950" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Exam Ready</p>
                      <p className="text-xs text-white/50">Practice under real conditions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Study Buddy Banner */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-950/30 via-surface to-teal-950/30 p-6 lg:p-8 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 h-14 w-14 rounded-full bg-gradient-to-br from-teal-400 to-emerald-400 flex items-center justify-center">
              <UsersIcon className="h-7 w-7 text-slate-950" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Better together.</h3>
              <p className="text-sm text-white/60">
                Invite a study buddy and prepare for your reporting exams together.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-4 text-sm">
              <div className="text-center">
                <p className="text-xs text-white/40">You get</p>
                <p className="font-bold text-teal-400">+30 days Premium</p>
              </div>
              <div className="h-8 w-px bg-white/10"></div>
              <div className="text-center">
                <p className="text-xs text-white/40">They get</p>
                <p className="font-bold text-teal-400">+30 days Premium</p>
              </div>
            </div>

            <Button
              href="/refer"
              rounded="xl"
              icon={<GiftIcon className="h-4 w-4" />}
              className="text-slate-950 font-bold bg-teal-400 hover:bg-teal-300 shadow-lg shadow-teal-500/20"
            >
              Invite a Study Buddy
            </Button>
          </div>
        </div>

        <p className="mt-4 text-xs text-white/30 text-center lg:text-left">
          Premium time is added to your existing access. Maximum 365 bonus days per calendar year.
        </p>
      </div>
    </section>
  );
}
