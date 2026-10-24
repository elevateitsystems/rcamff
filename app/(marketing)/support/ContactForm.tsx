"use client";

import { useState } from "react";
import { Mail, MessageSquareText } from "lucide-react";

const SUPPORT_EMAIL = "help@writexrayreports.com";
const topics = ["Account & sign-in", "Subscription & billing", "Reporting workspace", "Feedback & marking", "Learning resources", "Something else"];

/** Composes a support email in the visitor's mail app (no data is stored by this form). */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `[${data.get("topic")}] Support request from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const fieldClass = "w-full rounded-xl border border-border-subtle bg-background px-4 py-3 text-sm text-white outline-none transition focus:border-brand-400";

  return (
    <section id="contact" className="mt-6 scroll-mt-20 rounded-2xl border border-brand-400/30 bg-brand-400/[0.06] p-5 sm:p-7">
      <div className="flex items-start gap-4">
        <MessageSquareText className="h-8 w-8 shrink-0 text-brand-300" strokeWidth={1.5} />
        <div>
          <h2 className="text-lg font-bold text-white">Still have questions? Contact support</h2>
          <p className="mt-1 text-xs text-white/60">We usually reply within one business day. You can also email <a href={`mailto:${SUPPORT_EMAIL}`} className="text-brand-300 hover:underline">{SUPPORT_EMAIL}</a>.</p>
        </div>
      </div>
      {sent ? (
        <p role="status" className="mt-5 rounded-xl border border-brand-400/30 bg-background p-4 text-sm text-white/80">Your email app should open with your message ready to send. If it doesn&apos;t, email us at <a href={`mailto:${SUPPORT_EMAIL}`} className="text-brand-300">{SUPPORT_EMAIL}</a>.</p>
      ) : (
        <form onSubmit={submit} className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-white/80">Name<input name="name" required autoComplete="name" className={`${fieldClass} mt-1.5`} /></label>
          <label className="text-xs font-semibold text-white/80">Email<input name="email" type="email" required autoComplete="email" className={`${fieldClass} mt-1.5`} /></label>
          <label className="text-xs font-semibold text-white/80 sm:col-span-2">Topic<select name="topic" className={`${fieldClass} mt-1.5`}>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
          <label className="text-xs font-semibold text-white/80 sm:col-span-2">How can we help?<textarea name="message" required rows={4} className={`${fieldClass} mt-1.5`} /></label>
          <div className="sm:col-span-2"><button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-brand-400 px-6 py-3 text-xs font-bold text-slate-950 transition hover:bg-brand-300"><Mail className="h-4 w-4" /> Send message</button></div>
        </form>
      )}
    </section>
  );
}
