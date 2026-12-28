"use client";

import { useState } from "react";
import { Mail, MessageSquareText } from "lucide-react";
import { errorMessage } from "@/lib/api/errors";
import { contentApi } from "@/lib/api/services";

const SUPPORT_EMAIL = "help@writexrayreports.com";
const topics = ["Account & sign-in", "Subscription & billing", "Reporting workspace", "Feedback & marking", "Learning resources", "Something else"];

/** Sends the message to the support team (POST /support/messages). */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    if (!value("name") || !value("message")) return setError("Please enter your name and a message.");
    if (!/^\S+@\S+\.\S+$/.test(value("email"))) return setError("Please enter a valid email address.");
    setPending(true);
    setError("");
    try {
      await contentApi.contactSupport({ topic: value("topic"), name: value("name"), email: value("email"), message: value("message") });
      setSent(true);
    } catch (reason) {
      setError(errorMessage(reason, `We couldn't send your message. Please try again or email ${SUPPORT_EMAIL}.`));
    } finally {
      setPending(false);
    }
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
        <p role="status" className="mt-5 rounded-xl border border-brand-400/30 bg-background p-4 text-sm text-white/80">Thanks — your message has been sent. We usually reply within one business day at the email address you gave.</p>
      ) : (
        <form onSubmit={submit} className="mt-5 grid gap-3 sm:grid-cols-2" noValidate>
          {error && <p role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-200 sm:col-span-2">{error}</p>}
          <label className="text-xs font-semibold text-white/80">Name<input name="name" required autoComplete="name" className={`${fieldClass} mt-1.5`} /></label>
          <label className="text-xs font-semibold text-white/80">Email<input name="email" type="email" required autoComplete="email" className={`${fieldClass} mt-1.5`} /></label>
          <label className="text-xs font-semibold text-white/80 sm:col-span-2">Topic<select name="topic" className={`${fieldClass} mt-1.5`}>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
          <label className="text-xs font-semibold text-white/80 sm:col-span-2">How can we help?<textarea name="message" required rows={4} maxLength={5000} className={`${fieldClass} mt-1.5`} /></label>
          <div className="sm:col-span-2"><button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-xl bg-brand-400 px-6 py-3 text-xs font-bold text-slate-950 transition hover:bg-brand-300 disabled:opacity-60"><Mail className="h-4 w-4" /> {pending ? "Sending…" : "Send message"}</button></div>
        </form>
      )}
    </section>
  );
}
