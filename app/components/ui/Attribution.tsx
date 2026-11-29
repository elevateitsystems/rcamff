"use client";

import { Award } from "lucide-react";
import type { CaseItem } from "@/lib/demo-data";
import { designationMeta, designationTitle, initials, type Designation } from "@/lib/faculty";
import { useUsers, type UserRecord } from "@/lib/store/users";

// Academic attribution: designation badges, member avatars and the "Gold Standard Case" credit
// shown on Case Details and Feedback pages.

const tones: Record<Designation, { text: string; badge: string; ring: string }> = {
  "gold-standard-contributor": { text: "text-amber-300", badge: "border-amber-400/35 bg-amber-400/10 text-amber-200", ring: "border-amber-400/60 text-amber-200" },
  "senior-clinical-reviewer": { text: "text-violet-300", badge: "border-violet-400/35 bg-violet-400/10 text-violet-200", ring: "border-violet-400/60 text-violet-200" },
  "educational-advisor": { text: "text-brand-300", badge: "border-brand-400/35 bg-brand-400/10 text-brand-300", ring: "border-brand-400/60 text-brand-300" },
};
const neutral = { text: "text-white/60", badge: "border-white/15 bg-white/5 text-white/60", ring: "border-white/25 text-white/75" };
const toneFor = (designation?: Designation) => (designation ? tones[designation] : neutral);

export function DesignationBadge({ member, className = "" }: { member: Pick<UserRecord, "designation" | "founding">; className?: string }) {
  if (!designationMeta(member.designation)) return <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${neutral.badge} ${className}`}>No designation</span>;
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${toneFor(member.designation).badge} ${className}`}><Award className="h-3 w-3" aria-hidden="true" />{designationTitle(member)}</span>;
}

export function MemberAvatar({ member, size = "md" }: { member: Pick<UserRecord, "name" | "designation">; size?: "sm" | "md" | "lg" }) {
  const dimension = size === "sm" ? "h-8 w-8 text-[11px]" : size === "lg" ? "h-12 w-12 text-sm" : "h-10 w-10 text-xs";
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full border-2 bg-background font-bold ${dimension} ${toneFor(member.designation).ring}`}>{initials(member.name)}</span>;
}

/** Contributor and reviewer for a case, resolved against the member registry. */
export function useCaseAttribution(caseItem: Pick<CaseItem, "contributorId" | "reviewerId">) {
  const users = useUsers();
  const contributor = caseItem.contributorId ? users.find((user) => user.id === caseItem.contributorId) : undefined;
  const reviewer = caseItem.reviewerId ? users.find((user) => user.id === caseItem.reviewerId) : undefined;
  return { contributor, reviewer };
}

function Person({ member, role, layout }: { member: UserRecord; role: "Contributor" | "Reviewer"; layout: "inline" | "stacked" }) {
  const title = designationTitle(member);
  const tone = toneFor(member.designation);
  if (layout === "inline") {
    return (
      <div className="flex min-w-0 items-center gap-3">
        <MemberAvatar member={member} />
        <div className="min-w-0 text-xs leading-5">
          <p><span className="sr-only">{role}: </span><b className="whitespace-nowrap text-sm text-white">{member.name}</b>{member.credentials && <span className="ml-2 text-white/60">{member.credentials}</span>}</p>
          {title && <p className={`font-semibold ${tone.text}`}>{title}</p>}
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-w-0 items-start gap-3">
      <MemberAvatar member={member} />
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">{role}</p>
        <p className="mt-0.5 text-sm font-bold text-white">{member.name}</p>
        {member.credentials && <p className="text-xs text-white/60">{member.credentials}</p>}
        {title && <p className={`mt-0.5 text-xs font-semibold ${tone.text}`}>{title}</p>}
      </div>
    </div>
  );
}

/** Horizontal credit bar for the Case Details header (client mockup). */
export function CaseAttributionBanner({ caseItem, className = "" }: { caseItem: Pick<CaseItem, "contributorId" | "reviewerId">; className?: string }) {
  const { contributor, reviewer } = useCaseAttribution(caseItem);
  if (!contributor && !reviewer) return null;
  return (
    <section aria-label="Gold Standard attribution" className={`flex flex-col gap-4 rounded-xl border border-amber-400/55 bg-amber-400/[0.04] px-5 py-4 lg:flex-row lg:items-center lg:gap-0 ${className}`}>
      <p className="flex shrink-0 items-center gap-2.5 text-base font-bold text-amber-300 lg:pr-6"><span className="grid h-9 w-9 place-items-center rounded-full bg-amber-400/12 text-amber-300"><Award className="h-5 w-5" /></span>Gold Standard Case</p>
      {contributor && <div className="min-w-0 border-amber-400/25 lg:flex-1 lg:border-l lg:px-6"><Person member={contributor} role="Contributor" layout="inline" /></div>}
      {reviewer && <div className="min-w-0 border-amber-400/25 lg:flex-1 lg:border-l lg:pl-6"><Person member={reviewer} role="Reviewer" layout="inline" /></div>}
    </section>
  );
}

/** Stacked credit card used below the Feedback Summary (client mockup). */
export function CaseAttributionCard({ caseItem, className = "" }: { caseItem: Pick<CaseItem, "contributorId" | "reviewerId">; className?: string }) {
  const { contributor, reviewer } = useCaseAttribution(caseItem);
  if (!contributor && !reviewer) return null;
  return (
    <section aria-label="Contributor and reviewer" className={`rounded-lg border border-amber-400/35 bg-background p-4 ${className}`}>
      <p className="flex items-center gap-2 text-sm font-bold text-amber-300"><Award className="h-4 w-4" /> Gold Standard Case</p>
      <div className="mt-3 grid gap-4 border-t border-border-subtle pt-4 sm:grid-cols-2">
        {contributor && <Person member={contributor} role="Contributor" layout="stacked" />}
        {reviewer && <Person member={reviewer} role="Reviewer" layout="stacked" />}
      </div>
    </section>
  );
}
