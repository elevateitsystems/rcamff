"use client";

import { toast } from "@/lib/toast";
import { ApiError } from "./errors";
import { errorMessage } from "./errors";

interface Rule {
  method: string;
  path: RegExp;
  /** Toast shown after success; omit for none. */
  success?: { title: string; message: string; tone?: "success" | "info" };
  /** The caller shows this failure inline (or it is a background save), so no error toast. */
  quietErrors?: boolean;
  /** Background request (autosave, analytics): no loading bar either. */
  background?: boolean;
}

const collectionNoun: Record<string, string> = { cases: "Case", articles: "Article", glossary: "Glossary term", toolkit: "Toolkit resource", testimonials: "Testimonial" };
const collection = String.raw`/admin/(cases|articles|glossary|toolkit|testimonials)`;

// First match wins. Anything not listed still gets an error toast, but no success toast.
const rules: Rule[] = [
  { method: "POST", path: /^\/auth\/register$/, success: { title: "Account created", message: "Welcome to WriteXrayReports." }, quietErrors: true },
  { method: "POST", path: /^\/auth\/login$/, success: { title: "Signed in", message: "Welcome back." }, quietErrors: true },
  { method: "POST", path: /^\/auth\/forgot-password$/, success: { title: "Check your inbox", message: "If that email is registered, a reset link is on its way.", tone: "info" }, quietErrors: true },
  { method: "POST", path: /^\/auth\/reset-password$/, success: { title: "Password updated", message: "You can now sign in with your new password." }, quietErrors: true },
  { method: "POST", path: /^\/auth\/change-password$/, success: { title: "Password changed", message: "Your password has been updated." }, quietErrors: true },
  { method: "POST", path: /^\/auth\/(refresh|logout)$/, quietErrors: true, background: true },
  { method: "PATCH", path: /^\/me$/, success: { title: "Profile updated", message: "Your changes have been saved." } },
  { method: "PUT", path: /^\/me\/settings$/, success: { title: "Preferences saved", message: "Your dashboard focus will use them." } },
  { method: "PUT", path: /^\/me\/saved\//, success: { title: "Saved", message: "Added to your saved content." } },
  { method: "DELETE", path: /^\/me\/saved\//, success: { title: "Removed", message: "Removed from your saved content.", tone: "info" } },
  { method: "POST", path: /^\/me\/learning-events$/, quietErrors: true, background: true },
  { method: "POST", path: /^\/checkout\//, quietErrors: false },
  { method: "POST", path: /^\/support\/messages$/, success: { title: "Message sent", message: "Thanks for getting in touch — we'll reply by email." }, quietErrors: true },
  { method: "POST", path: /^\/me\/drafts$/, quietErrors: true, background: true },
  { method: "PATCH", path: /^\/me\/drafts\//, quietErrors: true, background: true },
  { method: "DELETE", path: /^\/me\/drafts\//, success: { title: "Draft deleted", message: "The draft has been removed.", tone: "info" } },
  { method: "POST", path: /^\/me\/reports\/coach$/, success: { title: "Report submitted", message: "Your feedback is ready." } },
  { method: "PATCH", path: /^\/me\/exam-attempts\//, quietErrors: true, background: true },
  { method: "POST", path: /^\/me\/exam-attempts\/[^/]+\/submit$/, success: { title: "Exam submitted", message: "Your report has been marked." } },
  { method: "POST", path: /^\/coach\/respond$/, background: true },
  { method: "POST", path: /^\/me\/referrals$/, success: { title: "Invitation sent", message: "Your Study Buddy invite is on its way." } },
  { method: "POST", path: /^\/admin\/uploads$/, success: { title: "File uploaded", message: "The file is ready to use." } },
  { method: "POST", path: /^\/admin\/knowledge-base\/imports$/, success: { title: "File analysed", message: "Review the preview before applying.", tone: "info" } },
  { method: "POST", path: /^\/admin\/knowledge-base\/imports\/[^/]+\/apply$/, success: { title: "Import applied", message: "The articles have been updated." } },
  { method: "PUT", path: /^\/admin\/pricing$/, success: { title: "Pricing saved", message: "Learners will see the new prices." } },
  { method: "POST", path: /^\/admin\/pricing\/restore-defaults$/, success: { title: "Defaults restored", message: "Pricing has been reset.", tone: "info" } },
  { method: "POST", path: /^\/admin\/members$/, success: { title: "Admin added", message: "The new admin account has been created." } },
  { method: "POST", path: /^\/admin\/members\/[^/]+\/setup-link$/, success: { title: "Link sent", message: "A new setup link (valid 72 hours) is on its way." } },
  { method: "PATCH", path: /^\/admin\/members\//, success: { title: "Member updated", message: "The account status has been changed." } },
  { method: "POST", path: /^\/admin\/members\/[^/]+\/tokens$/, success: { title: "Attempts updated", message: "The Examiner attempt balance has been adjusted." } },
  { method: "POST", path: /^\/admin\/payments\/[^/]+\/refund$/, success: { title: "Payment refunded", message: "The purchase has been reversed and the member notified." } },
  { method: "POST", path: /^\/admin\/faculty$/, success: { title: "Faculty added", message: "The faculty member has been created." } },
  { method: "PATCH", path: /^\/admin\/faculty\//, success: { title: "Faculty updated", message: "Your changes have been saved." } },
  { method: "DELETE", path: /^\/admin\/faculty\//, success: { title: "Faculty removed", message: "The faculty member has been deleted.", tone: "info" } },
];

function findRule(method: string, path: string): Rule | undefined {
  const clean = path.split("?")[0];
  const direct = rules.find((rule) => rule.method === method && rule.path.test(clean));
  if (direct) return direct;
  const match = new RegExp(`^${collection}(?:/[^/]+(/status)?)?$`).exec(clean);
  if (!match) return undefined;
  const noun = collectionNoun[match[1]];
  if (method === "POST") return { method, path: /./, success: { title: `${noun} created`, message: `The ${noun.toLowerCase()} has been added.` } };
  if (method === "PUT") return { method, path: /./, success: { title: `${noun} saved`, message: "Your changes have been saved." } };
  if (method === "PATCH") return { method, path: /./, success: { title: "Status updated", message: `The ${noun.toLowerCase()} status has been changed.` } };
  if (method === "DELETE") return { method, path: /./, success: { title: `${noun} deleted`, message: `The ${noun.toLowerCase()} has been removed.`, tone: "info" } };
  return undefined;
}

export function isBackground(method: string, path: string) {
  return method === "GET" || !!findRule(method, path)?.background;
}

const errorTitles: Record<number, string> = { 0: "Connection problem", 400: "Please check your details", 403: "Not allowed", 404: "Not found", 409: "Conflict", 422: "Please check your details", 429: "Too many requests" };

export function notifySuccess(method: string, path: string, override?: false | { title?: string; message: string }) {
  if (method === "GET" || override === false) return;
  if (override) return toast(override.message, "success", override.title ? { title: override.title } : undefined);
  const rule = findRule(method, path);
  if (rule?.success) toast(rule.success.message, rule.success.tone ?? "success", { title: rule.success.title });
}

export function notifyError(method: string, path: string, error: unknown, silent?: boolean) {
  if (method === "GET" || silent) return;
  if (findRule(method, path)?.quietErrors) return;
  if (!(error instanceof ApiError)) return;
  if (error.code === "TOKEN_EXPIRED" || error.code === "UNAUTHENTICATED") return toast("Your session has ended. Please sign in again.", "info", { title: "Signed out" });
  const title = errorTitles[error.status] ?? (error.status >= 500 ? "Server error" : "Something went wrong");
  toast(errorMessage(error, "The request could not be completed."), "error", { title });
}
