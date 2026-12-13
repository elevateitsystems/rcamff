"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthSubmitButton } from "../../components/AuthSubmitButton";
import { FormMessage } from "../../components/FormMessage";
import { PasswordField } from "../../components/PasswordField";
import { GraduationCapIcon, StethoscopeIcon, UserPlusIcon, UsersIcon } from "@/app/components/icons";
import { register } from "@/lib/auth/store";
import { institutions } from "@/lib/institutions";

const professions = ["Chiropractic", "Dental", "Medical", "Nursing", "Occupational Therapy", "Optometry", "Physiotherapy", "Podiatry", "Radiography / Medical Imaging", "Sonography"];
type AccountType = "student" | "educator" | "healthcare_professional";
const fieldClass = "h-12 w-full rounded-xl border border-white/15 bg-[#101d2a] px-4 text-sm text-white outline-none transition-colors hover:border-white/25 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/10";
const labelClass = "mb-2 block text-xs font-bold text-white/80";

function InstitutionSelector() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const matches = useMemo(() => institutions.filter((institution) => institution.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  const selectInstitution = (institution: string) => {
    setQuery(institution);
    setOpen(false);
  };

  return <div className="relative"><label htmlFor="institution" className={labelClass}>Institution</label><input id="institution" name="institution" type="search" value={query} onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} placeholder="Search and select an institution" autoComplete="off" required role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls="institution-suggestions" className={fieldClass} />{open && <div id="institution-suggestions" role="listbox" className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-xl border border-white/15 bg-[#142536] p-1 shadow-xl">{matches.length > 0 ? matches.map((institution) => <button key={institution} type="button" role="option" aria-selected={query === institution} onMouseDown={(event) => event.preventDefault()} onClick={() => selectInstitution(institution)} className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-white/80 transition hover:bg-white/10 hover:text-white">{institution}</button>) : <p className="px-3 py-2.5 text-sm text-white/50">No matching institutions</p>}</div>}</div>;
}

function AccountTypeCard({ type, title, description, selected, onSelect, icon: Icon }: { type: AccountType; title: string; description: string; selected: boolean; onSelect: (type: AccountType) => void; icon: typeof GraduationCapIcon }) {
  return <button type="button" onClick={() => onSelect(type)} aria-pressed={selected} className={`rounded-xl border p-3 text-left transition-colors ${selected ? "border-teal-300 bg-teal-400/10 text-white ring-1 ring-teal-300/50" : "border-white/10 bg-[#101d2a]/50 text-white/70 hover:border-white/25"}`}><Icon className={`h-5 w-5 ${selected ? "text-teal-300" : "text-white/50"}`} /><span className="mt-2 block text-xs font-bold">{title}</span><span className="mt-1 block text-[11px] leading-4 text-white/50">{description}</span></button>;
}

function SignupFormInner() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const referralCode = useSearchParams().get("ref") ?? "";
  const [accountType, setAccountType] = useState<AccountType | null>(referralCode ? "student" : null);
  const accountLabel = accountType === "educator" ? "Educator" : accountType === "healthcare_professional" ? "Healthcare Professional" : "Student";
  // Registering only creates the account; the new member then logs in.
  const studentOnly = accountType === "educator" || accountType === "healthcare_professional";
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const password = String(data.get("password") ?? "");
    const confirmPassword = String(data.get("confirmPassword") ?? "");
    const institution = field("institution");
    if (!accountType) return setError("Please select an account type.");
    // The backend currently registers student accounts only.
    if (studentOnly) return setError("Educator and healthcare professional accounts aren't open yet. Please contact support to request access.");
    if (!field("fullName") || !field("email")) return setError("Please fill in all fields.");
    if (!/^\S+@\S+\.\S+$/.test(field("email"))) return setError("Please enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirmPassword) return setError("Passwords do not match.");
    if (!field("fieldOfStudy") || !institution || !field("yearOfStudy")) return setError("Please complete your student details.");
    if (!institutions.includes(institution)) return setError("Please select an institution from the list.");
    if (!data.get("educationalDisclaimerAccepted") || !data.get("termsAccepted")) return setError("Please accept the educational disclaimer and the terms of use.");
    setPending(true);
    setError("");
    const result = await register({
      accountType: "student",
      name: field("fullName"), email: field("email"), password, confirmPassword,
      profession: field("fieldOfStudy"), institution, studyYear: field("yearOfStudy"),
      acceptedEducationalDisclaimer: true, acceptedTerms: true,
      referralCode: field("referralCode") || undefined,
    });
    if (!result.ok) {
      setError(result.error);
      setPending(false);
      return;
    }
    router.push(`/login?registered=1&email=${encodeURIComponent(result.user.email)}`);
  };

  return <div><form onSubmit={submit} className="flex flex-col gap-5">
    {error && <FormMessage type="error">{error}</FormMessage>}
    <fieldset><legend className={labelClass}>I am a…</legend><input type="hidden" name="accountType" value={accountType ?? ""} /><div className="grid grid-cols-3 gap-2"><AccountTypeCard type="student" title="Student" description="I&apos;m currently studying." selected={accountType === "student"} onSelect={setAccountType} icon={GraduationCapIcon} /><AccountTypeCard type="educator" title="Educator" description="I teach or support students." selected={accountType === "educator"} onSelect={setAccountType} icon={UsersIcon} /><AccountTypeCard type="healthcare_professional" title="Healthcare Professional" description="I&apos;m a qualified clinician." selected={accountType === "healthcare_professional"} onSelect={setAccountType} icon={StethoscopeIcon} /></div>{!accountType && <p className="mt-2 text-xs text-white/45">Select an account type to continue.</p>}</fieldset>
      {studentOnly && <div role="status" className="rounded-xl border border-amber-400/40 bg-amber-400/[0.08] p-4 text-xs leading-5 text-amber-50/90"><b className="block text-sm text-white">{accountLabel} accounts aren&apos;t open yet</b>Registration is currently available for students. Educators and healthcare professionals can <a href="/support#contact" className="font-semibold text-teal-300 underline">contact support</a> to request access.</div>}
    {accountType === "student" && <>
      <div><label htmlFor="fullName" className={labelClass}>Full Name</label><input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="e.g. Sarah Jenkins" required className={fieldClass} /></div>
      <div><label htmlFor="email" className={labelClass}>Email</label><input id="email" name="email" type="email" autoComplete="email" placeholder="e.g. name@example.edu" required className={fieldClass} /></div>
      {accountType === "student" && <><div><label htmlFor="fieldOfStudy" className={labelClass}>Field of Study</label><select id="fieldOfStudy" name="fieldOfStudy" required defaultValue="Chiropractic" className={fieldClass}>{professions.map((profession) => <option key={profession} value={profession}>{profession}</option>)}</select></div><InstitutionSelector /><div><label htmlFor="yearOfStudy" className={labelClass}>Year of Study</label><select id="yearOfStudy" name="yearOfStudy" required defaultValue="" className={fieldClass}><option value="" disabled>Select your year</option>{["1", "2", "3", "4", "5", "Postgraduate", "Other"].map((year) => <option key={year} value={year}>{year === "Other" || year === "Postgraduate" ? year : `Year ${year}`}</option>)}</select></div></>}
      <div><label htmlFor="referralCode" className={labelClass}>Referral code <span className="font-normal text-white/45">— optional</span></label><input id="referralCode" name="referralCode" type="text" defaultValue={referralCode} maxLength={32} autoComplete="off" placeholder="e.g. WXR-SARAH-27" className={fieldClass} /><p className="mt-1.5 text-[11px] text-white/45">From a Study Buddy invitation. You both earn Examiner attempts when you buy a pass.</p></div>
      <PasswordField id="signup-password" name="password" label="Password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} variant="auth-panel" />
      <PasswordField id="signup-confirm-password" name="confirmPassword" label="Confirm Password" autoComplete="new-password" placeholder="Re-enter your password" minLength={8} variant="auth-panel" />
      <label className="flex items-start gap-3 text-xs leading-5 text-white/70"><input name="educationalDisclaimerAccepted" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-teal-400" /><span>I understand that WriteXrayReports is for educational purposes only and is not a diagnostic tool or a substitute for medical advice, qualified clinical judgement or professional supervision.</span></label>
      <label className="flex items-start gap-3 text-xs leading-5 text-white/70"><input name="termsAccepted" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-teal-400" /><span>I agree to <a href="/terms" className="font-semibold text-teal-300 hover:text-teal-200">terms of use</a> and <a href="/privacy" className="font-semibold text-teal-300 hover:text-teal-200">Privacy policy</a></span></label>
      <AuthSubmitButton pending={pending} pendingLabel="Creating account…" icon={<UserPlusIcon className="h-4 w-4" />} className="h-12 text-sm font-bold text-slate-950 bg-teal-400 hover:bg-teal-300">Create {accountLabel} Account</AuthSubmitButton>
    </>}
  </form></div>;
}

export function SignupForm() {
  return <Suspense fallback={null}><SignupFormInner /></Suspense>;
}
