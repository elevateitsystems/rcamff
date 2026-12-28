"use client";

import { usePublished } from "@/lib/store/content";

/** Home page testimonials — only those an admin has published, with placeholders until then. */
export function Testimonials() {
  const testimonials = usePublished("testimonials");
  if (!testimonials.length) {
    return (
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {["Improvement in reporting confidence", "The value of personalised feedback", "Exam preparation and results"].map((topic) => <article key={topic} className="rounded-2xl border border-white/10 bg-surface/55 p-6"><p className="text-amber-300" aria-label="Five star rating">★★★★★</p><p className="mt-4 leading-relaxed text-white/80">“Real student feedback on {topic.toLowerCase()} will be shared here once verified testimonials are available.”</p><div className="mt-6 border-t border-white/10 pt-4"><p className="text-sm font-bold text-white">Student Name</p><p className="mt-1 text-xs text-white/45">Course · University</p></div></article>)}
      </div>
    );
  }
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {testimonials.slice(0, 6).map((item) => <article key={item.id} className="rounded-2xl border border-white/10 bg-surface/55 p-6"><p className="text-amber-300" aria-label={`${item.rating} star rating`}>{"★".repeat(Math.max(1, Math.min(5, item.rating)))}</p><p className="mt-4 leading-relaxed text-white/80">“{item.quote}”</p><div className="mt-6 border-t border-white/10 pt-4"><p className="text-sm font-bold text-white">{item.name}</p><p className="mt-1 text-xs text-white/45">{item.course}</p></div></article>)}
    </div>
  );
}
